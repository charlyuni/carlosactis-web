'use client';
import { useState, type FormEvent } from 'react';
export default function AiLabForm(){
  const [description,setDescription]=useState('');
  const [analysis,setAnalysis]=useState('');
  const [error,setError]=useState('');
  const [loading,setLoading]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setLoading(true);setError('');setAnalysis('');
    try{
      const response=await fetch('/api/admin/ai-diagnostic',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({description})});
      const result=await response.json() as {analysis?:string;error?:string};
      if(!response.ok) throw new Error(result.error||'No se pudo analizar el proceso.');
      setAnalysis(result.analysis||'');
    }catch(e){setError(e instanceof Error?e.message:'Error inesperado');}
    finally{setLoading(false);}
  }
  return <div className="lab"><form onSubmit={submit}><label>Descripción general del proceso (sin datos confidenciales)<textarea minLength={20} maxLength={1800} required value={description} onChange={e=>setDescription(e.target.value)} placeholder="Ej. recibimos 30 facturas al día, revisamos campos y cargamos los datos en nuestro ERP..."/></label><button className="cta" disabled={loading}>{loading?'Analizando…':'Analizar con IA ↗'}</button><small>Solo para administración. Las consultas se envían al proveedor del modelo cuando haya una clave de API configurada. Puede generar costes por uso. No se guardan deliberadamente en nuestra base de datos.</small></form><div className="metric" aria-live="polite"><div className="eyebrow">RESULTADO DEL MODELO</div>{error?<p role="alert">{error}</p>:analysis?<p style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{analysis}</p>:<p>El análisis aparecerá aquí cuando se active la integración de IA.</p>}</div></div>;
}
