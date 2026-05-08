'use client';
import { useGameStore } from '@/lib/state/game-store';
import { useI18n } from '@/hooks/useI18n';
export function TopBar(){const {mode,setMode,muted,toggleMute}=useGameStore();const {lang,t,setLang}=useI18n();
return <header className='glass rounded-2xl px-4 py-3 flex flex-wrap gap-3 items-center justify-between'>
  <h1 className='font-bold text-xl'>{t.app}</h1>
  <div className='flex items-center gap-2 text-sm'>
    <select className='glass rounded-lg px-2 py-1' value={lang} onChange={e=>setLang(e.target.value as 'en'|'ar')} aria-label={t.language}><option value='en'>English</option><option value='ar'>العربية</option></select>
    <button onClick={()=>setMode(mode==='normal'?'mystery':'normal')} className='glass px-3 py-1 rounded-lg'>{mode==='normal'?t.normal:t.mystery}</button>
    <button onClick={toggleMute} className='glass px-3 py-1 rounded-lg'>{t.sound}:{muted?'Off':'On'}</button>
  </div>
</header>}
