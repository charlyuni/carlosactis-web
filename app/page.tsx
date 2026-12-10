'use client';
import { useState } from 'react';
import Image from 'next/image';
import DiagnosticAssistant from './components/diagnostic-assistant';
import LeadCapture from './components/lead-capture';
import ToolLogos from './components/tool-logos';
import { bookingUrl, whatsappUrl, primaryContactHref, primaryContactExternal } from './contact';

const ext = primaryContactExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const cases = [
  { title: 'Documentos', input: 'Factura recibida', steps: ['Clasificar documento','Extraer campos','Validar información','Preparar registro'], result: 'Registro listo para revisión' },
  { title: 'Ventas', input: 'Nueva consulta comercial', steps: ['Identificar necesidad','Clasificar oportunidad','Preparar respuesta','Derivar al responsable'], result: 'Oportunidad lista para seguimiento' },
  { title: 'Conocimiento', input: 'Pregunta sobre un procedimiento', steps: ['Buscar documentos','Recuperar fragmentos','Preparar respuesta','Adjuntar referencias'], result: 'Respuesta lista para revisión' }
];
export default function Page() {
  const [demo,setDemo] = useState(0);
  const [hours,setHours] = useState(20);
  const [rate,setRate] = useState(25);
  const [saving,setSaving] = useState(40);
  const [step,setStep] = useState(-1);
  const [running,setRunning] = useState(false);
  const current = cases[demo];
  const money = new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:0});
  function runDemo() {
    if(running) return;
    setRunning(true); setStep(0);
    let i = 0;
    const timer = setInterval(() => { i++; setStep(i); if(i===4) { clearInterval(timer); setRunning(false); } },500);
  }
  return <>
    <header>
      <a className="logo" href="#"><svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#d4fa78"/><path d="M17 11h-3a9 9 0 0 0 0 18h3M20 29l8-18 8 18M23 23h10" fill="none" stroke="#10150e" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>carlos<span>.</span>actis</a>
      <nav aria-label="Navegación principal"><a href="#soluciones">Soluciones</a><a href="#lab">AI Lab</a><a href="#sobre">Sobre mí</a><a href="#contacto">Contacto</a></nav>
      <a className="cta small" href={primaryContactHref} {...ext}>Reservar llamada ↗</a>
    </header>
    <main>
      <section className="hero">
        <div><div className="eyebrow"><i/> CONSULTORÍA DE IA PARA EMPRESAS</div><h1>Menos tareas.<br/><em>Más negocio.</em></h1>
          <p>Consultoría de inteligencia artificial y automatización de procesos para empresas. Diseño agentes de IA e integraciones a medida para reducir trabajo manual y liberar tiempo.</p>
          <div className="actions"><a className="cta" href={primaryContactHref} {...ext}>Reserva 30 min gratis ↗</a><a className="secondary" href="#diagnostico">O haz el diagnóstico en 2 min ↓</a></div>
          <small>Llamada de 30 minutos · Sin compromiso · Hablas directamente conmigo</small></div>
        <div className="terminal"><div className="terminalhead"><span>● ● ●</span><span>PROCESS / LIVE DEMO</span></div>
          <div className="terminalbody"><div className="eyebrow">ENTRADA → PROCESAMIENTO → RESULTADO</div>
            {['Solicitud recibida','Información estructurada','Validación humana','Sistema actualizado'].map((x,i)=><div className="node" key={x}><b>0{i+1}</b><span>{x}</span><strong>✓</strong></div>)}
            <div className="status"><i/> Así funciona un flujo automatizado</div>
          </div>
        </div>
      </section>
      <div className="strip">ESTRATEGIA <span>✳</span> AUTOMATIZACIÓN <span>✳</span> INGENIERÍA <span>✳</span> INTEGRACIÓN</div>
      <ToolLogos/>
      <section id="soluciones"><div className="eyebrow">01 / SOLUCIONES</div><h2>La IA no es el objetivo.<br/><em>Resolver problemas, sí.</em></h2>
        <div className="cards">{[['01','Automatización inteligente','Reduce tareas manuales, conecta sistemas y crea agentes con supervisión.'],['02','Ingeniería de IA','Desarrollo software a medida e integro inteligencia artificial en tus productos.'],['03','Consultoría y formación','Identifico oportunidades, priorizo inversiones y preparo a tu equipo.']].map(([n,t,d])=><article key={n}><div className="eyebrow">/{n}</div><h3>{t}</h3><p>{d}</p><a href="#diagnostico">Explorar oportunidad ↗</a></article>)}</div>
      <div className="cards">{[["automatizacion-ia","Automatización de procesos"],["consultoria-ia","Consultoría de IA"],["agentes-ia","Agentes de IA"],["desarrollo-software","Desarrollo de software"],["integraciones","Integraciones"],["formacion-ia","Formación en IA"]].map(([slug,title])=><article key={slug}><h3>{title}</h3><a href={"/servicios/"+slug}>Ver servicio ↗</a></article>)}</div></section>
      <section id="lab"><div className="eyebrow">02 / AI LAB</div><h2>Prueba la lógica.<br/><em>No solo la promesa.</em></h2>
        <div className="lab"><div><div className="tabs">{cases.map((x,i)=><button disabled={running} aria-pressed={demo===i} key={x.title} onClick={()=>{setDemo(i);setStep(-1)}}>{x.title}</button>)}</div>
          <h3>{current.input}</h3><p>Así se ve un flujo real paso a paso, en versión simplificada.</p>
          <button className="cta" disabled={running} onClick={runDemo}>{running?'Procesando…':'Ejecutar simulación ↗'}</button>
          </div><div className="flow" aria-live="polite">{current.steps.map((x,i)=><div className={'node '+(step>=i?'active':'')} key={x}><b>0{i+1}</b>{x}<strong>{step>i?'✓':step===i?'…':'○'}</strong></div>)}{step===4&&<p className="accent">{current.result}</p>}</div>
        </div>
      </section>
      <section id="roi"><div className="eyebrow">03 / IMPACTO</div><h2>¿Cuánto vale recuperar tiempo?</h2>
        <div className="lab"><div>{[
          {label:'Horas manuales por semana',value:hours,set:setHours,min:1,max:100},
          {label:'Coste por hora (EUR)',value:rate,set:setRate,min:1,max:100},
          {label:'Reducción estimada (%)',value:saving,set:setSaving,min:0,max:90}
        ].map(x=><label key={x.label}>{x.label}<b>{x.value}</b><input type="range" min={x.min} max={x.max} value={x.value} onChange={e=>x.set(Number(e.target.value))}/></label>)}</div>
          <div className="metric"><small>VALOR MENSUAL DEL TIEMPO LIBERADO</small><h2>{money.format(hours*rate*4.33*saving/100)}</h2><p>{(hours*4.33*saving/100).toFixed(1)} horas al mes. Estimación orientativa.</p><a className="cta" href={primaryContactHref} {...ext}>Hablemos de tu caso ↗</a></div>
        </div>
      </section>
      <section id="sobre" className="about"><figure className="founder-portrait"><Image src="/images/carlos-actis.webp" alt="Retrato profesional de Carlos Actis" width={1199} height={1312} sizes="(max-width: 800px) 100vw, 420px" quality={90}/><figcaption><span>CARLOS ACTIS</span><small>AI CONSULTING &amp; ENGINEERING</small></figcaption></figure>
        <div><div className="eyebrow">04 / DETRÁS DE LA TECNOLOGÍA</div><h2>Soy Carlos Actis.</h2><p>Desarrollador de software especializado en aplicaciones web e integración de sistemas. Mi enfoque combina ingeniería y análisis de procesos para construir soluciones de IA útiles, medibles y mantenibles.</p><div className="actions"><a className="cta" href={primaryContactHref} {...ext}>Habla conmigo ↗</a><a className="secondary" href="https://www.linkedin.com/in/carlosactis/" target="_blank" rel="noopener noreferrer">Mi trayectoria en LinkedIn ↗</a></div></div>
      </section>
      <section id="diagnostico"><div className="eyebrow">05 / DIAGNÓSTICO AUTOMATIZADO</div><h2>Descubre dónde recuperar tiempo.</h2><p>Un primer análisis guiado de las tareas que más trabajo consumen en tu empresa. Sin compromisos ni datos confidenciales.</p><DiagnosticAssistant/></section>
      <section id="contacto" className="contact"><div className="eyebrow">06 / CONTACTO</div><h2>¿Hablamos?<br/><em>Te respondo yo, no un bot.</em></h2>
        <div className="lab"><div className="contact-pitch">
          <p className="contact-lead">Así de sencillo:</p>
          <ol className="contact-steps">
            <li><b>Me cuentas</b> qué tarea os quita más tiempo.</li>
            <li><b>Lo analizamos</b> juntos en 30 minutos.</li>
            <li><b>Te digo</b> si se puede automatizar, cómo y cuánto costaría.</li>
          </ol>
          <div className="contact-channels">
            {bookingUrl && <a className="cta" href={bookingUrl} target="_blank" rel="noopener noreferrer">Reservar llamada gratis ↗</a>}
            {whatsappUrl && <a className="cta ghost" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Escríbeme por WhatsApp</a>}
          </div>
          <small>Sin compromiso · Respuesta en menos de 24 h laborables</small>
        </div>
        <div className="metric"><LeadCapture title="Escríbeme" intro="Déjame tu correo y una línea sobre tu caso. Te contesto en menos de 24 h laborables."/></div></div>
      </section>
    </main>
    {whatsappUrl && <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg></a>}
    <footer><a className="logo" href="#"><svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#d4fa78"/><path d="M17 11h-3a9 9 0 0 0 0 18h3M20 29l8-18 8 18M23 23h10" fill="none" stroke="#10150e" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>carlos<span>.</span>actis</a><span>Consultoría de IA · Servicios en remoto</span><a href="https://www.instagram.com/copiloto.automatico/">Instagram ↗</a><a href="#contacto">Contacto</a><a href="/privacidad">Privacidad</a><a href="https://www.linkedin.com/in/carlosactis/">LinkedIn ↗</a></footer>
  </>;
}
