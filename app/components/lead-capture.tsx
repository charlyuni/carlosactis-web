'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';

type TurnstileApi={render:(element:HTMLElement,options:{sitekey:string;callback:(token:string)=>void;'expired-callback':()=>void})=>string;remove:(widgetId:string)=>void};
type TurnstileWindow=Window & {turnstile?:TurnstileApi};
const siteKey=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY||'';

export default function LeadCapture({sector,summary}:{sector:string;summary:string}){
  const widget=useRef<HTMLDivElement>(null);
  const [token,setToken]=useState('');
  const [company,setCompany]=useState('');
  const [email,setEmail]=useState('');
  const [agree,setAgree]=useState(false);
  const [website,setWebsite]=useState('');
  const [status,setStatus]=useState<'idle'|'sending'|'sent'>('idle');
  const [error,setError]=useState('');
  useEffect(()=>{
    if(!siteKey || !widget.current) return;
    let cancelled=false;
    let widgetId:string|undefined;
    const node=widget.current;
    const draw=()=>{
      if(cancelled || !node || !((window as TurnstileWindow).turnstile)) return;
      widgetId=(window as TurnstileWindow).turnstile?.render(node,{
        sitekey:siteKey,callback:setToken,'expired-callback':()=>setToken('')
      });
    };
    if((window as TurnstileWindow).turnstile) draw();
    else {
      const script=document.createElement('script');
      script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async=true;
      script.onload=draw;
      document.head.appendChild(script);
      return ()=>{cancelled=true;if(widgetId)(window as TurnstileWindow).turnstile?.remove(widgetId);script.remove();};
    }
    return ()=>{cancelled=true;if(widgetId)(window as TurnstileWindow).turnstile?.remove(widgetId);};
  },[]);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(!token || !agree || status==='sending')return;
    setError('');setStatus('sending');
    try{
      const response=await fetch('/api/leads',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({company,email,sector:sector||'Sin especificar',problem:summary,privacyAccepted:agree,turnstileToken:token,website})
      });
      const result=await response.json() as {ok?:boolean;error?:string};
      if(!response.ok || !result.ok)throw new Error(result.error||'No se pudo enviar la solicitud.');
      setStatus('sent');
    }catch(e){setStatus('idle');setError(e instanceof Error?e.message:'Ha ocurrido un error.');setToken('');(window as TurnstileWindow).turnstile && window.location.reload();}
  }
  if(!siteKey)return <p>La recepción de solicitudes está en preparación. Puedes copiar tu diagnóstico y <a href="https://www.linkedin.com/in/carlosactis/" target="_blank" rel="noopener noreferrer">contactar por LinkedIn</a> mientras tanto.</p>;
  if(status==='sent')return <p role="status" className="accent">Solicitud recibida. Revisaremos tu caso y responderemos al correo indicado.</p>;
  return <form className="lead-form" onSubmit={submit}>
    <h3>Solicita una revisión personalizada</h3>
    <p>Si quieres que valoremos este proceso, envíanos el diagnóstico con tus datos de contacto.</p>
    <label>Empresa<input required minLength={1} maxLength={200} value={company} onChange={e=>setCompany(e.target.value)}/></label>
    <label>Correo profesional<input required type="email" autoComplete="email" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/></label>
    <label className="diagnostic-checkbox"><input type="checkbox" required checked={agree} onChange={e=>setAgree(e.target.checked)}/><span>He leído la <a href="/privacidad" target="_blank" rel="noopener noreferrer" className="accent">información de privacidad</a> y solicito que contacten conmigo en relación con este diagnóstico.</span></label>
    <div style={{position:'absolute',left:'-9999px'}} aria-hidden="true"><label>Deja vacío<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label></div>
    <div ref={widget}/>
    <button className="cta" type="submit" disabled={!token||!agree||status==='sending'}>{status==='sending'?'Enviando…':'Enviar solicitud ↗'}</button>
    {error && <p role="alert">{error}</p>}
    <small>Los datos se enviarán únicamente cuando pulses «Enviar solicitud». No se incorporarán a campañas comerciales automáticas.</small>
  </form>;
}
