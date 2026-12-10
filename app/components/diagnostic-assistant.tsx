'use client';
import { useMemo, useState } from 'react';
import LeadCapture from './lead-capture';

type ProcessType='documents'|'sales'|'support'|'internal'|'other';
const processTypes:Record<ProcessType,{label:string;solution:string;example:string;checks:string[]}> = {
  documents:{label:'Documentos y datos',solution:'Procesamiento documental con revisión humana',example:'Extraer, validar y registrar datos de documentos en un sistema.',checks:['Calidad y variedad de documentos','Campos obligatorios y gestión de excepciones','Permisos y tratamiento de datos']},
  sales:{label:'Ventas y seguimiento',solution:'Asistente comercial conectado al CRM',example:'Clasificar consultas, preparar respuestas y actualizar oportunidades.',checks:['Origen y volumen de oportunidades','Integración con CRM y correo','Aprobación de mensajes salientes']},
  support:{label:'Atención a clientes',solution:'Asistente de consultas con derivación humana',example:'Responder preguntas frecuentes usando fuentes verificables.',checks:['Documentación disponible','Escalado de casos delicados','Control de respuestas incorrectas']},
  internal:{label:'Operaciones internas',solution:'Automatización de tareas y herramientas',example:'Coordinar pasos repetitivos entre aplicaciones y responsables.',checks:['Mapa del proceso y excepciones','APIs de las herramientas','Registro de errores y supervisión']},
  other:{label:'Otro proceso',solution:'Diagnóstico de procesos y viabilidad de IA',example:'Identificar tareas repetitivas antes de seleccionar una tecnología.',checks:['Frecuencia y coste de la tarea','Disponibilidad de datos','Viabilidad de un piloto pequeño']}
};

