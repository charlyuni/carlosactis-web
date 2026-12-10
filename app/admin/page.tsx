import { redirect } from 'next/navigation';
import { getAdminSession } from './auth';
import { signOut, updateLeadStatus } from './actions';

export const dynamic='force-dynamic';
export const metadata={title:'Panel privado | Carlos Actis',robots:{index:false,follow:false}};

type Lead={id:string;created_at:string;company:string;email:string;sector:string;problem:string;status:string};
type Post={id:string;channel:string;status:string;scheduled_at:string|null;body:string};

async function readRows<T>(table:'leads'|'content_queue',columns:string):Promise<T[]> {
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key) return [];
  try{
    const path='/rest/v1/'+table+'?select='+encodeURIComponent(columns)+'&order=created_at.desc&limit=50';
    const response=await fetch(new URL(path,url),{headers:{apikey:key,Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(7000)});
    return response.ok ? await response.json() as T[] : [];
  }catch{return [];}
}

export default async function Admin(){
  const user=await getAdminSession();
  if(!user) redirect('/admin/login');
  const [leads,posts]=await Promise.all([
    readRows<Lead>('leads','id,created_at,company,email,sector,problem,status'),
    readRows<Post>('content_queue','id,channel,status,scheduled_at,body')
  ]);
  return <><header><a className="logo" href="/">carlos<span>.</span>actis</a><nav aria-label="Administración"><a href="#leads">CRM</a><a href="#content">Contenido</a><a href="/admin/ai-lab">AI Lab</a></nav><form action={signOut}><button className="secondary">Cerrar sesión</button></form></header>
  <main><section><div className="eyebrow">PANEL PRIVADO / {user.email}</div><h1>Centro de control</h1><div className="cards"><article><div className="eyebrow">CLIENTES POTENCIALES</div><h2>{leads.length}</h2><p>Últimos 50 registros</p></article><article><div className="eyebrow">PUBLICACIONES</div><h2>{posts.length}</h2><p>Últimos 50 borradores y publicaciones</p></article><article><div className="eyebrow">ESTADO</div><h3>Conectado</h3><p>Panel privado con verificación de identidad en el servidor.</p></article></div></section>
  <section id="leads"><div className="eyebrow">01 / CRM</div><h2>Oportunidades</h2>{leads.length===0?<p>Sin oportunidades registradas todavía.</p>:<div className="admin-items">{leads.map(lead=><article key={lead.id}><div className="eyebrow">{new Date(lead.created_at).toLocaleDateString('es-ES')}</div><h3>{lead.company}</h3><p>{lead.sector} · <a href={'mailto:'+lead.email}>{lead.email}</a></p><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{lead.problem}</p><form action={updateLeadStatus}><input type="hidden" name="id" value={lead.id}/><label>Estado<select name="status" defaultValue={lead.status}>{['new','qualified','meeting','proposal','won','lost'].map(s=><option key={s} value={s}>{s}</option>)}</select></label><button className="cta" type="submit">Guardar estado</button></form></article>)}</div>}</section>
  <section id="content"><div className="eyebrow">02 / CONTENIDOS</div><h2>Calendario editorial</h2>{posts.length===0?<p>Todavía no hay publicaciones en la cola. La generación y aprobación editorial se incorporarán en la siguiente etapa.</p>:<div className="admin-items">{posts.map(post=><article key={post.id}><div className="eyebrow">{post.channel} · {post.status}</div><p>{post.body}</p><small>{post.scheduled_at||'Sin fecha prevista'}</small></article>)}</div>}</section></main></>;
}
