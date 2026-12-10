'use client';
import { useActionState } from 'react';
import { signIn } from '../actions';

export function LoginForm(){
  const [state,action,pending]=useActionState(signIn,{error:''});
  return <form action={action} className="metric" style={{maxWidth:460,margin:'32px 0'}}>
    <label>Correo administrador<input type="email" name="email" autoComplete="username" required maxLength={254}/></label>
    <label>Contraseña<input type="password" name="password" autoComplete="current-password" required/></label>
    <button className="cta" disabled={pending}>{pending?'Verificando…':'Acceder al panel'}</button>
    {state.error && <p role="alert">{state.error}</p>}
  </form>;
}
