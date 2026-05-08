'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/state/game-store';
import { useI18n } from '@/hooks/useI18n';
export function CountryCard(){const {selected,mode}=useGameStore();const {t}=useI18n(); if(!selected) return null; const mystery=mode==='mystery';
 return <motion.aside initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} className='glass rounded-2xl p-4 space-y-2'>
  <div className='flex items-center justify-between'><span className='text-4xl'>{selected.flag}</span><h2 className='text-2xl font-semibold'>{mystery?'???':selected.name}</h2></div>
  <p>{t.capital}: {mystery?'???':selected.capital}</p><p>{t.population}: {selected.population.toLocaleString()}</p><p>{t.currency}: {selected.currency}</p><p>{t.officialLanguage}: {selected.language}</p><p>{t.timezone}: {selected.timezone}</p>
  <div className='relative h-36 rounded-xl overflow-hidden'><Image src={selected.landmark} alt={selected.name} fill className='object-cover'/></div>
  <p className='text-cyan-100'>{selected.fact}</p>
  <button className='glass px-4 py-2 rounded-lg'>{t.learnMore}</button>
 </motion.aside>}
