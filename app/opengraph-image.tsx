import { ImageResponse } from 'next/og';

export const alt = 'Carlos Actis · Automatización con IA para empresas del interior de Argentina';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0c100e', color: '#f2f5ef', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', fontSize: 34, fontWeight: 800 }}>carlos<span style={{ color: '#d4fa78' }}>.</span>actis</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1, letterSpacing: -4 }}>Menos tareas.</div>
        <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.1, letterSpacing: -4, color: '#d4fa78' }}>Más negocio.</div>
      </div>
      <div style={{ display: 'flex', fontSize: 30, color: '#a8b4aa' }}>Automatización con IA para empresas del interior de Argentina</div>
    </div>,
    size,
  );
}
