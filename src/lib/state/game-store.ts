'use client';
import { create } from 'zustand';
import type { Country } from '@/lib/data/countries';
import type { Lang } from '@/lib/i18n/translations';

type Mode='normal'|'mystery';
type S={lang:Lang; mode:Mode; muted:boolean; selected?:Country; discovered:string[]; spins:number; setLang:(l:Lang)=>void; setMode:(m:Mode)=>void; toggleMute:()=>void; setSelected:(c:Country)=>void};
export const useGameStore=create<S>((set)=>({lang:'en',mode:'normal',muted:false,discovered:[],spins:0,setLang:(lang)=>set({lang}),setMode:(mode)=>set({mode}),toggleMute:()=>set(s=>({muted:!s.muted})),setSelected:(selected)=>set(s=>({selected,spins:s.spins+1,discovered:s.discovered.includes(selected.code)?s.discovered:[...s.discovered,selected.code]}))}));
