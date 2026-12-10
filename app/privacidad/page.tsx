import Link from 'next/link';
export const dynamic='force-dynamic';
export const metadata={title:'Privacidad | Carlos Actis',description:'Información sobre el tratamiento de datos del formulario de diagnóstico de Carlos Actis.',robots:{index:true,follow:true}};
export default function Privacy(){
  const contact=process.env.PRIVACY_CONTACT_EMAIL;
  return <><header><Link className="logo" href="/">carlos<span>.</span>actis</Link><Link href="/">Volver a la web ↗</Link></header><main><section><div className="eyebrow">TRANSPARENCIA Y PROTECCIÓN DE DATOS</div><h1>Privacidad</h1>
    <p>Esta información se refiere al formulario de contacto del diagnóstico empresarial.</p>
    <h3>Responsable y contacto</h3><p>Responsable: Carlos Actis. {contact?<>Para consultas sobre privacidad y ejercicio de derechos, escribe a <a className="accent" href={'mailto:'+contact}>{contact}</a>.</>:<>El canal de contacto de privacidad está pendiente de habilitación. Por ese motivo, la recepción de solicitudes personales permanece desactivada.</>}</p>
    <h3>Qué datos recibimos</h3><p>Solo si decides enviar la solicitud: empresa, correo de contacto, sector y descripción general del proceso, además de la fecha de aceptación de esta información. No incluyas datos de clientes, contraseñas ni información sensible. El diagnóstico local no envía datos por sí solo.</p>
    <h3>Para qué los utilizamos</h3><p>Gestionamos tu petición de contacto y evaluamos si podemos ayudarte con el proceso que describiste. No utilizaremos estos datos para enviarte publicidad no solicitada ni para tomar decisiones automatizadas con efectos legales.</p>
    <h3>Base jurídica</h3><p>Tratamos los datos necesarios para responder a una solicitud de información o servicios realizada por ti y, cuando corresponda, sobre la base de tu consentimiento explícito para que te contactemos.</p>
    <h3>Proveedores y transferencias</h3><p>Utilizamos infraestructura tecnológica para alojar la web y proteger la recepción de mensajes, incluyendo Vercel, Supabase y Cloudflare Turnstile. Sus tratamientos, ubicaciones y posibles transferencias internacionales deben considerarse conforme a los acuerdos y políticas aplicables de cada proveedor. El formulario público no envía tu diagnóstico al modelo de IA generativa.</p>
    <h3>Conservación</h3><p>Conservaremos las solicitudes solo durante el tiempo necesario para responder y, si hubiera una relación comercial, durante los plazos aplicables. Antes de activar la recogida se documentará un plazo concreto de revisión y eliminación de contactos inactivos.</p>
    <h3>Tus derechos</h3><p>Puedes solicitar acceso, rectificación, supresión, limitación, oposición o portabilidad cuando corresponda, y retirar tu consentimiento si el tratamiento se basa en él. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD).</p>
    <p><small>Versión inicial: 10 de diciembre de 2026. La información debe revisarse antes de habilitar la recogida pública de contactos.</small></p>
  </section></main><footer><Link href="/">Inicio</Link><span>Carlos Actis · Consultoría de IA</span></footer></>;
}
