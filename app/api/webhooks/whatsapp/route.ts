import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

export const runtime='nodejs';
export const dynamic='force-dynamic';

// Meta webhook challenge. This does not enable message automation by itself.
export async function GET(request:Request){
  const token=process.env.META_WEBHOOK_VERIFY_TOKEN;
  if(!token) return new Response('Not configured',{status:503});
  const url=new URL(request.url);
  const mode=url.searchParams.get('hub.mode');
  const received=url.searchParams.get('hub.verify_token');
  const challenge=url.searchParams.get('hub.challenge');
  if(mode==='subscribe' && received===token && challenge && /^[0-9]+$/.test(challenge)){
    return new Response(challenge,{status:200,headers:{'Content-Type':'text/plain','Cache-Control':'no-store'}});
  }
  return new Response('Verification failed',{status:403});
}

export async function POST(request:Request){
  const secret=process.env.META_APP_SECRET;
  if(!secret)return new Response('Not configured',{status:503});
  const signature=request.headers.get('x-hub-signature-256');
  if(!signature || !/^sha256=[a-f0-9]{64}$/i.test(signature))return new Response('Forbidden',{status:403});
  let body:Buffer;
  try{
    const raw=Buffer.from(await request.arrayBuffer());
    if(raw.length>1024*1024)return new Response('Too large',{status:413});
    body=raw;
  }catch{return new Response('Invalid body',{status:400});}
  const expected='sha256='+createHmac('sha256',secret).update(body).digest('hex');
  const received=Buffer.from(signature,'utf8');
  const calculated=Buffer.from(expected,'utf8');
  if(received.length!==calculated.length || !timingSafeEqual(received,calculated))return new Response('Forbidden',{status:403});
  try{
    const event=JSON.parse(body.toString('utf8')) as {object?:string};
    if(event.object!=='whatsapp_business_account')return new Response('Ignored',{status:200});
    // Deliberately do not persist message contents or send automatic replies.
    // Configure privacy, data retention, customer opt-in, event idempotency
    // and a safe response workflow before enabling actual automation.
    return new Response('EVENT_RECEIVED',{status:200,headers:{'Cache-Control':'no-store'}});
  }catch{return new Response('Invalid JSON',{status:400});}
}
