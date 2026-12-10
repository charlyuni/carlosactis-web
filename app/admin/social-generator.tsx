'use client';
import { useState, type FormEvent } from 'react';
export default function SocialGenerator(){
  const [channel,setChannel]=useState('linkedin');
  const [topic,setTopic]=useState('');
  const [loading,setLoading]=useState(false);
  const [draft,setDraft]=useState('');
  const [error,setError]=useState('');
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();if(loading)return;
    setLoading(true);setError('');setDraft('');
    try{
      const response=await fetch('/api/admin/content-generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({channel,topic})});
      const result=await response.json() as {draft?:string;error?:string};
      if(!response.ok)throw new Error(result.error||'No se pudo generar el borrador.');
      setDraft(result.draft||'');
    }catch(e){setError(e instanceof Error?e.message:'Error inesperado');}
    finally{setLoading(false);}
  }
  return <div className="lab"><form onSubmit={submit}>
    <h3>Generar borrador con Claude</h3>
    <p>Un texto adaptado a cada red. Los borradores se guardan en Supabase para revisión humana: no se publican automáticamente.</p>
    <label>Red social<select value={channel} onChange={e=>setChannel(e.target.value)}>
      <option value="linkedin">LinkedIn</option><option value="instagram">Instagram</option><option value="facebook">Facebook</option>
    </select></label>
    <label>Idea o temática<textarea required minLength={10} maxLength={500} value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Ej. Cómo una gestoría puede automatizar la recepción de facturas sin perder control humano"/></label>
    <button className="cta" disabled={loading}>{loading?'Generando y guardando…':'Generar borrador ↗'}</button>
    <small>Requiere la clave de Anthropic ya configurada. Cada generación puede tener un coste de API.</small>
  </form><div className="metric" aria-live="polite">
    <div className="eyebrow">RESULTADO · PENDIENTE DE REVISIÓN</div>
    {error?<p role="alert">{error}</p>:draft?<><p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{draft}</p><small>Borrador guardado. Actualiza el panel para verlo en la lista editorial.</small></>:<p>El texto generado aparecerá aquí. Elegí LinkedIn o Instagram y describí el tema.</p>}
  </div></div>;
}
