'use client';
import type { Country } from '@/lib/data/countries';
import { useGameStore } from '@/lib/state/game-store';
import { useI18n } from '@/hooks/useI18n';
import { TopBar } from '@/components/layout/TopBar';
import { RouletteWheel } from '@/components/wheel/RouletteWheel';
import { WorldMapView } from '@/components/map/WorldMapView';
import { CountryCard } from '@/components/info/CountryCard';
import { StatsPanel } from './StatsPanel';
import { motion } from 'framer-motion';

export function GameShell({countries}:{countries:Country[]}){const {setSelected,selected}=useGameStore();const {t}=useI18n();
return <main className='max-w-7xl mx-auto space-y-4'>
<TopBar />
<section className='grid lg:grid-cols-[1.2fr_.8fr] gap-4 items-start'>
  <motion.div initial={{opacity:0}} animate={{opacity:1}} className='space-y-4'>
    <div className='glass rounded-3xl p-6 flex justify-center'><RouletteWheel countries={countries} onPick={setSelected} label={t.spin} /></div>
    <StatsPanel />
  </motion.div>
  <CountryCard />
</section>
<WorldMapView selected={selected} />
</main>}
