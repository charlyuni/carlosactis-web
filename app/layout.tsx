import type { Metadata } from 'next';
import './globals.css';
const title = 'Consultoría de IA y automatización para empresas | Carlos Actis';
const description = 'Consultoría de inteligencia artificial, agentes de IA, automatización de procesos e integración de software para empresas en España.';
export const metadata: Metadata = {
  metadataBase: new URL('https://www.carlosactis.com'),
  title, description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Carlos Actis', locale: 'es_ES', type: 'website' },
  twitter: { card: 'summary', title, description },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-ES"><body>{children}</body></html>;
}
