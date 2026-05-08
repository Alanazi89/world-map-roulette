import { fallbackCountries } from '@/lib/data/countries';
export async function getCountries(){
  try{ const r=await fetch('https://restcountries.com/v3.1/all?fields=name,cca2,capital,population,currencies,languages,timezones,continents,latlng,flags',{next:{revalidate:86400}}); if(!r.ok) throw new Error(); const d=await r.json();
  return d.slice(0,220).map((c:any)=>({name:c.name.common,code:c.cca2,capital:c.capital?.[0]??'—',population:c.population??0,currency:Object.keys(c.currencies??{})[0]??'—',language:Object.values(c.languages??{})[0]??'—',timezone:c.timezones?.[0]??'—',continent:c.continents?.[0]??'—',flag:c.flags?.emoji??'🏳️',landmark:'https://images.unsplash.com/photo-1469474968028-56623f02e42e',fact:'A fascinating destination for explorers.',lat:c.latlng?.[0]??0,lon:c.latlng?.[1]??0}));
  }catch{return fallbackCountries;}
}
