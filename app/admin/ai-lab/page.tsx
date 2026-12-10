import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '../auth';
import AiLabForm from './ai-lab-form';
export const metadata={title:'AI Lab privado | Carlos Actis',robots:{index:false,follow:false}};
export default async function AiLab(){
  if(!await getAdminSession()) redirect('/admin/login');
  return <><header><Link className="logo" href="/admin">carlos<span>.</span>actis / admin</Link><Link href="/admin">Volver al panel ↗</Link></header><main><section><div className="eyebrow">SOLO ADMINISTRADOR</div><h1>Laboratorio de diagnósticos con IA</h1><p>Versión de pruebas. Antes de ofrecer un agente generativo al público hay que configurar protección contra abusos, privacidad, métricas y límites de coste.</p><AiLabForm/></section></main></>;
}
