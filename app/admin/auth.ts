import 'server-only';
import { cookies } from 'next/headers';

const sessionName = 'ca_admin_session';

export async function getAdminSession(): Promise<{email:string}|null> {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!adminEmail || !url || !key) return null;
  const token = (await cookies()).get(sessionName)?.value;
  if (!token) return null;
  try {
    const response = await fetch(new URL('/auth/v1/user',url), {
      headers: { apikey:key, Authorization:'Bearer '+token },
      cache:'no-store', signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return null;
    const user = await response.json() as {email?:string;is_anonymous?:boolean};
    return user.email?.toLowerCase()===adminEmail && !user.is_anonymous ? {email:adminEmail} : null;
  } catch { return null; }
}

export async function clearAdminSession() {
  (await cookies()).delete(sessionName);
}
export async function setAdminSession(token:string,expiresIn:number) {
  (await cookies()).set(sessionName,token,{
    httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',
    path:'/',maxAge:Math.min(Math.max(expiresIn-60,60),3600),
  });
}
