"use client";

import { useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Bell, ChevronDown, CircleHelp, Compass, Gauge, LayoutDashboard, Menu, Search, Settings2, ShieldCheck, Sparkles, Wallet, Zap, BarChart3, Radar, Users, Rocket, BriefcaseBusiness, X } from "lucide-react";

const nav = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Discover", icon: Compass },
  { label: "Trade", icon: BarChart3 },
  { label: "Intelligence", icon: Radar },
  { label: "Social", icon: Users },
  { label: "Launchpad", icon: Rocket },
];
const assets = [
  { ticker: "BONK", name: "Bonk", price: "$0.00002481", change: "+12.84%", positive: true, volume: "$42.8M", cap: "$1.62B", bars: [20,28,24,34,30,42,36,48,44,60,54,72,66,82,76,94] },
  { ticker: "WIF", name: "dogwifhat", price: "$2.184", change: "+8.21%", positive: true, volume: "$31.2M", cap: "$2.18B", bars: [25,20,32,29,40,36,48,44,58,52,62,60,76,70,88,94] },
  { ticker: "POPCAT", name: "Popcat", price: "$0.6842", change: "-3.46%", positive: false, volume: "$18.6M", cap: "$670M", bars: [86,78,82,68,74,62,70,56,60,48,54,42,48,34,38,24] },
  { ticker: "MEW", name: "cat in a dogs world", price: "$0.00891", change: "+5.73%", positive: true, volume: "$9.4M", cap: "$792M", bars: [22,30,27,39,35,44,40,53,48,61,57,69,64,79,74,90] },
];
const activities = [
  { type: "Large buy", token: "BONK", wallet: "7xKp…9mQ2", amount: "$18,420", time: "12 sec ago", buy: true },
  { type: "New pair", token: "SPLASH", wallet: "Raydium", amount: "$124K liq.", time: "48 sec ago", buy: false },
  { type: "Large sell", token: "WIF", wallet: "3aFd…2nL8", amount: "$9,850", time: "2 min ago", buy: false },
];

