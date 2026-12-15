'use client';
import { useState } from 'react';
import Image from 'next/image';
import DiagnosticAssistant from './components/diagnostic-assistant';
import LeadCapture from './components/lead-capture';
import ToolLogos from './components/tool-logos';
import { bookingUrl, whatsappUrl, primaryContactHref, primaryContactExternal } from './contact';
import { pilotPrice, aboutFacts, cases as realCases, testimonials, products } from './content';

const ext = primaryContactExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const demos = [
  { title: 'Pedidos', input: 'Pedido por WhatsApp', steps: ['Leer el mensaje','Identificar productos y cantidades','Cargar en la planilla','Confirmar al cliente'], result: 'Pedido cargado y cliente avisado' },
  { title: 'Facturas', input: 'Factura de proveedor', steps: ['Clasificar documento','Extraer CUIT, fecha e importes','Validar datos','Preparar registro'], result: 'Factura lista para revisión' },
  { title: 'Clientes', input: 'Consulta de un cliente', steps: ['Entender la consulta','Buscar la información','Preparar respuesta','Derivar si hace falta'], result: 'Respuesta lista para enviar' }
];

const faqs: [string, string][] = [
  ['¿Cuánto cuesta?', 'La primera charla es gratis. Después te paso un precio cerrado para el piloto, según el proceso que elijamos. Sin abonos obligatorios: si después querés mantenimiento o más automatizaciones, lo vemos aparte.'],
  ['¿Necesito saber de tecnología?', 'No. Trabajo con las herramientas que ya usan (WhatsApp, Excel, Google Sheets, el sistema de gestión) y dejo todo funcionando con tu equipo.'],
  ['¿Trabajás a distancia?', 'Sí. Todo se hace por videollamada y WhatsApp, así que da igual en qué ciudad esté tu empresa.'],
  ['¿Qué pasa con los datos de mi empresa?', 'Uso solo los datos necesarios para el proceso, con accesos que vos controlás. Las automatizaciones tienen revisión humana donde hace falta.'],
  ['¿Cómo funciona la asociación en productos?', 'Si tenés una red de clientes en un sector, yo aporto la app y su desarrollo. Vos la ofrecés a tus clientes, cobramos una suscripción y compartimos un porcentaje de lo que se factura.'],
];

