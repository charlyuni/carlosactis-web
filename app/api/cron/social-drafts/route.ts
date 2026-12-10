import { NextResponse } from 'next/server';

export const runtime='nodejs';
export const dynamic='force-dynamic';

// Only generates drafts. Never publishes or messages anybody.
const topics=[
  'Cómo detectar tareas repetitivas que pueden automatizarse en una asesoría sin perder supervisión humana',
  'Por qué las pymes deberían empezar con un piloto de IA antes de comprar una plataforma',
  'Qué tareas de seguimiento comercial conviene automatizar y cuáles deben revisar las personas',
  'Errores comunes al conectar CRM, correo y hojas de cálculo',
  'Diferencias prácticas entre automatización clásica, agentes de IA y chatbots',
  'Cómo estimar el retorno de una automatización sin prometer ahorros irreales',
  'Buenas prácticas de privacidad al automatizar documentos y consultas de clientes',
  'Qué preparar antes de contratar una consultoría de inteligencia artificial'
] as const;
const channels=['linkedin','instagram'] as const;

export async function GET(request:Request) {
  const secret=process.env.CRON_SECRET;
  if(!secret || request.headers.get('authorization')!=='Bearer '+secret) return new Response('Unauthorized',{status:401});
  if(process.env.SOCIAL_AUTODRAFT_ENABLED!=='true')return NextResponse.json({status:'disabled'});
  const apiKey=process.env.ANTHROPIC_API_KEY;
  const dbKey=process.env.SUPABASE_SECRET_KEY;
  const url=process.env.SUPABASE_URL;
  if(!apiKey||!dbKey||!url)return NextResponse.json({status:'unavailable'},{status:503});
  const day=new Date().toISOString().slice(0,10);
  const start=day+'T00:00:00Z';
  const base=new URL(url);
  if(base.hostname!=='rrkyecxxjbzrpsyxiebr.supabase.co'||base.protocol!=='https:')return new Response('Unavailable',{status:503});
  const check=await fetch(new URL('/rest/v1/content_queue?select=channel&created_at=gte.'+encodeURIComponent(start)+'&limit=100',base),{
    headers:{apikey:dbKey,Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(6000)
  }).catch(()=>null);
  if(!check?.ok)return NextResponse.json({status:'unavailable'},{status:503});
  const existing=await check.json() as Array<{channel:string}>;
  const seed=Math.floor(Date.now()/86400000);
  const topic=topics[seed%topics.length];
  const outcomes=await Promise.all(channels.map(async channel=>{
    if(existing.some(item=>item.channel===channel))return {channel,status:'already_exists'};
    const instruction=channel==='instagram'
      ?'Redacta un borrador de Instagram para pymes españolas: gancho, 3 consejos prácticos, CTA y hasta 5 hashtags. Añade idea breve de imagen o carrusel original; no inventes casos ni cifras.'
      :'Redacta un post de LinkedIn profesional para empresarios españoles: gancho, ejemplo hipotético, 3 ideas prácticas y pregunta final. Sin métricas ni logros inventados.';
    try{
      const answer=await fetch('https://api.anthropic.com/v1/messages',{
        method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json','anthropic-version':'2026-10-21'},
        body:JSON.stringify({model:process.env.ANTHROPIC_DIAGNOSTIC_MODEL||'claude-haiku-4-5',max_tokens:800,
          system:'Redactor de Carlos Actis, consultoría de automatización e IA en España. Menos tareas. Más negocio. Devuelve solo el borrador, sin fingir experiencia, clientes o métricas. '+instruction,
          messages:[{role:'user',content:'Tema editorial: '+topic}]}),cache:'no-store',signal:AbortSignal.timeout(20000)
      });
      if(!answer.ok)return {channel,status:'generation_failed'};
      const data=await answer.json() as {content?:Array<{type?:string;text?:string}>};
      const draft=data.content?.filter(x=>x.type==='text').map(x=>x.text||'').join('\n').trim();
      if(!draft || draft.length>10000)return {channel,status:'invalid_content'};
      const saved=await fetch(new URL('/rest/v1/content_queue',base),{
        method:'POST',headers:{apikey:dbKey,'Content-Type':'application/json',Prefer:'return=minimal'},
        body:JSON.stringify({channel,body:draft,status:'draft'}),cache:'no-store',signal:AbortSignal.timeout(7000)
      });
      return {channel,status:saved.ok?'draft_saved':'save_failed'};
    }catch{return {channel,status:'failed'};}
  }));
  return NextResponse.json({status:'completed',results:outcomes},{headers:{'Cache-Control':'no-store'}});
}
