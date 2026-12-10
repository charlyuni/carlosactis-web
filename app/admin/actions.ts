'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { clearAdminSession, getAdminSession, setAdminSession } from './auth';

export async function signIn(_previous:{error:string},formData:FormData):Promise<{error:string}> {
  const email=String(formData.get('email')||'').trim().toLowerCase();
  const password=String(formData.get('password')||'');
  const adminEmail=process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_PUBLISHABLE_KEY;
  if(!adminEmail || !url || !key) return {error:'El acceso privado todavía no está configurado.'};
  if(email!==adminEmail || !password || password.length>256) return {error:'Credenciales incorrectas.'};
  try {
    const response=await fetch(new URL('/auth/v1/token?grant_type=password',url),{
      method:'POST',headers:{apikey:key,'Content-Type':'application/json'},
      body:JSON.stringify({email,password}),cache:'no-store',signal:AbortSignal.timeout(8000)
    });
    if(!response.ok) return {error:'Credenciales incorrectas.'};
    const payload=await response.json() as {access_token?:string;expires_in?:number};
    if(!payload.access_token) return {error:'No se pudo iniciar sesión.'};
    await setAdminSession(payload.access_token,payload.expires_in??3600);
  } catch { return {error:'No se pudo conectar con el servicio de autenticación.'}; }
  redirect('/admin');
}

export async function signOut() {
  await clearAdminSession();
  redirect('/admin/login');
}

const statuses=['new','qualified','meeting','proposal','won','lost'] as const;
export async function updateLeadStatus(formData:FormData) {
  if(!await getAdminSession()) redirect('/admin/login');
  const id=String(formData.get('id')||'');
  const status=String(formData.get('status')||'');
  if(!/^[a-f0-9-]{36}$/i.test(id) || !statuses.includes(status as typeof statuses[number])) return;
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SECRET_KEY;
  if(!url || !key) return;
  await fetch(new URL('/rest/v1/leads?id=eq.'+encodeURIComponent(id),url),{
    method:'PATCH',
    headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal'},
    body:JSON.stringify({status,updated_at:new Date().toISOString()}),
    cache:'no-store',signal:AbortSignal.timeout(8000)
  });
}

export async function createContentDraft(formData:FormData) {
  if(!await getAdminSession()) redirect('/admin/login');
  const channel=String(formData.get('channel')||'');
  const body=String(formData.get('body')||'').trim();
  if(!['instagram','facebook','linkedin','blog'].includes(channel) || body.length<10 || body.length>10000){
    redirect('/admin?draft=invalid#content');
  }
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SECRET_KEY;
  if(!url || !key) redirect('/admin?draft=error#content');
  try {
    const response=await fetch(new URL('/rest/v1/content_queue',url),{
      method:'POST',
      headers:{apikey:key!,'Content-Type':'application/json',Prefer:'return=minimal'},
      body:JSON.stringify({channel,body,status:'draft'}),
      cache:'no-store',signal:AbortSignal.timeout(8000)
    });
    if(!response.ok) redirect('/admin?draft=error#content');
  }catch(e){
    if(e && typeof e==='object' && 'digest' in e) throw e;
    redirect('/admin?draft=error#content');
  }
  redirect('/admin?draft=created#content');
}

export async function approveContentDraft(formData:FormData) {
  if(!await getAdminSession()) redirect('/admin/login');
  const id=String(formData.get('id')||'');
  if(!/^[a-f0-9-]{36}$/i.test(id)) redirect('/admin?approval=invalid#content');
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key) redirect('/admin?approval=error#content');
  const query='/rest/v1/content_queue?id=eq.'+encodeURIComponent(id)+'&status=eq.draft';
  let ok=false;
  try {
    const response=await fetch(new URL(query,url),{
      method:'PATCH',
      headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=representation'},
      body:JSON.stringify({status:'approved',updated_at:new Date().toISOString()}),
      cache:'no-store',signal:AbortSignal.timeout(8000)
    });
    if(response.ok){const updated=await response.json() as Array<{id?:string}>;ok=Array.isArray(updated)&&updated.length===1;}
  }catch{ok=false;}
  if(ok)revalidatePath('/admin');
  redirect(ok?'/admin?approval=ok#content':'/admin?approval=error#content');
}

export async function saveContentDraft(formData:FormData) {
  if(!await getAdminSession()) redirect('/admin/login');
  const id=String(formData.get('id')||'');
  const body=String(formData.get('body')||'').trim();
  if(!/^[a-f0-9-]{36}$/i.test(id)||body.length<10||body.length>10000) redirect('/admin?edit=invalid#content');
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key) redirect('/admin?edit=error#content');
  let saved=false;
  try{
    const response=await fetch(new URL('/rest/v1/content_queue?id=eq.'+encodeURIComponent(id)+'&status=eq.draft',url),{
      method:'PATCH',
      headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=representation'},
      body:JSON.stringify({body,updated_at:new Date().toISOString()}),
      cache:'no-store',signal:AbortSignal.timeout(8000)
    });
    if(response.ok){
      const updated=await response.json() as Array<{id?:string}>;
      saved=Array.isArray(updated)&&updated.length===1;
    }
  }catch{saved=false;}
  if(saved)revalidatePath('/admin');
  redirect(saved?'/admin?edit=ok#content':'/admin?edit=error#content');
}