export default function DiagnosticAssistant(){
  const [sector,setSector]=useState('');
  const [kind,setKind]=useState<ProcessType>('documents');
  const [description,setDescription]=useState('');
  const [hours,setHours]=useState(5);
  const [cost,setCost]=useState(25);
  const [tools,setTools]=useState('');
  const [sensitive,setSensitive]=useState(false);
  const [submitted,setSubmitted]=useState(false);
  const [copied,setCopied]=useState(false);
  const proposal=useMemo(()=>{
    const candidate=processTypes[kind];
    const monthlyHours=hours*4.33;
    const low=monthlyHours*.2;
    const high=monthlyHours*.5;
    const format=(n:number)=>n.toLocaleString('es-ES',{maximumFractionDigits:0});
    return {
      ...candidate,monthlyHours:format(monthlyHours),
      saved:`${format(low)}–${format(high)}`,
      economic:`${format(low*cost)}–${format(high*cost)} €`,
    };
  },[hours,cost,kind]);

  const summary=`Diagnóstico inicial de automatización — Carlos Actis\nSector: ${sector.trim()}\nProceso: ${processTypes[kind].label}\nDescripción: ${description.trim()}\nHerramientas: ${tools.trim()||'Por definir'}\nHoras semanales actuales: ${hours}\nCoste/hora estimado: ${cost} EUR\nRuta recomendada: ${proposal.solution}\nPotencial ilustrativo de reducción del 20–50%: ${proposal.saved} h/mes (${proposal.economic}/mes, bruto)\nPuntos a revisar: ${proposal.checks.join('; ')}\nDatos sensibles: ${sensitive?'Sí, requiere revisión de privacidad y protección':'No indicados'}\n\nEstimación orientativa, no un compromiso ni un análisis con IA generativa.`;

  return <div className="lab diagnostic-layout">
    <form onSubmit={e=>{e.preventDefault();setSubmitted(true);setCopied(false)}} className="diagnostic-form">
      <div className="eyebrow">ASISTENTE DE DIAGNÓSTICO / 5 PREGUNTAS</div>
      <p>Responde con información general. No incluyas nombres de clientes, contraseñas ni datos confidenciales.</p>
      <label>1. ¿A qué sector pertenece tu empresa?
        <input required maxLength={100} value={sector} onChange={e=>{setSector(e.target.value);setSubmitted(false)}} placeholder="Ej. asesoría, agencia, consultora"/>
      </label>
      <label>2. ¿Qué tipo de trabajo quieres mejorar?
        <select value={kind} onChange={e=>{setKind(e.target.value as ProcessType);setSubmitted(false)}}>
          {Object.entries(processTypes).map(([id,item])=><option key={id} value={id}>{item.label}</option>)}
        </select>
      </label>
      <label>Describe brevemente el proceso
        <textarea required minLength={15} maxLength={800} value={description} onChange={e=>{setDescription(e.target.value);setSubmitted(false)}} placeholder="Ej. recibimos facturas por correo y registramos los datos a mano"/>
      </label>
      <label>3. ¿Cuántas horas por semana ocupa actualmente?
        <b>{hours} h</b>
        <input type="range" min="1" max="80" value={hours} onChange={e=>{setHours(Number(e.target.value));setSubmitted(false)}}/>
      </label>
      <label>4. Coste estimado de una hora de trabajo
        <b>{cost} €</b>
        <input type="range" min="10" max="100" step="5" value={cost} onChange={e=>{setCost(Number(e.target.value));setSubmitted(false)}}/>
      </label>
      <label>5. ¿Qué herramientas utiliza el equipo? (opcional)
        <input maxLength={160} value={tools} onChange={e=>{setTools(e.target.value);setSubmitted(false)}} placeholder="Ej. Gmail, Excel, HubSpot"/>
      </label>
      <label className="diagnostic-checkbox">
        <input type="checkbox" checked={sensitive} onChange={e=>{setSensitive(e.target.checked);setSubmitted(false)}}/>
        <span>El proceso podría involucrar datos personales o información sensible.</span>
      </label>
      <button className="cta" type="submit">Ver diagnóstico orientativo ↗</button>
      <small>Herramienta local basada en criterios predefinidos. No envía datos al servidor, no usa todavía un modelo de IA ni registra información en el CRM.</small>
    </form>
    <div className="metric diagnostic-output" aria-live="polite">
      {submitted ? <>
        <div className="eyebrow">RESULTADO PRELIMINAR · NO VINCULANTE</div>
        <h3>{proposal.solution}</h3>
        <p>{proposal.example}</p>
        <div className="diagnostic-kpis">
          <div><small>TIEMPO POTENCIALMENTE LIBERADO / MES</small><strong>{proposal.saved} h</strong></div>
          <div><small>VALOR BRUTO ILUSTRATIVO / MES</small><strong>{proposal.economic}</strong></div>
        </div>
        <p>Estimación hipotética aplicando una reducción del 20–50 % de horas. No es una previsión de resultados; faltan costes de implementación, errores y supervisión.</p>
        <h3>Qué verificar en un piloto</h3>
        <ul>{proposal.checks.map(item=><li key={item}>{item}</li>)}</ul>
        {sensitive && <p><strong>Privacidad:</strong> el piloto debe evaluar bases legales, minimización de datos, permisos y proveedores antes de incorporar información real.</p>}
        <div className="actions">
          <button type="button" className="cta" onClick={()=>{void navigator.clipboard.writeText(summary).then(()=>setCopied(true)).catch(()=>setCopied(false))}}>{copied?'Resumen copiado ✓':'Copiar resumen ↗'}</button>
          <a className="secondary" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/carlosactis/">Hablar con Carlos ↗</a>
        </div>
        <LeadCapture key={summary} sector={sector.trim()} summary={summary}/>
      </> : <>
        <div className="eyebrow">TU RESULTADO APARECERÁ AQUÍ</div>
        <h3>De una tarea repetitiva a un proceso medible.</h3>
        <p>Con cinco respuestas prepararemos una ruta de automatización, los aspectos a validar y una estimación de valor basada en tus hipótesis.</p>
        <p>No se guarda ninguna respuesta: podrás copiar el resumen y compartirlo voluntariamente.</p>
      </>}
    </div>
  </div>;
}
