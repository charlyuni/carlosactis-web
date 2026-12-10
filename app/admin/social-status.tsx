'use client';
import { useState } from 'react';
type Result={instagram?:{status:string};linkedin?:{status:string};whatsapp?:{status:string};error?:string};
const names:Record<string,string>={
 connected:'Conexión de lectura verificada',
 missing_configuration:'Faltan variables en Vercel',
 invalid_account_id:'Identificador de cuenta inválido',
 token_or_permissions_error:'Token o permisos no válidos',
 unreachable:'No se pudo consultar la API',
 pending_oauth:'Falta autorizar la aplicación con OAuth',
 needs_profile:'OAuth autorizado; falta identificar el perfil con OpenID y volver a autorizar',
 expired:'Autorización vencida; volvé a conectar LinkedIn',
 webhook_configured:'Variables del webhook presentes; falta confirmar la suscripción en Meta',
 pending_configuration:'Faltan credenciales del webhook'
};
export default function SocialStatus(){
 const [result,setResult]=useState<Result|null>(null);
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState('');
 async function check(){
  setLoading(true);setError('');
  try{
   const response=await fetch('/api/admin/social-status',{cache:'no-store'});
   const data=await response.json() as Result;
   if(!response.ok)throw new Error(data.error||'No disponible');
   setResult(data);
  }catch(e){setError(e instanceof Error?e.message:'Error');}
  finally{setLoading(false);}
 }
 return <div className="metric" style={{marginTop:24}}>
   <h3>Estado de integraciones</h3>
   <p>Comprobación de lectura. No publica ni envía mensajes.</p>
   <button className="secondary" type="button" onClick={check} disabled={loading}>{loading?'Consultando…':'Comprobar Instagram, LinkedIn y WhatsApp ↗'}</button>
   {error&&<p role="alert">{error}</p>}
   {result&&<ul>{(['instagram','linkedin','whatsapp'] as const).map(network=><li key={network}><strong>{network.toUpperCase()}:</strong> {names[result[network]?.status||'']||result[network]?.status||'Sin datos'}</li>)}</ul>}
  </div>;
}
