import type { Metadata } from 'next';
import Link from 'next/link';
import { products } from '../content';
import { primaryContactHref, primaryContactExternal, whatsappUrl } from '../contact';
const ext = primaryContactExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const title = 'Productos por sector y asociaciones | Carlos Actis';
const description = 'Apps pensadas para sectores concretos, como consignatarias de hacienda. Vos ponés los clientes, yo pongo la app y compartimos las suscripciones.';
export const metadata: Metadata = { title, description, alternates: { canonical: '/productos' }, openGraph: { title, description, url: '/productos', locale: 'es_AR' } };

export default function Productos() {
  return <><header><Link className="logo" href="/">carlos<span>.</span>actis</Link><a className="cta small" href={primaryContactHref} {...ext}>Agendar llamada ↗</a></header>
  <main>
    <section><div className="eyebrow">PRODUCTOS POR SECTOR</div><h1>Apps para tu sector.<br/><em>Ganamos juntos.</em></h1>
      <p className="lead">Busco socios con llegada a un rubro: cámaras, cooperativas, consignatarias, distribuidoras. Yo desarrollo y mantengo la app. Ustedes la ofrecen a sus clientes. Compartimos un porcentaje de cada suscripción.</p>
      <ol className="partner-steps">
        <li><b>Vos aportás</b> la red de clientes y el conocimiento del rubro.</li>
        <li><b>Yo aporto</b> la app: desarrollo, adaptación y mantenimiento.</li>
        <li><b>Compartimos</b> un porcentaje de cada suscripción.</li>
      </ol>
    </section>
    {products.map(p => <section key={p.slug} id={p.slug}>
      <div className="eyebrow">{p.sector.toUpperCase()} · {p.status.toUpperCase()}</div><h2>{p.title}</h2><p className="lead">{p.summary}</p>
      <ul className="check-list">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
      <div className="actions"><a className="cta" href={primaryContactHref} {...ext}>Quiero ver una demo ↗</a></div>
    </section>)}
    <section><h2>¿Tenés clientes en otro rubro?</h2>
      <p className="lead">Si ves un problema que se repite en todos tus clientes, puede ser el próximo producto. Contame la idea y vemos si tiene sentido armar un MVP juntos.</p>
      <div className="actions">
        {whatsappUrl && <a className="cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Escribime por WhatsApp ↗</a>}
        <a className="secondary" href={primaryContactHref} {...ext}>Agendar una llamada ↗</a>
      </div>
    </section>
  </main>
  <footer><Link href="/">Carlos Actis</Link><Link href="/#servicios">Servicios</Link><Link href="/#contacto">Contacto ↗</Link></footer></>;
}
