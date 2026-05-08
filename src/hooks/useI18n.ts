'use client';
import { translations } from '@/lib/i18n/translations';
import { useGameStore } from '@/lib/state/game-store';
import { useEffect } from 'react';
export function useI18n(){
  const {lang,setLang}=useGameStore();
  useEffect(()=>{const saved=localStorage.getItem('wmr_lang'); if(saved==='ar'||saved==='en') setLang(saved); else setLang(navigator.language.startsWith('ar')?'ar':'en');},[setLang]);
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';localStorage.setItem('wmr_lang',lang);},[lang]);
  const t=translations[lang];
  return {lang,t,setLang};
}
