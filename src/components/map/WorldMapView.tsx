'use client';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import type { Country } from '@/lib/data/countries';
const geo='https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';
export function WorldMapView({selected}:{selected?:Country}){return <div className='glass rounded-2xl p-2 w-full'><ComposableMap projectionConfig={{scale:140}} className='w-full h-[300px] md:h-[420px]'>
<Geographies geography={geo}>{({geographies})=>geographies.map(g=><Geography key={g.rsmKey} geography={g} fill={selected?.code===g.id?'#6ee7ff':'#203047'} stroke='#2f4a6d' />)}</Geographies>
{selected&&<Marker coordinates={[selected.lon,selected.lat]}><circle r={6} fill='#6ee7ff'/></Marker>}
</ComposableMap></div>}
