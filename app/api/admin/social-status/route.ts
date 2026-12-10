import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../admin/auth';
import { getLinkedInConnection } from '../../../lib/linkedin';

export const runtime='nodejs';
export const dynamic='force-dynamic';

export async function GET(){
  if(!await getAdminSession())return NextResponse.json({error:'No autorizado'},{status:401});
  const linkedInConnection=await getLinkedInConnection();
  const linkedin={status:linkedInConnection?(linkedInConnection.expired?'expired':linkedInConnection.authorUrn?'connected':'needs_profile'):'pending_oauth'};
  const token=process.env.INSTAGRAM_ACCESS_TOKEN;
  const account=process.env.INSTAGRAM_USER_ID;
  const waWebhookConfigured=Boolean(process.env.META_WEBHOOK_VERIFY_TOKEN && process.env.META_APP_SECRET);
  const waNumber=process.env.WHATSAPP_PHONE_NUMBER_ID;
  const waToken=process.env.WHATSAPP_ACCESS_TOKEN;
  const whatsapp=async()=>{
    if(!waWebhookConfigured)return {status:'pending_configuration'};
    if(!waNumber || !waToken)return {status:'webhook_configured'};
    if(!/^\d{10,25}$/.test(waNumber))return {status:'invalid_account_id'};
    try{
      const response=await fetch('https://graph.facebook.com/v27.0/'+waNumber+'?fields=id,display_phone_number,verified_name',{
        headers:{Authorization:'Bearer '+waToken},cache:'no-store',signal:AbortSignal.timeout(7000)
      });
      return {status:response.ok?'connected':'token_or_permissions_error'};
    }catch{return {status:'unreachable'};}
  };
  if(!token || !account){
    return NextResponse.json({instagram:{status:'missing_configuration'},linkedin,whatsapp:await whatsapp()},{headers:{'Cache-Control':'no-store'}});
  }
  if(!/^\d{10,25}$/.test(account))return NextResponse.json({instagram:{status:'invalid_account_id'},linkedin,whatsapp:await whatsapp()});
  // Meta Unified Login (Facebook-login graph). Override only to the official Instagram host.
  const host=process.env.INSTAGRAM_GRAPH_HOST==='graph.instagram.com'?'graph.instagram.com':'graph.facebook.com';
  let status='unverified';
  try{
    const response=await fetch('https://'+host+'/v27.0/'+account+'?fields=id,username',{
      headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(7000)
    });
    status=response.ok?'connected':'token_or_permissions_error';
  }catch{status='unreachable';}
  return NextResponse.json({instagram:{status},linkedin,whatsapp:await whatsapp()},{headers:{'Cache-Control':'no-store'}});
}
