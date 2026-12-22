const paths = {
  grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5Z"/></>,
  chart: <><path d="M4 19V5m0 14h16M7 15l4-5 4 3 5-8"/></>,
  brain: <><path d="M12 5a4 4 0 0 0-7 3 4 4 0 0 0-1 6 4 4 0 0 0 4 5 4 4 0 0 0 4-2V5Zm0 0a4 4 0 0 1 7 3 4 4 0 0 1 1 6 4 4 0 0 1-4 5 4 4 0 0 1-4-2"/><path d="m7 9 2 2m-2 4 2-1m8-5-2 2m2 4-2-1"/></>,
  social: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/></>,
  rocket: <><path d="M14 5c3-3 6-3 7-3 0 2 0 5-3 8l-6 6-5-5 7-6ZM7 11l-4 1 2-5 6-1m1 10-1 5 5-3 1-6M7 16l-4 5 5-3"/><circle cx="16" cy="7" r="1.5"/></>,
  wallet: <><rect x="3" y="6" width="18" height="15" rx="3"/><path d="M4 7V5l13-3 2 4m2 6h-5a2 2 0 0 0 0 4h5"/></>,
  star: <path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.7l6.4-.9Z"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  sliders: <><path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></>,
  chevron: <path d="m7 10 5 5 5-5"/>,
  bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7Z"/>,
  layers: <><path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  bell: <><path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5Zm5 3h4"/></>,
  settings: <><path d="m9 3 1 3h4l1-3 3 2-1 3 3 2-2 3 2 3-3 3-3-1-2 3-3-2-3 1-2-3 2-3-2-3 3-2-1-3Z"/><circle cx="12" cy="12" r="3"/></>,
  up: <path d="m6 15 6-6 6 6"/>,
  external: <><path d="M13 4h7v7m0-7-10 10"/><path d="M10 5H5v14h14v-5"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
};

export function Icon({ name, size = 18, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Logo() {
  return <svg width="33" height="33" viewBox="0 0 44 40" fill="none" aria-hidden="true"><path d="M1 4h10l11 21L33 4h10L24 38h-4Z" fill="currentColor"/><path d="M16 4h12l-6 11Z" fill="currentColor" opacity=".55"/></svg>;
}

export function SpaceArt() {
  return <svg className="space-art" viewBox="0 0 700 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="spaceGlow"><stop stopColor="#08799b" stopOpacity=".38"/><stop offset="1" stopColor="#080b0e" stopOpacity="0"/></radialGradient>
      <linearGradient id="rim"><stop stopColor="#00a9ef" stopOpacity="0"/><stop offset=".48" stopColor="#5ce6ff"/><stop offset="1" stopColor="#008bba" stopOpacity=".1"/></linearGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="5"/></filter>
    </defs>
    <ellipse cx="450" cy="110" rx="260" ry="130" fill="url(#spaceGlow)"/>
    {Array.from({length:65},(_,i)=><circle key={i} cx={(i*137+31)%700} cy={(i*53+17)%180} r={i%7===0?1.2:.55} fill="#69c9e9" opacity={.2+(i%5)*.12}/>)}
    <path d="M75 190 Q340 100 490 -35" stroke="#154254" fill="none"/>
    <path d="M245 205 Q340 43 520 -26" stroke="#13b9ff" strokeWidth="8" filter="url(#glow)" fill="none"/>
    <path d="M245 205 Q340 43 520 -26" stroke="url(#rim)" strokeWidth="2" fill="none"/>
    <path d="M325 184 Q500 10 680 100" stroke="#557384" opacity=".6" fill="none"/>
    <g transform="translate(490 48)" fill="#32cefa"><path d="m12 0 61-5-11 10-61 5Z"/><path d="m1 14 61-5 11 9-61 5Z"/><path d="m12 27 61-5-11 10-61 5Z"/></g>
  </svg>;
}

const palettes = [
  ['#ffad5c','#e05c44','#ffe6ad'], ['#8e89ff','#5646b5','#d8d4ff'],
  ['#55d3ac','#13866c','#c8ffda'], ['#ff7296','#a73573','#ffd6e0'],
  ['#55c8ff','#2364b4','#c9edff'], ['#e4b655','#ad6c27','#fff1b2'],
  ['#bc85ff','#723db0','#ebd0ff'], ['#ee7e58','#a43d46','#ffcf9e']
];

export function Avatar({ index = 0, size = 42 }) {
  const [a,b,c] = palettes[index % palettes.length];
  const shape = index % 4;
  return <svg className="token-art" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="12" fill={b}/>
    <path d="M0 35 48 9v39H0Z" fill={a} opacity=".38"/>
    {shape === 0 && <><path d="m10 22 1-13 11 7 8-1 8-6-1 15c2 12-7 17-14 17S8 34 10 22Z" fill={a}/><path d="m13 14 5 5-6 2m21-7-5 5 7 2" fill={b}/><path d="M15 30q9 13 18 0" fill={c}/></>}
    {shape === 1 && <><path d="m8 25 8-13 8 5 8-5 8 13-5 12-11 5-11-5Z" fill={a}/><path d="m13 23 7 1-2 6-5-2m22-5-7 1 2 6 5-2" fill={c}/><path d="m20 34 4 3 4-3" stroke={b} strokeWidth="2" fill="none"/></>}
    {shape === 2 && <><circle cx="24" cy="25" r="15" fill={a}/><path d="M14 13q9-9 20 0l-3 5H17Z" fill={c}/><ellipse cx="24" cy="30" rx="9" ry="6" fill={c}/></>}
    {shape === 3 && <><path d="m8 29 6-16 9 5 7-8 10 18-5 10-12 4-12-6Z" fill={a}/><path d="m12 21 9 2 2 6-10-2m23-7-9 3-2 6 11-3" fill={c}/></>}
    <circle cx="18" cy="25" r="2" fill="#242038"/><circle cx="30" cy="25" r="2" fill="#242038"/><path d="m22 30 2 2 2-2" stroke="#362437" strokeWidth="1.7" fill="none" strokeLinecap="round"/>
  </svg>;
}

export function Sparkline({ seed, positive = true }) {
  const points = Array.from({length: 25}, (_, i) => {
    const noise = Math.sin(i * 2.7 + seed * 1.9) * 5 + Math.cos(i * 1.3 + seed) * 3;
    const trend = positive ? 26 - i * .76 : 8 + i * .65;
    return [i * 4, Math.max(3, Math.min(34, trend + noise))];
  });
  const line = points.map(([x,y],i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ');
  const color = positive ? '#26d5a2' : '#f16a86';
  return <svg className="spark" viewBox="0 0 96 38" preserveAspectRatio="none" aria-hidden="true">
    <path d={`${line} L96,38 L0,38 Z`} fill={color} opacity=".09"/>
    <path d={line} stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
