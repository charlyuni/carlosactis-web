// Canales de contacto públicos. Se configuran en Vercel sin tocar código:
// NEXT_PUBLIC_BOOKING_URL   → enlace de reserva (Cal.com, Calendly...)
// NEXT_PUBLIC_WHATSAPP_NUMBER → número en formato internacional, solo dígitos (ej. 34600111222)
const booking = (process.env.NEXT_PUBLIC_BOOKING_URL || 'https://calendly.com/to-carlos-actis/30min').trim();
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '34662560804').replace(/\D/g, '');

export const bookingUrl = /^https:\/\//.test(booking) ? booking : '';
export const whatsappUrl = whatsappNumber.length >= 8
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola Carlos, me gustaría hablar sobre automatizar procesos en mi empresa.')}`
  : '';

/** Destino del CTA principal: la agenda si existe; si no, la sección de contacto. */
export const primaryContactHref = bookingUrl || '/#contacto';
export const primaryContactExternal = Boolean(bookingUrl);
