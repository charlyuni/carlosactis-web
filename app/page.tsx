'use client';
import { useState } from 'react';
import Image from 'next/image';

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
  const [problem,setProblem] = useState('');
  const [sector,setSector] = useState('');
  const [result,setResult] = useState(false);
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
      <nav aria-label="Navegación principal"><a href="#soluciones">Soluciones</a><a href="#lab">AI Lab</a><a href="#sobre">Sobre mí</a></nav>
      <a className="cta small" href="#diagnostico">Evaluar mi empresa ↗</a>
    </header>
    <main>
      <section className="hero">
        <div><div className="eyebrow"><i/> CONSULTORÍA DE IA PARA EMPRESAS</div><h1>Menos tareas.<br/><em>Más negocio.</em></h1>
          <p>Consultoría de inteligencia artificial y automatización de procesos para empresas. Diseño agentes de IA e integraciones a medida para reducir trabajo manual y liberar tiempo.</p>
          <div className="actions"><a className="cta" href="#diagnostico">Descubre oportunidades de IA ↗</a><a className="secondary" href="#lab">Ver cómo funciona ↓</a></div>
          <small>Evaluación inicial · Sin compromiso · Atención directa</small></div>
        <div className="terminal"><div className="terminalhead"><span>● ● ●</span><span>PROCESS / LIVE DEMO</span></div>
          <div className="terminalbody"><div className="eyebrow">ENTRADA → PROCESAMIENTO → RESULTADO</div>
            {['Solicitud recibida','Información estructurada','Validación humana','Sistema actualizado'].map((x,i)=><div className="node" key={x}><b>0{i+1}</b><span>{x}</span><strong>✓</strong></div>)}
            <div className="status"><i/> Flujo ilustrativo · datos simulados</div>
          </div>
        </div>
      </section>
      <div className="strip">ESTRATEGIA <span>✳</span> AUTOMATIZACIÓN <span>✳</span> INGENIERÍA <span>✳</span> INTEGRACIÓN</div>
      <section id="soluciones"><div className="eyebrow">01 / SOLUCIONES</div><h2>La IA no es el objetivo.<br/><em>Resolver problemas, sí.</em></h2>
        <div className="cards">{[['01','Automatización inteligente','Reduce tareas manuales, conecta sistemas y crea agentes con supervisión.'],['02','Ingeniería de IA','Desarrollo software a medida e integro inteligencia artificial en tus productos.'],['03','Consultoría y formación','Identifico oportunidades, priorizo inversiones y preparo a tu equipo.']].map(([n,t,d])=><article key={n}><div className="eyebrow">/{n}</div><h3>{t}</h3><p>{d}</p><a href="#diagnostico">Explorar oportunidad ↗</a></article>)}</div>
      <div className="cards">{[["automatizacion-ia","Automatización de procesos"],["consultoria-ia","Consultoría de IA"],["agentes-ia","Agentes de IA"],["desarrollo-software","Desarrollo de software"],["integraciones","Integraciones"],["formacion-ia","Formación en IA"]].map(([slug,title])=><article key={slug}><h3>{title}</h3><a href={"/servicios/"+slug}>Ver servicio ↗</a></article>)}</div></section>
      <section id="lab"><div className="eyebrow">02 / AI LAB</div><h2>Prueba la lógica.<br/><em>No solo la promesa.</em></h2>
        <div className="lab"><div><div className="tabs">{cases.map((x,i)=><button disabled={running} aria-pressed={demo===i} key={x.title} onClick={()=>{setDemo(i);setStep(-1)}}>{x.title}</button>)}</div>
          <h3>{current.input}</h3><p>Demostración interactiva de un flujo empresarial. No utiliza datos reales ni un modelo conectado.</p>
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
          <div className="metric"><small>VALOR MENSUAL DEL TIEMPO LIBERADO</small><h2>{money.format(hours*rate*4.33*saving/100)}</h2><p>{(hours*4.33*saving/100).toFixed(1)} horas al mes. Estimación bruta, no ahorro garantizado ni neto de costes.</p></div>
        </div>
      </section>
      <section id="sobre" className="about"><figure className="founder-portrait"><Image src="/images/carlos-actis.webp" alt="Retrato profesional de Carlos Actis" width={1199} height={1312} sizes="(max-width: 800px) 100vw, 420px" quality={90}/><figcaption><span>CARLOS ACTIS</span><small>AI CONSULTING &amp; ENGINEERING</small></figcaption></figure>
        <div><div className="eyebrow">04 / DETRÁS DE LA TECNOLOGÍA</div><h2>Soy Carlos Actis.</h2><p>Desarrollador de software especializado en aplicaciones web e integración de sistemas. Mi enfoque combina ingeniería y análisis de procesos para construir soluciones de IA útiles, medibles y mantenibles.</p><a className="secondary" href="https://www.linkedin.com/in/carlosactis/">Conoce mi trayectoria en LinkedIn ↗</a></div>
      </section>
      <section id="diagnostico"><div className="eyebrow">05 / PRIMER PASO</div><h2>Empecemos por tu problema.</h2>
        <div className="lab"><form onSubmit={e=>{e.preventDefault();setResult(true)}}><label>Sector de tu empresa<input required value={sector} onChange={e=>{setSector(e.target.value);setResult(false)}} placeholder="Ej. servicios profesionales"/></label>
          <label>¿Qué proceso te gustaría mejorar?<textarea required value={problem} onChange={e=>{setProblem(e.target.value);setResult(false)}} placeholder="Describe una tarea repetitiva, sin datos confidenciales"/></label>
          <button className="cta">Preparar diagnóstico ↗</button><small>Evaluación local orientativa. No se envían ni almacenan datos.</small>
          </form><div className="metric" aria-live="polite">{result?<><h3>Tu próximo paso</h3><p>Para {sector}, conviene medir la frecuencia, el tiempo manual y las herramientas involucradas antes de elegir una solución.</p><p>Exploraremos automatización, integración y revisión humana según el proceso.</p><a className="cta" href="https://www.linkedin.com/in/carlosactis/">Contactar por LinkedIn ↗</a></>:<><h3>Sin compromisos. Sin soluciones prefabricadas.</h3><p>Primero entendemos el proceso. Después decidimos si la IA tiene sentido.</p></>}</div></div>
      </section>
    </main>
    <footer><a className="logo" href="#"><svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#d4fa78"/><path d="M17 11h-3a9 9 0 0 0 0 18h3M20 29l8-18 8 18M23 23h10" fill="none" stroke="#10150e" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/></svg>carlos<span>.</span>actis</a><span>Consultoría de IA · Servicios en remoto</span><a href="https://www.instagram.com/copiloto.automatico/">Instagram ↗</a><a href="https://www.linkedin.com/in/carlosactis/">LinkedIn ↗</a></footer>
  </>;
}
