import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { bg: '#070b14', glass: 'rgba(255,255,255,0.1)', accent: '#6ee7ff' },
    boxShadow: { glow: '0 0 20px rgba(110,231,255,.5)' },
    keyframes: { float:{'0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-8px)'}} },
    animation: { float: 'float 5s ease-in-out infinite' }
  }}
} satisfies Config;
