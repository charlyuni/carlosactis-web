// Contenido editable de la web. Lo que esté vacío no se muestra.
// Buscá "PENDIENTE" para ver lo que falta completar.

/** Precio de entrada del piloto. Ej: 'Desde USD 400'. Vacío = "precio cerrado tras la primera llamada". */
export const pilotPrice = ''; // PENDIENTE

/** Datos breves para "Sobre mí". Ej: '8 años desarrollando software', 'Nacido en Rafaela, Santa Fe'. */
export const aboutFacts: string[] = [
  // PENDIENTE: años de experiencia, ciudad de origen, sectores o empresas en las que trabajaste.
];

/** Casos reales. La sección aparece en cuanto haya al menos uno. */
export const cases: { sector: string; problem: string; solution: string; result: string }[] = [
  // PENDIENTE. Ejemplo de formato:
  // { sector: 'Distribuidora, Venado Tuerto', problem: 'Pedidos por WhatsApp cargados a mano en Excel.',
  //   solution: 'Asistente que lee el pedido y lo carga en la planilla para revisión.', result: '6 h menos por semana.' },
];

/** Testimonios con permiso del cliente. La sección aparece en cuanto haya al menos uno. */
export const testimonials: { quote: string; name: string; role: string }[] = [
  // PENDIENTE
];

/** Productos por sector (modelo de asociación). */
export const products: { slug: string; sector: string; title: string; summary: string; features: string[]; status: string }[] = [
  {
    slug: 'consignatarias',
    sector: 'Consignatarias de hacienda',
    title: 'App para consignatarias y sus productores',
    summary: 'Digitaliza la relación entre la consignataria y sus clientes: menos llamadas, menos papel y la información siempre a mano.',
    features: [
      // PENDIENTE: reemplazar por las funciones reales de la app.
      'Seguimiento de operaciones y lotes',
      'Información al productor desde el celular',
      'Avisos automáticos por WhatsApp',
    ],
    status: 'MVP en validación',
  },
];
