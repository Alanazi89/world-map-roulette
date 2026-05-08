import '@/styles/globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'World Map Roulette', description: 'Premium cinematic country roulette game' };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='en'><body className='p-4 md:p-8'>{children}</body></html>}
