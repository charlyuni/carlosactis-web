import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { primaryContactHref, primaryContactExternal } from '../../contact';
const ext = primaryContactExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};

type Service = { title: string; intro: string; problems: string[]; examples: string[]; how: string };
const services: Record<string, Service> = {
  'automatizacion-ia': {
    title: 'Automatización de procesos con IA para empresas',
    intro: 'Sacale a tu equipo el trabajo repetitivo sin perder el control. Automatizo tareas administrativas y comerciales con inteligencia artificial y revisión humana donde hace falta.',
    problems: ['Pedidos que llegan por WhatsApp y se cargan a mano', 'Facturas y remitos que alguien tipea en el sistema', 'Planillas de Excel que se actualizan copiando y pegando', 'Presupuestos que se olvidan de seguir'],
    examples: ['Un asistente que lee el pedido de WhatsApp, lo carga en la planilla y le confirma al cliente.', 'Lectura automática de facturas de proveedores: CUIT, fecha, importes e IVA, listos para revisar.', 'Reporte semanal de ventas que llega solo al mail o al WhatsApp del dueño.'],
    how: 'Medimos cuánto tiempo lleva hoy la tarea, armamos un piloto con tu equipo y comparamos el antes y el después. Si funciona, lo extendemos.',
  },
  'agentes-ia': {
    title: 'Agentes de IA para atención y ventas',
    intro: 'Asistentes que responden consultas, buscan información y ejecutan tareas concretas, con límites claros y derivación a una persona cuando hace falta.',
    problems: ['Consultas repetidas que ocupan horas del día', 'Clientes que escriben fuera de horario y no reciben respuesta', 'Información dispersa entre mails, planillas y documentos'],
    examples: ['Asistente de WhatsApp que responde precios, stock y horarios.', 'Clasificación de consultas comerciales y derivación al vendedor indicado.', 'Buscador interno que responde con los procedimientos de la empresa.'],
    how: 'Definimos qué puede hacer el agente y qué no, lo probamos con casos reales y fijamos en qué momentos interviene una persona.',
  },
  'integraciones': {
    title: 'Integración de sistemas e inteligencia artificial',
    intro: 'Conectá las herramientas que ya usan para que la información no se cargue dos veces.',
    problems: ['El mismo dato cargado en el sistema de gestión, en Excel y en el mail', 'Errores al pasar información de una herramienta a otra', 'Reportes que tardan días en armarse'],
    examples: ['Sincronizar pedidos de WhatsApp o del formulario web con Google Sheets o el sistema de gestión.', 'Avisos automáticos cuando un cliente se atrasa en un pago.', 'Tablero con los números del negocio actualizado solo.'],
    how: 'Reviso qué permite cada herramienta, diseño la conexión con registro de errores y la dejo documentada para tu equipo.',
  },
  'consultoria-ia': {
    title: 'Consultoría de inteligencia artificial para pymes',
    intro: 'Antes de invertir, sabé dónde la IA les ahorra tiempo de verdad y dónde no vale la pena.',
    problems: ['No saber por dónde empezar con la IA', 'Probar herramientas sueltas sin resultados', 'Miedo a gastar en algo que el equipo no va a usar'],
    examples: ['Mapa de procesos de la empresa con las oportunidades ordenadas por impacto.', 'Estimación de horas y costos antes de decidir.', 'Plan de un piloto chico y medible.'],
    how: 'Charlo con las personas que hacen el trabajo, estimo costos y beneficios y te entrego un plan concreto con prioridades.',
  },
  'desarrollo-software': {
    title: 'Desarrollo de software a medida con IA',
    intro: 'Aplicaciones a medida para tu negocio o tu sector, con inteligencia artificial integrada donde suma.',
    problems: ['Procesos que ningún software estándar resuelve bien', 'Herramientas caras que se usan a medias', 'Ideas de producto para un rubro que nadie desarrolló'],
    examples: ['Portales para clientes con información de sus operaciones.', 'Apps para un sector específico, como consignatarias de hacienda.', 'Herramientas internas para el equipo administrativo.'],
    how: 'Arranco con un prototipo funcional en pocas semanas, lo validamos con usuarios reales y recién después lo ampliamos.',
  },
  'formacion-ia': {
    title: 'Capacitación en IA para equipos de trabajo',
    intro: 'Tu equipo aprende a usar la IA con criterio, en sus tareas de todos los días.',
    problems: ['Equipo que usa ChatGPT sin método o no lo usa', 'Dudas sobre qué datos se pueden compartir', 'Herramientas compradas que nadie aprovecha'],
    examples: ['Taller práctico con tareas reales de la empresa.', 'Guía de buenas prácticas y uso seguro de datos.', 'Plantillas de instrucciones listas para usar.'],
    how: 'Adapto los ejercicios al trabajo de cada área y medimos después qué se aplicó.',
  },
};

type Props = {params: Promise<{slug:string}>};
export function generateStaticParams(){return Object.keys(services).map(slug=>({slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;const s=services[slug];if(!s)return {};
  const title=s.title+' | Carlos Actis';
  return {title,description:s.intro,alternates:{canonical:'/servicios/'+slug},openGraph:{title,description:s.intro,url:'/servicios/'+slug,locale:'es_AR'}};
}
export default async function Service({params}:Props){
  const {slug}=await params;
  if(!Object.hasOwn(services,slug))notFound();
  const s=services[slug];
  return <><header><Link className="logo" href="/">carlos<span>.</span>actis</Link><a className="cta small" href={primaryContactHref} {...ext}>Agendar llamada ↗</a></header>
  <main>
    <section><div className="eyebrow">SERVICIOS · EMPRESAS DEL INTERIOR DE ARGENTINA</div><h1>{s.title}</h1><p className="lead">{s.intro}</p>
      <div className="actions"><a className="cta" href={primaryContactHref} {...ext}>Agendá 30 min gratis ↗</a><Link className="secondary" href="/#diagnostico">Hacer el diagnóstico ↗</Link></div></section>
    <section><div className="offer-grid">
      <article className="offer-card"><div className="eyebrow">¿TE PASA ESTO?</div><ul className="check-list">{s.problems.map(x=><li key={x}>{x}</li>)}</ul></article>
      <article className="offer-card"><div className="eyebrow">EJEMPLOS</div><ul className="check-list">{s.examples.map(x=><li key={x}>{x}</li>)}</ul></article>
    </div>
    <h2>Cómo trabajamos</h2><p className="lead">{s.how}</p>
    <ol className="partner-steps"><li><b>Charlamos</b> 30 minutos, gratis.</li><li><b>Piloto</b> en 2 o 3 semanas.</li><li><b>Escalamos</b> si funciona.</li></ol>
    <div className="actions"><a className="cta" href={primaryContactHref} {...ext}>Quiero empezar ↗</a><Link className="secondary" href="/#roi">Calcular el impacto ↗</Link></div></section>
    <section><h2>Otros servicios</h2><div className="cards">{Object.entries(services).filter(([k])=>k!==slug).map(([k,v])=><article key={k}><h3>{v.title}</h3><p>{v.intro}</p><Link href={'/servicios/'+k}>Ver servicio ↗</Link></article>)}</div></section>
  </main>
  <footer><Link href="/">Carlos Actis</Link><Link href="/productos">Productos</Link><Link href="/#contacto">Contacto ↗</Link></footer></>;
}
