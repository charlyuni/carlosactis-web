import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap { const base='https://www.carlosactis.com';return ['','/productos',...['automatizacion-ia','consultoria-ia','agentes-ia','desarrollo-software','integraciones','formacion-ia'].map(s=>'/servicios/'+s)].map(path=>({url:base+path+'/'.slice(0,path?0:1)})); }
