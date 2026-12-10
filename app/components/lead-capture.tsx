'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { bookingUrl, whatsappUrl } from '../contact';

type TurnstileApi={render:(element:HTMLElement,options:{sitekey:string;callback:(token:string)=>void;'expired-callback':()=>void})=>string;remove:(widgetId:string)=>void};
type TurnstileWindow=Window & {turnstile?:TurnstileApi};
const siteKey=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY||'';

export default function LeadCapture({sector:initialSector='',summary,title='Solicita una revisión personalizada',intro='Si quieres que valoremos este proceso, envíanos el diagnóstico con tus datos de contacto.'}:{sector?:string;summary?:string;title?:string;intro?:string}){
  const standalone=!summary;
  const [sector,setSector]=useState(initialSector);
  const [problem,setProblem]=useState('');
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
        body:JSON.stringify({company,email,sector:sector.trim()||'Sin especificar',problem:summary||problem.trim(),privacyAccepted:agree,turnstileToken:token,website})
      });
      const result=await response.json() as {ok?:boolean;error?:string};
      if(!response.ok || !result.ok)throw new Error(result.error||'No se pudo enviar la solicitud.');
      setStatus('sent');
    }catch(e){setStatus('idle');setError(e instanceof Error?e.message:'Ha ocurrido un error.');setToken('');}
  }
  if(!siteKey)return <p>Escríbeme directamente{whatsappUrl&&<> por <a className="accent" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a></>}{bookingUrl&&<>{whatsappUrl?' o ':' '}<a className="accent" href={bookingUrl} target="_blank" rel="noopener noreferrer">reserva una llamada</a></>}{!whatsappUrl&&!bookingUrl&&<> por <a className="accent" href="https://www.linkedin.com/in/carlosactis/" target="_blank" rel="noopener noreferrer">LinkedIn</a></>}.</p>;
  if(status==='sent')return <p role="status" className="accent">Solicitud recibida. Te respondo personalmente en menos de 24 h laborables.</p>;
  return <form className="lead-form" onSubmit={submit}>
    <h3>{title}</h3>
    <p>{intro}</p>
    <label>Empresa<input required minLength={1} maxLength={200} value={company} onChange={e=>setCompany(e.target.value)}/></label>
    <label>Correo profesional<input required type="email" autoComplete="email" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/></label>
    {standalone&&<>
      <label>Sector (opcional)<input maxLength={200} value={sector} onChange={e=>setSector(e.target.value)} placeholder="Ej. asesoría, inmobiliaria, clínica"/></label>
      <label>¿Qué tarea te quita más tiempo?<textarea required minLength={15} maxLength={4000} value={problem} onChange={e=>setProblem(e.target.value)} placeholder="Ej. registramos a mano las facturas que llegan por correo"/></label>
    </>}
    <label className="diagnostic-checkbox"><input type="checkbox" required checked={agree} onChange={e=>setAgree(e.target.checked)}/><span>He leído la <a href="/privacidad" target="_blank" rel="noopener noreferrer" className="accent">información de privacidad</a> y solicito que contacten conmigo en relación con este diagnóstico.</span></label>
    <div style={{position:'absolute',left:'-9999px'}} aria-hidden="true"><label>Deja vacío<input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label></div>
    <div ref={widget}/>
    <button className="cta" type="submit" disabled={!token||!agree||status==='sending'}>{status==='sending'?'Enviando…':'Enviar solicitud ↗'}</button>
    {error && <p role="alert">{error}</p>}
    <small>Sin newsletters ni campañas automáticas: solo te contesto yo.</small>
  </form>;
}
