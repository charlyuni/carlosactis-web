import { redirect } from 'next/navigation';
import { getAdminSession } from './auth';
import { signOut, updateLeadStatus, createContentDraft, approveContentDraft, saveContentDraft } from './actions';
import SocialGenerator from './social-generator';
import SocialStatus from './social-status';
import { getLinkedInConnection } from '../lib/linkedin';

export const dynamic='force-dynamic';
export const metadata={title:'Panel privado | Carlos Actis',robots:{index:false,follow:false}};

type Lead={id:string;created_at:string;company:string;email:string;sector:string;problem:string;status:string};
type Post={id:string;channel:string;status:string;scheduled_at:string|null;body:string};

async function readRows<T>(table:'leads'|'content_queue',columns:string):Promise<{items:T[];error:boolean}> {
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key) return {items:[],error:true};
  try{
    const path='/rest/v1/'+table+'?select='+encodeURIComponent(columns)+'&order=created_at.desc&limit=50';
    const response=await fetch(new URL(path,url),{headers:{apikey:key,Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(7000)});
    return response.ok ? {items:await response.json() as T[],error:false} : {items:[],error:true};
  }catch{return {items:[],error:true};}
}

export default async function Admin(){
  const user=await getAdminSession();
  if(!user) redirect('/admin/login');
  const [leadResult,postResult]=await Promise.all([
    readRows<Lead>('leads','id,created_at,company,email,sector,problem,status'),
    readRows<Post>('content_queue','id,channel,status,scheduled_at,body')
  ]);
  const linkedIn=await getLinkedInConnection();
  const leads=leadResult.items;
  const posts=postResult.items;
  return <><header><a className="logo" href="/">carlos<span>.</span>actis</a><nav aria-label="Administración"><a href="#leads">CRM</a><a href="#content">Contenido</a><a href="/admin/ai-lab">AI Lab</a></nav><form action={signOut}><button className="secondary">Cerrar sesión</button></form></header>
  <main><section><div className="eyebrow">PANEL PRIVADO / {user.email}</div><h1>Centro de control</h1><div className="cards"><article><div className="eyebrow">CLIENTES POTENCIALES</div><h2>{leads.length}</h2><p>{leadResult.error?"Error al consultar el CRM":"Últimos 50 registros"}</p></article><article><div className="eyebrow">PUBLICACIONES</div><h2>{posts.length}</h2><p>{postResult.error?"Error al consultar publicaciones":"Últimos 50 borradores y publicaciones"}</p></article><article><div className="eyebrow">ESTADO</div><h3>Conectado</h3><p>Panel privado con verificación de identidad en el servidor.</p></article></div></section>
  <section id="leads"><div className="eyebrow">01 / CRM</div><h2>Oportunidades</h2>{leadResult.error?<p role="alert">No se pudieron cargar las oportunidades desde Supabase. Revisa las variables de Vercel y los permisos de la clave.</p>:leads.length===0?<p>Sin oportunidades registradas todavía. El formulario público aún no guarda contactos en el CRM.</p>:<div className="admin-items">{leads.map(lead=><article key={lead.id}><div className="eyebrow">{new Date(lead.created_at).toLocaleDateString('es-ES')}</div><h3>{lead.company}</h3><p>{lead.sector} · <a href={'mailto:'+lead.email}>{lead.email}</a></p><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{lead.problem}</p><form action={updateLeadStatus}><input type="hidden" name="id" value={lead.id}/><label>Estado<select name="status" defaultValue={lead.status}>{['new','qualified','meeting','proposal','won','lost'].map(s=><option key={s} value={s}>{s}</option>)}</select></label><button className="cta" type="submit">Guardar estado</button></form></article>)}</div>}</section>
  <section id="content"><div className="eyebrow">02 / CONTENIDOS</div><h2>Calendario editorial</h2><SocialStatus/><div className="metric" style={{marginTop:24}}><h3>LinkedIn personal</h3><p>{linkedIn?(linkedIn.expired?'Autorización vencida. Volvé a conectar tu cuenta.':linkedIn.authorUrn?'Identidad de LinkedIn verificada y autorización guardada. La publicación seguirá requiriendo aprobación.':'LinkedIn autorizado. Para preparar publicaciones desde el panel, activá Sign In with LinkedIn using OpenID Connect en la app personal y volvé a autorizar.'):'Todavía no vinculaste tu perfil personal.'}</p>{linkedIn&&!linkedIn.expired&&<small>Autorización válida hasta {new Date(linkedIn.expiresAt).toLocaleDateString('es-ES')} (sujeta a revocación por LinkedIn).</small>}<a className="cta" href="/api/auth/linkedin/start">{linkedIn?'Volver a autorizar LinkedIn ↗':'Conectar mi LinkedIn ↗'}</a></div><SocialGenerator/>{postResult.error?<p role="alert">No se pudo consultar la cola editorial de Supabase.</p>:posts.length===0?<p>No hay borradores todavía. Puedes crear el primero abajo.</p>:<div className="admin-items">{posts.map(post=><article key={post.id}><div className="eyebrow">{post.channel} · {post.status}</div>{post.status==='draft'?<form action={saveContentDraft}><input type="hidden" name="id" value={post.id}/><label>Editar borrador<textarea name="body" minLength={10} maxLength={10000} required defaultValue={post.body}/></label><button className="secondary" type="submit">Guardar cambios</button></form>:<p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{post.body}</p>}<small>{post.scheduled_at||'Sin fecha prevista'}</small>{post.status==='draft'&&<form action={approveContentDraft}><input type="hidden" name="id" value={post.id}/><button type="submit" className="cta small">Aprobar borrador</button></form>}</article>)}</div>}<form action={createContentDraft} className="metric" style={{marginTop:24,maxWidth:650}}><h3>Nuevo borrador editorial</h3><label>Canal<select name="channel" required defaultValue="linkedin"><option value="linkedin">LinkedIn</option><option value="instagram">Instagram</option><option value="facebook">Facebook</option><option value="blog">Blog</option></select></label><label>Texto del borrador<textarea name="body" minLength={10} maxLength={10000} required placeholder="Escribe una idea, consejo o publicación para revisar antes de publicarla"/></label><button className="cta" type="submit">Guardar borrador en Supabase</button><small>Guardar aquí no publica automáticamente en ninguna red social.</small></form></section></main></>;
}
