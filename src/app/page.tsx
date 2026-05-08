import { getCountries } from '@/lib/api/countries';
import { GameShell } from '@/components/game/GameShell';
export default async function Page(){const countries=await getCountries(); return <GameShell countries={countries}/>;}
