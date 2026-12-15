import type { Metadata } from 'next';
import './globals.css';
const title = 'Automatización con IA para empresas del interior de Argentina | Carlos Actis';
const description = 'Ayudo a pymes del interior de Argentina a ahorrar horas de trabajo manual con inteligencia artificial: pedidos por WhatsApp, facturas, planillas y seguimiento de clientes. Primera charla gratis.';
export const metadata: Metadata = {
  metadataBase: new URL('https://www.carlosactis.com'),
  title, description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', siteName: 'Carlos Actis', locale: 'es_AR', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
};
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': 'https://www.carlosactis.com/#carlos', name: 'Carlos Actis', jobTitle: 'Consultor en automatización e inteligencia artificial', url: 'https://www.carlosactis.com', image: 'https://www.carlosactis.com/images/carlos-actis.webp', sameAs: ['https://www.linkedin.com/in/carlosactis/', 'https://www.instagram.com/copiloto.automatico/'] },
    { '@type': 'ProfessionalService', name: 'Carlos Actis · Automatización con IA', url: 'https://www.carlosactis.com', description, founder: { '@id': 'https://www.carlosactis.com/#carlos' }, areaServed: { '@type': 'Country', name: 'Argentina' }, availableLanguage: 'es', serviceType: ['Automatización de procesos', 'Agentes de IA', 'Integraciones', 'Desarrollo de software'] },
  ],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-AR"><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {children}
  </body></html>;
}
