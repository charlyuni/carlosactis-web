import { cookies } from 'next/headers';
import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../../admin/auth';
import { linkedInCallback, saveLinkedInConnection } from '../../../../lib/linkedin';

export const dynamic='force-dynamic';
const back=(status:string)=>NextResponse.redirect('https://www.carlosactis.com/admin?linkedin='+status+'#content');
export async function GET(request:Request){
 const jar=await cookies();
 const expected=jar.get('ca_linkedin_oauth_state')?.value||'';
 jar.delete('ca_linkedin_oauth_state');
 if(!await getAdminSession())return back('unauthorized');
 const url=new URL(request.url);
 const state=url.searchParams.get('state')||'';
 const code=url.searchParams.get('code')||'';
 if(url.searchParams.has('error'))return back('denied');
 if(!expected||!state||expected.length!==state.length||!timingSafeEqual(Buffer.from(expected),Buffer.from(state))||!code||code.length>2500)return back('invalid_state');
 const id=process.env.LINKEDIN_CLIENT_ID;
 const secret=process.env.LINKEDIN_CLIENT_SECRET;
 if(!id||!secret)return back('missing');
 try{
  const response=await fetch('https://www.linkedin.com/oauth/v2/accessToken',{
   method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
   body:new URLSearchParams({grant_type:'authorization_code',code,redirect_uri:linkedInCallback,client_id:id,client_secret:secret}),
   cache:'no-store',signal:AbortSignal.timeout(10000)
  });
  if(!response.ok)return back('token_error');
  const data=await response.json() as {access_token?:string;expires_in?:number;scope?:string};
  if(!data.access_token||typeof data.expires_in!=='number')return back('invalid_token');
  const member=await fetch('https://api.linkedin.com/v2/userinfo',{
    headers:{Authorization:'Bearer '+data.access_token},cache:'no-store',signal:AbortSignal.timeout(8000)
  });
  if(!member.ok)return back('profile_error');
  const profile=await member.json() as {sub?:string};
  if(!profile.sub||!/^[-_A-Za-z0-9]+$/.test(profile.sub))return back('profile_error');
  await saveLinkedInConnection(data.access_token,data.expires_in,data.scope||'openid profile w_member_social','urn:li:person:'+profile.sub);
  return back('connected');
 }catch{return back('storage_error');}
}
