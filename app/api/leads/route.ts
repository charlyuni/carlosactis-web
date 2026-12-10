import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type LeadPayload = {
  company?: unknown; email?: unknown; sector?: unknown; problem?: unknown;
  privacyAccepted?: unknown; turnstileToken?: unknown; website?: unknown;
};
const message = (error:string,status:number) => NextResponse.json({error},{status,headers:{'Cache-Control':'no-store'}});

export async function POST(request:Request) {
  const dbUrl=process.env.SUPABASE_URL;
  const dbKey=process.env.SUPABASE_SECRET_KEY;
  const captchaSecret=process.env.TURNSTILE_SECRET_KEY;
  const contactEmail=process.env.PRIVACY_CONTACT_EMAIL;
  if (!dbUrl || !dbKey || !captchaSecret || !contactEmail) return message('La recepción de solicitudes todavía no está habilitada.',503);

  const origin=request.headers.get('origin');
  if (origin && !['https://www.carlosactis.com','https://carlosactis.com'].includes(origin)) return message('Origen no permitido.',403);
  if (Number(request.headers.get('content-length')||0)>6000) return message('Solicitud demasiado grande.',413);

  let data:LeadPayload;
  try {
    const raw=await request.text();
    if(raw.length>6000) return message('Solicitud demasiado grande.',413);
    data=JSON.parse(raw) as LeadPayload;
    if(!data || typeof data!=='object') return message('Datos incorrectos.',400);
  }catch{return message('Datos incorrectos.',400);}

  if (typeof data.website==='string' && data.website.trim()) return NextResponse.json({ok:true},{status:200});
  const company=typeof data.company==='string'?data.company.trim():'';
  const email=typeof data.email==='string'?data.email.trim().toLowerCase():'';
  const sector=typeof data.sector==='string'?data.sector.trim():'';
  const problem=typeof data.problem==='string'?data.problem.trim():'';
  const token=typeof data.turnstileToken==='string'?data.turnstileToken:'';
  if (!company || company.length>200 || !sector || sector.length>200 || problem.length<15 || problem.length>4000 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254 || data.privacyAccepted!==true || token.length<10 || token.length>4096) {
    return message('Revisa los campos y acepta la información de privacidad.',400);
  }

  try {
    const verifyForm=new URLSearchParams({secret:captchaSecret,response:token});
    const ip=request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
    if(ip) verifyForm.set('remoteip',ip);
    const verification=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:verifyForm,
      cache:'no-store',signal:AbortSignal.timeout(6000),
    });
    if(!verification.ok) return message('No se pudo validar la solicitud.',503);
    const result=await verification.json() as {success?:boolean;hostname?:string};
    if(!result.success || !['www.carlosactis.com','carlosactis.com'].includes(result.hostname||'')) return message('No se pudo verificar el formulario.',403);

    const base=new URL(dbUrl);
    if(base.protocol!=='https:' || base.hostname!=='rrkyecxxjbzrpsyxiebr.supabase.co') return message('Servicio no disponible.',503);
    const response=await fetch(new URL('/rest/v1/leads',base),{
      method:'POST',
      headers:{apikey:dbKey,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify({company,email,sector,problem,source:'website',privacy_accepted_at:new Date().toISOString()}),
      cache:'no-store',signal:AbortSignal.timeout(8000)
    });
    if(!response.ok) return message('No se pudo registrar la solicitud. Inténtalo más tarde.',503);
    return NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});
  }catch{return message('Servicio temporalmente no disponible.',503);}
}
