import { redirect } from 'next/navigation';
import { getAdminSession } from '../auth';
import { LoginForm } from './login-form';

export const metadata={title:'Acceso privado | Carlos Actis',robots:{index:false,follow:false}};
export default async function AdminLogin(){
  if(await getAdminSession()) redirect('/admin');
  return <><header><a className="logo" href="/">carlos<span>.</span>actis</a></header><main><section><div className="eyebrow">ADMINISTRACIÓN PRIVADA</div><h1>Acceso al panel</h1><p>Solo para el propietario autorizado.</p><LoginForm/></section></main></>;
}
