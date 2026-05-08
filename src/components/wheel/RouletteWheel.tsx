'use client';
import { motion } from 'framer-motion';
import type { Country } from '@/lib/data/countries';
import { useState } from 'react';
export function RouletteWheel({countries,onPick,label}:{countries:Country[];onPick:(c:Country)=>void;label:string}){
 const [rot,setRot]=useState(0); const spin=()=>{const idx=Math.floor(Math.random()*countries.length);const next=rot+1800+Math.random()*720;setRot(next);setTimeout(()=>onPick(countries[idx]),2200)};
 return <div className='relative w-[min(80vw,520px)] aspect-square'>
 <motion.div animate={{rotate:rot}} transition={{duration:2.2,ease:[.1,.7,.1,1]}} className='w-full h-full rounded-full border-4 border-cyan-300/40 glass shadow-glow' />
 <button onClick={spin} className='absolute inset-0 m-auto w-32 h-32 rounded-full bg-cyan-300/20 border border-cyan-100/50 text-white font-bold'>{label}</button></div>}
