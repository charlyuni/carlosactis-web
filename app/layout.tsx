import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://carlosactis.com'),
  title: 'Carlos Actis | IA aplicada a negocios',
  description: 'Consultoría, automatización e ingeniería de IA para empresas de España y Argentina.',
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
