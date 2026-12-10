import 'server-only';
import { createCipheriv, createDecipheriv, createHash, randomBytes } from 'node:crypto';

export const linkedInCallback='https://www.carlosactis.com/api/auth/linkedin/callback';
const secret=()=> {
 const client=process.env.LINKEDIN_CLIENT_SECRET;
 const server=process.env.SUPABASE_SECRET_KEY;
 if(!client || !server)throw new Error('Missing secrets');
 return createHash('sha256').update('ca-linkedin-token:v1:').update(client).update(':').update(server).digest();
};
export function encryptToken(value:string){
 const iv=randomBytes(12);
 const cipher=createCipheriv('aes-256-gcm',secret(),iv);
 const encrypted=Buffer.concat([cipher.update(value,'utf8'),cipher.final()]);
 return Buffer.concat([iv,cipher.getAuthTag(),encrypted]).toString('base64');
}
export function decryptToken(value:string){
 const data=Buffer.from(value,'base64');
 if(data.length<29)throw new Error('Bad ciphertext');
 const decipher=createDecipheriv('aes-256-gcm',secret(),data.subarray(0,12));
 decipher.setAuthTag(data.subarray(12,28));
 return Buffer.concat([decipher.update(data.subarray(28)),decipher.final()]).toString('utf8');
}
export async function saveLinkedInConnection(token:string,expiresIn:number,scope:string,authorUrn:string){
 const base=process.env.SUPABASE_URL;
 const key=process.env.SUPABASE_SECRET_KEY;
 if(!base||!key)throw new Error('Supabase not configured');
 const expiresAt=new Date(Date.now()+Math.max(0,expiresIn)*1000).toISOString();
 const response=await fetch(new URL('/rest/v1/linkedin_connections?on_conflict=id',base),{
  method:'POST',
  headers:{apikey:key,'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=minimal'},
  body:JSON.stringify({id:'personal',token_ciphertext:encryptToken(token),scope,author_urn:authorUrn,expires_at:expiresAt,updated_at:new Date().toISOString()}),
  cache:'no-store',signal:AbortSignal.timeout(8000)
 });
 if(!response.ok)throw new Error('Connection storage failed');
}
export async function getLinkedInConnection(){
 const base=process.env.SUPABASE_URL;
 const key=process.env.SUPABASE_SECRET_KEY;
 if(!base||!key)return null;
 try{
  const response=await fetch(new URL('/rest/v1/linkedin_connections?id=eq.personal&select=token_ciphertext,expires_at,scope,author_urn&limit=1',base),{
    headers:{apikey:key,Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(6500)
  });
  if(!response.ok)return null;
  const rows=await response.json() as Array<{token_ciphertext:string;expires_at:string;scope:string;author_urn:string|null}>;
  if(!rows.length)return null;
  const item=rows[0];
  return {connected:true,expiresAt:item.expires_at,expired:Date.parse(item.expires_at)<=Date.now(),scope:item.scope,authorUrn:item.author_urn};
 }catch{return null;}
}

export async function getLinkedInPublishingGrant(){
 const base=process.env.SUPABASE_URL;
 const key=process.env.SUPABASE_SECRET_KEY;
 if(!base||!key)return null;
 try{
  const response=await fetch(new URL('/rest/v1/linkedin_connections?id=eq.personal&select=token_ciphertext,expires_at,scope,author_urn&limit=1',base),{
   headers:{apikey:key,Accept:'application/json'},cache:'no-store',signal:AbortSignal.timeout(7000)
  });
  if(!response.ok)return null;
  const rows=await response.json() as Array<{token_ciphertext:string;expires_at:string;scope:string;author_urn:string|null}>;
  const item=rows[0];
  if(!item||Date.parse(item.expires_at)<Date.now()+60000||!item.author_urn?.startsWith('urn:li:person:'))return null;
  if(!item.scope.split(/[ ,]+/).includes('w_member_social'))return null;
  return {accessToken:decryptToken(item.token_ciphertext),authorUrn:item.author_urn};
 }catch{return null;}
}
