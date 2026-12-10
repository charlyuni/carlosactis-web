import { NextResponse } from 'next/server';
import { getAdminSession } from '../../../admin/auth';

export const runtime='nodejs';
export const dynamic='force-dynamic';

export async function GET(){
  if(!await getAdminSession())return NextResponse.json({error:'No autorizado'},{status:401});
  const token=process.env.INSTAGRAM_ACCESS_TOKEN;
  const account=process.env.INSTAGRAM_USER_ID;
  const waConfigured=Boolean(process.env.META_WEBHOOK_VERIFY_TOKEN && process.env.META_APP_SECRET);
  if(!token || !account){
    return NextResponse.json({instagram:{status:'missing_configuration'},linkedin:{status:'pending_oauth'},whatsapp:{status:waConfigured?'webhook_configured':'pending_configuration'}},{headers:{'Cache-Control':'no-store'}});
  }
  if(!/^\d{10,25}$/.test(account))return NextResponse.json({instagram:{status:'invalid_account_id'},linkedin:{status:'pending_oauth'},whatsapp:{status:waConfigured?'webhook_configured':'pending_configuration'}});
  // Meta Unified Login (Facebook-login graph). Override only to the official Instagram host.
  const host=process.env.INSTAGRAM_GRAPH_HOST==='graph.instagram.com'?'graph.instagram.com':'graph.facebook.com';
  let status='unverified';
  try{
    const response=await fetch('https://'+host+'/v27.0/'+account+'?fields=id,username',{
      headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(7000)
    });
    status=response.ok?'connected':'token_or_permissions_error';
  }catch{status='unreachable';}
  return NextResponse.json({instagram:{status},linkedin:{status:'pending_oauth'},whatsapp:{status:waConfigured?'webhook_configured':'pending_configuration'}},{headers:{'Cache-Control':'no-store'}});
}
