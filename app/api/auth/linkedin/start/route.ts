import { randomBytes } from 'node:crypto';
import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../../admin/auth';
import { linkedInCallback } from '../../../../lib/linkedin';

export const dynamic='force-dynamic';
export async function GET(){
 if(!await getAdminSession())return NextResponse.redirect('https://www.carlosactis.com/admin/login');
 const client=process.env.LINKEDIN_CLIENT_ID;
 const clientSecret=process.env.LINKEDIN_CLIENT_SECRET;
 if(!client||!clientSecret)return NextResponse.redirect('https://www.carlosactis.com/admin?linkedin=missing');
 const state=randomBytes(32).toString('hex');
 const params=new URLSearchParams({
  response_type:'code',client_id:client,redirect_uri:linkedInCallback,
  state,scope:'openid profile w_member_social'
 });
 const response=NextResponse.redirect('https://www.linkedin.com/oauth/v2/authorization?'+params.toString());
 response.cookies.set('ca_linkedin_oauth_state',state,{httpOnly:true,secure:true,sameSite:'lax',path:'/api/auth/linkedin',maxAge:600});
 return response;
}