function Sparkline({ bars, down = false }: { bars: number[]; down?: boolean }) {
  const points = bars.map((v, i) => `${(i / (bars.length - 1)) * 100},${100 - v}`).join(" ");
  return <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-10 w-24 overflow-visible"><polyline points={points} fill="none" stroke={down ? "#f47786" : "#85eaf4"} strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [connected, setConnected] = useState(false);
  return <main className="min-h-screen">
    <aside className={`fixed inset-y-0 left-0 z-30 flex w-[238px] flex-col border-r border-[#1b2430] bg-[#07090e] px-4 py-5 transition-transform md:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"} md:flex`}>
      <div className="mb-10 flex items-center justify-between px-2">
        <div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-200/30 bg-cyan-200/10 text-cyan-100"><Zap size={20} fill="currentColor"/></div><div><div className="text-[19px] font-bold tracking-[.2em]">VOLTRA</div><div className="mono text-[9px] tracking-[.22em] text-[#6e8291]">TRADING ECOSYSTEM</div></div></div>
        <button className="text-slate-500 md:hidden" onClick={() => setMenuOpen(false)}><X size={18}/></button>
      </div>
      <div className="mono mb-3 px-3 text-[9px] tracking-[.2em] text-[#536170]">WORKSPACE</div>
      <nav className="space-y-1">{nav.map(({label,icon:Icon})=><button key={label} onClick={()=>{setActive(label);setMenuOpen(false)}} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] transition ${active===label?"border border-cyan-200/15 bg-cyan-200/[.08] text-[#b6f8ff]":"text-[#82909e] hover:bg-white/[.035] hover:text-slate-100"}`}><Icon size={16}/>{label}{label==="Trade"&&<span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-200"/>}</button>)}</nav>
      <div className="mono mb-3 mt-9 px-3 text-[9px] tracking-[.2em] text-[#536170]">PERSONAL</div>
      <button onClick={()=>setActive("Portfolio")} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] ${active==="Portfolio"?"bg-cyan-200/[.08] text-cyan-100":"text-[#82909e] hover:bg-white/[.035]"}`}><BriefcaseBusiness size={16}/>Portfolio</button>
      <button onClick={()=>setActive("Settings")} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] ${active==="Settings"?"bg-cyan-200/[.08] text-cyan-100":"text-[#82909e] hover:bg-white/[.035]"}`}><Settings2 size={16}/>Settings</button>
      <div className="mt-auto rounded-xl border border-[#1d2a36] bg-[#0b1119] p-3.5"><div className="mb-2 flex items-center gap-2 text-[11px] font-medium text-slate-300"><ShieldCheck size={14} className="text-cyan-200"/> Non-custodial by design</div><p className="text-[10px] leading-relaxed text-[#758493]">Your keys stay in your wallet. VOLTRA never takes custody of your assets.</p><div className="mt-3 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/><span className="mono text-[9px] text-[#718394]">SOLANA NETWORK</span></div></div>
      <div className="mt-5 flex items-center justify-between px-2 text-[10px] text-[#566372]"><span>VOLTRA TERMINAL</span><span className="mono">v0.1.0</span></div>
    </aside>

    <div className="min-h-screen md:pl-[238px]">
      <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-[#1b2430] bg-[#07090e]/90 px-5 backdrop-blur-xl md:px-8">
        <div className="flex items-center gap-3"><button className="text-slate-400 md:hidden" onClick={()=>setMenuOpen(true)}><Menu size={20}/></button><div className="hidden items-center gap-2 text-xs text-[#71808e] sm:flex"><span>Workspace</span><span className="text-[#34404c]">/</span><span className="text-slate-200">{active}</span></div><div className="flex items-center gap-2 rounded-md border border-[#1b2935] bg-[#0b1118] px-2.5 py-1.5 text-[10px] text-[#8b9ba8] sm:hidden"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> SOLANA</div></div>
        <div className="flex items-center gap-3"><div className="hidden items-center gap-2 rounded-md border border-[#1b2430] bg-[#0a0d13] px-3 py-2 text-[11px] text-[#788795] lg:flex"><Search size={13}/><span>Search tokens, wallets...</span><kbd className="ml-8 rounded border border-[#27313c] px-1.5 py-0.5 text-[9px]">⌘ K</kbd></div><div className="hidden items-center gap-2 rounded-md border border-[#1b2935] bg-[#0b1118] px-2.5 py-2 text-[10px] text-[#9aabb8] sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400"/> Solana <ChevronDown size={12}/></div><button className="relative rounded-md p-2 text-[#82909e] hover:bg-white/5"><Bell size={17}/><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-cyan-200"/></button><button onClick={()=>setConnected(!connected)} className="flex items-center gap-2 rounded-lg border border-cyan-200/30 bg-cyan-200/[.09] px-3 py-2 text-[11px] font-semibold text-cyan-100 hover:bg-cyan-200/[.15]"><Wallet size={14}/>{connected?"Wallet connected":"Connect wallet"}</button></div>
      </header>

      <div className="mx-auto max-w-[1600px] px-5 py-7 md:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><div className="mono mb-2 text-[10px] tracking-[.2em] text-cyan-200/70">MARKET OVERVIEW <span className="text-[#45515e]">/</span> SOLANA</div><h1 className="text-[26px] font-semibold tracking-tight text-[#edf5f8] md:text-[30px]">Market at a glance<span className="cyan">.</span></h1><p className="mt-1 text-[12px] text-[#778592]">Your edge starts with a clearer view of the market.</p></div><div className="mono flex items-center gap-2 text-[10px] text-[#667582]"><span className="h-1.5 w-1.5 rounded-full bg-amber-300"/> DEMO ENVIRONMENT <span className="text-[#3b4652]">·</span> DATA NOT LIVE</div></div>

        <section className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[{label:"SOLANA PRICE",value:"$184.62",delta:"+2.41%",up:true,sub:"SOL / USD"},{label:"24H MARKET VOLUME",value:"$1.28B",delta:"+18.6%",up:true,sub:"Across tracked tokens"},{label:"ACTIVE TOKENS",value:"24,891",delta:"+6.2%",up:true,sub:"Tracked on Solana"},{label:"NETWORK STATUS",value:"Operational",delta:"99.98% uptime",up:true,sub:"Solana mainnet"}].map((s,i)=><div key={s.label} className="panel relative overflow-hidden p-4"><div className="mb-4 flex items-center justify-between"><span className="mono text-[9px] tracking-[.15em] text-[#71808e]">{s.label}</span>{i===3?<Activity size={15} className="text-emerald-300"/>:<Gauge size={15} className="text-[#607989]"/>}</div><div className="flex items-end justify-between gap-2"><div className="text-[25px] font-semibold tracking-tight">{s.value}</div><span className="mono mb-1 text-[10px] text-emerald-300">{s.delta}</span></div><div className="mt-2 text-[10px] text-[#63717e]">{s.sub}</div></div>)}
        </section>

        <section className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,.85fr)]">
          <div className="panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#1b2430] px-5 py-4"><div><h2 className="text-[14px] font-semibold">Trending tokens</h2><p className="mt-1 text-[10px] text-[#71808e]">Assets gaining market attention</p></div><button onClick={()=>setActive("Discover")} className="text-[11px] text-cyan-200 hover:text-white">Explore market ↗</button></div>
            <div className="grid grid-cols-[1.2fr_1fr_.8fr] gap-2 px-5 py-3 sm:grid-cols-[1.3fr_1fr_.8fr_.8fr_.7fr]"><span className="mono text-[9px] tracking-wider text-[#596775]">ASSET</span><span className="mono text-right text-[9px] tracking-wider text-[#596775]">PRICE</span><span className="mono text-right text-[9px] tracking-wider text-[#596775]">24H CHANGE</span><span className="mono hidden text-right text-[9px] tracking-wider text-[#596775] sm:block">VOLUME</span><span className="mono hidden text-right text-[9px] tracking-wider text-[#596775] sm:block">7D TREND</span></div>
            {assets.map((a,i)=><div key={a.ticker} className="grid grid-cols-[1.2fr_1fr_.8fr] items-center gap-2 border-t border-[#17202a] px-5 py-3.5 transition hover:bg-white/[.018] sm:grid-cols-[1.3fr_1fr_.8fr_.8fr_.7fr]"><div className="flex min-w-0 items-center gap-2.5"><div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${i===0?"bg-orange-300/15 text-orange-200":i===1?"bg-violet-300/15 text-violet-200":i===2?"bg-pink-300/15 text-pink-200":"bg-cyan-200/10 text-cyan-100"}`}>{a.ticker.slice(0,2)}</div><div className="min-w-0"><div className="text-[12px] font-semibold">{a.ticker}</div><div className="truncate text-[10px] text-[#6e7b88]">{a.name}</div></div></div><div className="mono text-right text-[11px]">{a.price}</div><div className={`mono text-right text-[10px] ${a.positive?"text-emerald-300":"text-rose-300"}`}>{a.change}</div><div className="mono hidden text-right text-[10px] text-[#a1adb7] sm:block">{a.volume}</div><div className="hidden justify-end sm:flex"><Sparkline bars={a.bars} down={!a.positive}/></div></div>)}
            <div className="border-t border-[#1b2430] px-5 py-3 text-center text-[9px] text-[#566574]">Illustrative interface · Token metrics are placeholder values</div>
          </div>

          <div className="panel">
            <div className="flex items-center justify-between border-b border-[#1b2430] px-5 py-4"><div><h2 className="text-[14px] font-semibold">Market activity</h2><p className="mt-1 text-[10px] text-[#71808e]">Notable on-chain events</p></div><span className="flex items-center gap-1.5 rounded-full border border-emerald-300/15 bg-emerald-300/[.06] px-2 py-1 mono text-[9px] text-emerald-200"><span className="h-1 w-1 rounded-full bg-emerald-300"/> MONITOR</span></div>
            <div className="divide-y divide-[#17202a]">{activities.map((a,i)=><div key={i} className="flex items-center gap-3 px-5 py-4"><div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${a.buy?"bg-emerald-300/10 text-emerald-300":"bg-cyan-200/10 text-cyan-100"}`}>{a.buy?<ArrowUpRight size={16}/>:<ArrowDownRight size={16}/>}</div><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><span className="text-[11px] font-semibold">{a.type}</span><span className="mono text-[10px] text-cyan-100">{a.token}</span></div><div className="mt-1 truncate text-[10px] text-[#657482]">{a.wallet} <span className="px-1">·</span>{a.time}</div></div><div className="mono whitespace-nowrap text-[10px] text-slate-200">{a.amount}</div></div>)}</div>
            <div className="px-5 py-3 text-center text-[9px] text-[#566574]">Sample activity · Live monitoring not connected</div>
          </div>
        </section>

        <section className="mt-5 grid gap-5 lg:grid-cols-2">
          <div className="panel p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="text-[14px] font-semibold">Your portfolio</h2><p className="mt-1 text-[10px] text-[#71808e]">Connect a wallet to see your positions</p></div><BriefcaseBusiness size={17} className="text-[#657989]"/></div><div className="grid-bg flex min-h-[125px] flex-col items-center justify-center rounded-lg border border-dashed border-[#263441] text-center"><div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-cyan-200/[.08] text-cyan-100"><Wallet size={17}/></div><div className="text-[12px] font-medium">Your assets, one view</div><div className="mt-1 text-[10px] text-[#71808e]">Connect your wallet to get started.</div><button onClick={()=>setConnected(true)} className="mt-3 rounded-md border border-cyan-200/25 px-3 py-1.5 text-[10px] text-cyan-100 hover:bg-cyan-200/10">Connect wallet</button></div></div>
          <div className="panel relative overflow-hidden p-5"><div className="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-cyan-300/[.06] blur-3xl"/><div className="relative"><div className="mb-4 flex items-center gap-2"><Sparkles size={16} className="text-cyan-200"/><span className="mono text-[9px] tracking-[.16em] text-cyan-100">THE VOLTRA EDGE</span></div><h2 className="max-w-sm text-[20px] font-semibold leading-tight">The whole market.<br/><span className="text-cyan-100">One clear signal.</span></h2><p className="mt-3 max-w-md text-[11px] leading-relaxed text-[#81909d]">Discover emerging tokens, understand on-chain activity and trade from one connected terminal. Built for the next wave on Solana.</p><button onClick={()=>setActive("Discover")} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-cyan-100 px-4 py-2.5 text-[11px] font-bold text-[#061016] hover:bg-white">Explore VOLTRA <ArrowUpRight size={14}/></button></div></div>
        </section>
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#1b2430] py-4 text-[9px] text-[#52606d]"><span>© 2026 VOLTRA. Built for the Solana ecosystem.</span><span className="flex items-center gap-3"><span className="flex items-center gap-1"><CircleHelp size={11}/> Help center</span><span>Risk notice</span><span>Privacy</span></span></footer>
      </div>
    </div>
  </main>;
}