'use client';
import { useGameStore } from '@/lib/state/game-store';
import { useI18n } from '@/hooks/useI18n';
export function StatsPanel(){const {discovered,spins}=useGameStore();const {t}=useI18n();
return <section className='glass rounded-2xl p-4 grid grid-cols-3 gap-3 text-center'>
<div><p className='text-xs opacity-70'>{t.discovered}</p><p className='text-xl font-bold'>{discovered.length}</p></div>
<div><p className='text-xs opacity-70'>{t.spins}</p><p className='text-xl font-bold'>{spins}</p></div>
<div><p className='text-xs opacity-70'>{t.daily}</p><p className='text-xl font-bold'>⭐</p></div>
</section>}