export default function Page() {
  const [demo,setDemo] = useState(0);
  const [hours,setHours] = useState(20);
  const [rate,setRate] = useState(6);
  const [saving,setSaving] = useState(40);
  const [step,setStep] = useState(-1);
  const [running,setRunning] = useState(false);
  const current = demos[demo];
  const money = new Intl.NumberFormat('es-AR',{style:'currency',currency:'USD',maximumFractionDigits:0});
  function runDemo() {
    if(running) return;
    setRunning(true); setStep(0);
    let i = 0;
    const timer = setInterval(() => { i++; setStep(i); if(i===4) { clearInterval(timer); setRunning(false); } },500);
  }
  return <>
    <header>
      <a className="logo" href="#"><svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#d4fa78"/><path d="M17 11h-3a9 9 0 0 0 0 18h3M20 29l8-18 8 18M23 23h10" fill="none" stroke="#10150e" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>carlos<span>.</span>actis</a>
      <nav aria-label="Navegación principal"><a href="#servicios">Servicios</a><a href="#productos">Productos</a><a href="#proceso">Cómo trabajo</a><a href="#sobre">Sobre mí</a><a href="#contacto">Contacto</a></nav>
      <a className="cta small" href={primaryContactHref} {...ext}>Agendar llamada ↗</a>
    </header>
    <main>
      <section className="hero">
        <div><div className="eyebrow"><i/> AUTOMATIZACIÓN CON IA · EMPRESAS DEL INTERIOR DE ARGENTINA</div><h1>Menos tareas.<br/><em>Más negocio.</em></h1>
          <p>Ayudo a empresas del interior del país a ahorrar horas de trabajo manual con inteligencia artificial: pedidos por WhatsApp, facturas, planillas y seguimiento de clientes. Trato directo, uno a uno, sin agencias de por medio.</p>
          <div className="actions"><a className="cta" href={primaryContactHref} {...ext}>Agendá 30 min gratis ↗</a><a className="secondary" href="#diagnostico">O hacé el diagnóstico en 2 min ↓</a></div>
          <small>Videollamada de 30 minutos · Sin compromiso · Hablás directamente conmigo</small></div>
        <div className="terminal"><div className="terminalhead"><span>● ● ●</span><span>PROCESO AUTOMATIZADO</span></div>
          <div className="terminalbody"><div className="eyebrow">ENTRADA → PROCESAMIENTO → RESULTADO</div>
            {['Pedido por WhatsApp','Datos cargados en la planilla','Revisión de tu equipo','Cliente avisado'].map((x,i)=><div className="node" key={x}><b>0{i+1}</b><span>{x}</span><strong>✓</strong></div>)}
            <div className="status"><i/> Así funciona un flujo automatizado</div>
          </div>
        </div>
      </section>
      <ToolLogos/>

      <section id="servicios"><div className="eyebrow">01 / DOS FORMAS DE TRABAJAR JUNTOS</div><h2>Automatizo tu empresa.<br/><em>O lanzamos un producto juntos.</em></h2>
        <div className="offer-grid">
          <article className="offer-card">
            <div className="eyebrow">/A · AUTOMATIZACIONES CON IA</div>
            <h3>Para empresas que pierden horas en tareas repetitivas</h3>
            <ul className="check-list">
              <li>Pedidos y consultas de WhatsApp que se responden y registran solos</li>
              <li>Facturas y remitos cargados sin tipear</li>
              <li>Seguimiento de clientes y presupuestos sin que se escape ninguno</li>
              <li>Reportes automáticos en Excel o Google Sheets</li>
            </ul>
            <a className="cta" href="#oferta">Ver cómo empezar ↓</a>
          </article>
          <article className="offer-card">
            <div className="eyebrow">/B · PRODUCTOS POR SECTOR</div>
            <h3>Para empresas con una red de clientes en un sector</h3>
            <p>Desarrollo apps pensadas para un rubro concreto. <b>Vos ponés los clientes, yo pongo la app</b>, y compartimos lo que se factura por suscripciones.</p>
            <ul className="check-list">
              <li>Sin inversión inicial en desarrollo</li>
              <li>Producto propio para ofrecer a tus clientes</li>
              <li>Ingreso recurrente para los dos</li>
            </ul>
            <a className="cta ghost" href="#productos">Ver productos ↓</a>
          </article>
        </div>
        <div className="service-links"><span>Servicios:</span>{[["automatizacion-ia","Automatización de procesos"],["agentes-ia","Agentes de IA"],["integraciones","Integraciones"],["consultoria-ia","Consultoría de IA"],["desarrollo-software","Desarrollo a medida"],["formacion-ia","Capacitación en IA"]].map(([slug,title])=><a key={slug} href={"/servicios/"+slug}>{title}</a>)}</div>
      </section>

      <section id="oferta"><div className="eyebrow">02 / PARA EMPEZAR</div><h2>Un proceso automatizado<br/><em>en 3 semanas.</em></h2>
        <div className="lab"><div>
          <h3>Piloto de automatización</h3>
          <p>Elegimos juntos la tarea que más tiempo les consume y la dejo funcionando. Medimos las horas antes y después, así sabés exactamente cuánto ganaste.</p>
          <ul className="check-list">
            <li>Relevamiento de procesos por videollamada</li>
            <li>Elección del proceso con más retorno</li>
            <li>Automatización funcionando con tu equipo</li>
            <li>Medición de horas ahorradas</li>
            <li>Ajustes durante el primer mes</li>
          </ul>
        </div>
        <div className="metric price-box">
          <small>INVERSIÓN</small>
          <h2>{pilotPrice || 'Precio cerrado'}</h2>
          <p>{pilotPrice ? 'Precio final, sin sorpresas.' : 'Te paso un precio fijo después de la primera charla, según el proceso.'} La primera llamada es gratis.</p>
          <a className="cta" href={primaryContactHref} {...ext}>Agendar charla gratis ↗</a>
        </div></div>
      </section>

      <section id="proceso"><div className="eyebrow">03 / CÓMO TRABAJO</div><h2>Simple, directo<br/><em>y sin vueltas.</em></h2>
        <div className="cards steps">{[
          ['01','Charlamos','30 minutos por videollamada. Me contás cómo trabajan y qué les quita tiempo. Gratis y sin compromiso.'],
          ['02','Piloto','En 2 o 3 semanas dejo funcionando un proceso concreto y medimos el resultado.'],
          ['03','Escalamos','Si funciona, seguimos con más procesos o con mantenimiento mensual. Vos decidís.'],
        ].map(([n,t,d])=><article key={n}><div className="eyebrow">/{n}</div><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section id="productos"><div className="eyebrow">04 / PRODUCTOS POR SECTOR</div><h2>Apps para tu sector.<br/><em>Ganamos juntos.</em></h2>
        <p className="lead">Busco socios con llegada a un rubro: cámaras, cooperativas, consignatarias, distribuidoras. Yo desarrollo y mantengo la app. Ustedes la ofrecen a sus clientes. Compartimos un porcentaje de cada suscripción.</p>
        <div className="offer-grid">
          {products.map(p=><article className="offer-card" key={p.slug}>
            <div className="eyebrow">{p.sector.toUpperCase()} · {p.status.toUpperCase()}</div>
            <h3>{p.title}</h3><p>{p.summary}</p>
            <ul className="check-list">{p.features.map(f=><li key={f}>{f}</li>)}</ul>
            <a className="cta" href={'/productos#'+p.slug}>Ver producto ↗</a>
          </article>)}
          <article className="offer-card dashed">
            <div className="eyebrow">TU SECTOR</div>
            <h3>¿Tenés clientes en otro rubro?</h3>
            <p>Si ves un problema que se repite en todos tus clientes, puede ser el próximo producto. Contame la idea y vemos si tiene sentido armar un MVP.</p>
            <a className="cta ghost" href={whatsappUrl || '#contacto'} {...(whatsappUrl?{target:'_blank',rel:'noopener noreferrer'}:{})}>Proponer un sector ↗</a>
          </article>
        </div>
        <ol className="partner-steps">
          <li><b>Vos aportás</b> la red de clientes y el conocimiento del rubro.</li>
          <li><b>Yo aporto</b> la app: desarrollo, adaptación y mantenimiento.</li>
          <li><b>Compartimos</b> un porcentaje de cada suscripción.</li>
        </ol>
      </section>

      {realCases.length>0 && <section id="casos"><div className="eyebrow">CASOS</div><h2>Resultados reales.</h2>
        <div className="cards">{realCases.map(c=><article key={c.sector+c.problem}><div className="eyebrow">{c.sector.toUpperCase()}</div><p><b>Problema:</b> {c.problem}</p><p><b>Solución:</b> {c.solution}</p><p className="accent"><b>{c.result}</b></p></article>)}</div>
      </section>}

      <section id="lab"><div className="eyebrow">05 / PROBALO</div><h2>Mirá cómo funciona<br/><em>paso a paso.</em></h2>
        <div className="lab"><div><div className="tabs">{demos.map((x,i)=><button disabled={running} aria-pressed={demo===i} key={x.title} onClick={()=>{setDemo(i);setStep(-1)}}>{x.title}</button>)}</div>
          <h3>{current.input}</h3><p>Así se ve un flujo real, en versión simplificada.</p>
          <button className="cta" disabled={running} onClick={runDemo}>{running?'Procesando…':'Ejecutar simulación ↗'}</button>
          </div><div className="flow" aria-live="polite">{current.steps.map((x,i)=><div className={'node '+(step>=i?'active':'')} key={x}><b>0{i+1}</b>{x}<strong>{step>i?'✓':step===i?'…':'○'}</strong></div>)}{step===4&&<p className="accent">{current.result}</p>}</div>
        </div>
      </section>

      <section id="roi"><div className="eyebrow">06 / IMPACTO</div><h2>¿Cuánto vale recuperar tiempo?</h2>
        <div className="lab"><div>{[
          {label:'Horas de trabajo manual por semana',value:hours,set:setHours,min:1,max:100},
          {label:'Costo por hora (USD)',value:rate,set:setRate,min:1,max:50},
          {label:'Reducción estimada (%)',value:saving,set:setSaving,min:0,max:90}
        ].map(x=><label key={x.label}>{x.label}<b>{x.value}</b><input type="range" min={x.min} max={x.max} value={x.value} onChange={e=>x.set(Number(e.target.value))}/></label>)}</div>
          <div className="metric"><small>VALOR MENSUAL DEL TIEMPO LIBERADO</small><h2>{money.format(hours*rate*4.33*saving/100)}</h2><p>{(hours*4.33*saving/100).toFixed(1)} horas al mes que tu equipo puede dedicar a vender y atender clientes. Estimación orientativa.</p><a className="cta" href={primaryContactHref} {...ext}>Hablemos de tu caso ↗</a></div>
        </div>
      </section>

      <section id="sobre" className="about"><figure className="founder-portrait"><Image src="/images/carlos-actis.webp" alt="Retrato profesional de Carlos Actis" width={1199} height={1312} sizes="(max-width: 800px) 100vw, 420px" quality={90}/><figcaption><span>CARLOS ACTIS</span><small>AUTOMATIZACIÓN E IA</small></figcaption></figure>
        <div><div className="eyebrow">07 / SOBRE MÍ</div><h2>Soy Carlos Actis.</h2>
          <p>Soy desarrollador de software y me dedico a automatizar procesos e integrar sistemas con inteligencia artificial.</p>
          <p>Elegí trabajar con empresas del interior porque ahí el trato uno a uno hace la diferencia. No vendo paquetes armados ni tecnología por moda: primero entiendo cómo trabajan, después propongo lo mínimo que funciona y lo dejo andando con tu equipo.</p>
          {aboutFacts.length>0 && <ul className="check-list">{aboutFacts.map(f=><li key={f}>{f}</li>)}</ul>}
          <div className="actions"><a className="cta" href={primaryContactHref} {...ext}>Hablá conmigo ↗</a></div></div>
      </section>

      {testimonials.length>0 && <section id="testimonios"><div className="eyebrow">TESTIMONIOS</div><h2>Lo que dicen.</h2>
        <div className="cards">{testimonials.map(t=><article key={t.name}><p>“{t.quote}”</p><p className="accent"><b>{t.name}</b> · {t.role}</p></article>)}</div>
      </section>}

      <section id="diagnostico"><div className="eyebrow">08 / DIAGNÓSTICO</div><h2>Descubrí dónde recuperar tiempo.</h2><p>Un primer análisis guiado de las tareas que más trabajo les consumen. Sin compromiso ni datos confidenciales.</p><DiagnosticAssistant/></section>

      <section id="faq"><div className="eyebrow">09 / PREGUNTAS FRECUENTES</div><h2>Lo que suelen preguntarme.</h2>
        <div className="faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section id="contacto" className="contact"><div className="eyebrow">10 / CONTACTO</div><h2>¿Charlamos?<br/><em>Te respondo yo, no un bot.</em></h2>
        <div className="lab"><div className="contact-pitch">
          <p className="contact-lead">Así de simple:</p>
          <ol className="contact-steps">
            <li><b>Me contás</b> qué tarea les quita más tiempo.</li>
            <li><b>Lo analizamos</b> juntos en 30 minutos.</li>
            <li><b>Te digo</b> si se puede automatizar, cómo y cuánto costaría.</li>
          </ol>
          <div className="contact-channels">
            {bookingUrl && <a className="cta" href={bookingUrl} target="_blank" rel="noopener noreferrer">Agendar llamada gratis ↗</a>}
            {whatsappUrl && <a className="cta ghost" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Escribime por WhatsApp</a>}
          </div>
          <small>Sin compromiso · Respuesta en menos de 24 h hábiles</small>
        </div>
        <div className="metric"><LeadCapture title="Escribime" intro="Dejame tu correo y una línea sobre tu caso. Te contesto en menos de 24 h hábiles."/></div></div>
      </section>
    </main>
    {whatsappUrl && <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg></a>}
    <footer><a className="logo" href="#"><svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#d4fa78"/><path d="M17 11h-3a9 9 0 0 0 0 18h3M20 29l8-18 8 18M23 23h10" fill="none" stroke="#10150e" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>carlos<span>.</span>actis</a><span>Automatización con IA · Empresas del interior de Argentina · Trabajo remoto</span><a href="https://www.instagram.com/copiloto.automatico/">Instagram ↗</a><a href="#contacto">Contacto</a><a href="/privacidad">Privacidad</a><a href="https://www.linkedin.com/in/carlosactis/">LinkedIn ↗</a></footer>
  </>;
}
