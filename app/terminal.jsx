'use client';

import { useEffect, useMemo, useState } from 'react';
import { Avatar, Icon, Logo, Sparkline } from './graphics';

const tokens = [
  ['Orbit','ORBIT','19h','1.63M','-1.61%','47.5K','29.6K',829,512,317],
  ['Moon Mochi','MOCHI','53s','14.2K','+57.2%','3.4K','37.8K',1419,679,740],
  ['Pixel Kitty','KITTY','1d','991K','-4.61%','35.2K','4.87K',114,55,59],
  ['Damien','DMN','32m','28.6K','-32.4%','4.61K','19.6K',841,470,371],
  ['Cosmic Cat','COSMO','4m','11.7K','+54.5%','2.93K','56K',3180,1680,1500],
  ['Frontier Inu','FI','41m','25.5K','-28.4%','5.14K','16.6K',580,338,242],
  ['Mirin','MIRIN','11h','74.4K','+23.2%','8.86K','4.41K',95,50,45],
  ['Golden Frog','GFRG','18m','48.9K','+21.5%','9.2K','19.3K',632,380,252],
  ['Astro Ape','ASTRO','23m','43.2K','+9.7%','7.1K','16.2K',419,250,169],
  ['Tiny Volcano','LAVA','31m','39.1K','-6.2%','6.4K','11.5K',310,150,160],
  ['Neon Shiba','NEON','1h','182K','+46.3%','22K','76.4K',920,560,360],
  ['Byte Penguin','BYTE','2h','136K','+15.8%','18K','52.1K',702,400,302]
].map(([name,symbol,age,cap,change,liquidity,volume,txns,buys,sells], id) => ({
  id,name,symbol,age,cap,change,liquidity,volume,txns,buys,sells,
  chain: ['Solana','Solana','Solana','BNB','Base','Solana','Ethereum'][id % 7],
  art:id%8
}));
const nav = ['Discover','Pulse','Trackers','Perpetuals','Predictions','Portfolio','Rewards'];
const tabs = ['Top','Trending','Radar','Callouts','Streamers'];
const chains = ['All','Solana','Robinhood','BNB','Base','Ethereum','Hype','Arc','Ink'];
const symbols = ['◎','≋','◈','◇','●','◆','∿','◉','✳'];
const periods = ['1m','5m','30m','1h','24h'];

export default function Terminal() {
  const [section,setSection] = useState('Discover');
  const [tab,setTab] = useState('Top');
  const [period,setPeriod] = useState('5m');
  const [chain,setChain] = useState('All');
  const [saved,setSaved] = useState([]);
  const [dialog,setDialog] = useState('');
  const [selected,setSelected] = useState(null);
  const [query,setQuery] = useState('');
  const [positive,setPositive] = useState(false);
  const [sort,setSort] = useState('Default');
  const [notice,setNotice] = useState('');
  const [preset,setPreset] = useState('P1');
  const [quick,setQuick] = useState('0');
  const [favorites,setFavorites] = useState(false);

  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem('voltra-watchlist') || '[]')); } catch {}
    function handle(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setDialog('search'); }
      if (e.key === 'Escape') { setDialog(''); setSelected(null); }
    }
    window.addEventListener('keydown',handle);
    return () => window.removeEventListener('keydown',handle);
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(''),2800);
    return () => clearTimeout(timer);
  }, [notice]);

  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved,id];
    setSaved(next);
    localStorage.setItem('voltra-watchlist',JSON.stringify(next));
    setNotice(next.includes(id) ? 'Added to watchlist' : 'Removed from watchlist');
  }
  function navigate(name) {
    setSection(name); setFavorites(false); setDialog(''); setSelected(null);
  }
  const rows = useMemo(() => {
    let list = tokens.filter(t => (chain === 'All' || t.chain === chain) &&
      (!positive || t.change.startsWith('+')) &&
      (!favorites || saved.includes(t.id)) &&
      (tab !== 'Callouts' || saved.includes(t.id)));
    if (sort === 'Market cap') list.sort((a,b) => capValue(b.cap)-capValue(a.cap));
    else if (sort === 'Volume' || tab === 'Trending') list.sort((a,b) => capValue(b.volume)-capValue(a.volume));
    else if (tab === 'Radar') list.sort((a,b) => b.txns-a.txns);
    return list;
  }, [chain,positive,sort,tab,favorites,saved]);
  const results = tokens.filter(t => (t.name+' '+t.symbol).toLowerCase().includes(query.toLowerCase()));
  function openToken(t) { setSelected(t); setDialog('detail'); }
  function close() { setDialog(''); setSelected(null); }

  return <div className="terminal">
    <header className="terminal-header">
      <a className="wordmark" href="/" aria-label="Voltra inicio"><Logo/><span>VOLTRA</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        {nav.map(n => <button key={n} className={section === n && !favorites ? 'current' : ''} onClick={() => navigate(n)}>{n}</button>)}
      </nav>
      <div className="header-actions">
        <button className="round" aria-label="Search" title="Search" onClick={() => {setQuery('');setDialog('search');}}><Icon name="search" size={22}/></button>
        <button className="round" aria-label="Watchlist" title="Watchlist" onClick={() => {setSection('Discover');setFavorites(!favorites);setTab('Top');}}><Icon name="star" size={22}/></button>
        <button className="wallet-button" onClick={() => setDialog('wallet')}><Icon name="wallet" size={19}/><span>0</span><Icon name="chevron" size={15}/></button>
        <button className="profile" onClick={() => setDialog('wallet')} aria-label="Demo account">V</button>
      </div>
    </header>
    <div className="utility-bar">
      {['settings','star','chart','clock','layers'].map((icon,i) => <button key={icon} className="utility" aria-label={['Filters','Watchlist','Sort','Time interval','Networks'][i]} onClick={() => {
        if (i === 1) {setSection('Discover');setFavorites(!favorites);}
        else setDialog(i === 3 ? 'time' : i === 4 ? 'networks' : 'filters');
      }}><Icon name={icon} size={18}/></button>)}
      <span className="utility-label">MARKET TERMINAL</span>
    </div>

    {section === 'Discover' ? <main className="workspace">
      <div className="control-row">
        <div className="view-tabs" role="tablist" aria-label="Discover views">
          {tabs.map(t => <button role="tab" aria-selected={tab === t && !favorites} className={tab === t && !favorites ? 'active' : ''} key={t} onClick={() => {setTab(t);setFavorites(false);}}>{t}{t === 'Trending' && <Icon name="chevron" size={16}/>}</button>)}
        </div>
        <div className="periods" aria-label="Time interval">{periods.map(p => <button key={p} className={period === p ? 'active' : ''} onClick={() => setPeriod(p)}>{p}</button>)}</div>
        <div className="controls">
          <button className={'icon-control '+(positive ? 'highlight' : '')} aria-label="Filters" onClick={() => setDialog('filters')}><Icon name="settings" size={20}/></button>
          <button className="icon-control" aria-label="Time interval" onClick={() => setDialog('time')}><Icon name="clock" size={20}/></button>
          <button className="pill-control" onClick={() => setDialog('wallet')}><Icon name="wallet" size={19}/> <span>1</span><ChainMark chain="Solana"/> 0 <Icon name="chevron" size={15}/></button>
          <div className="quick-control"><button onClick={() => setDialog('quick')}>Quick Buy <b>{quick}</b></button>{['P1','P2','P3'].map(p => <button key={p} className={preset === p ? 'active' : ''} onClick={() => setPreset(p)}>{p}</button>)}</div>
        </div>
      </div>
      <div className="market-layout">
        <aside className="chain-rail" aria-label="Networks">{chains.map((c,i) => <button key={c} className={chain === c ? 'chosen' : ''} title={c} aria-label={c} onClick={() => setChain(c)}>{i === 0 ? 'All' : <ChainMark chain={c}/>}</button>)}</aside>
        <section className="table-panel">
          <div className="table-scroll">
            <div className="market-table">
              <div className="table-header table-grid">
                <button onClick={() => setSort('Default')}>Pair Info</button>
                <button onClick={() => setSort('Market cap')}>Market Cap</button>
                <span>Liquidity</span><button onClick={() => setSort('Volume')}>Volume</button>
                <span>TXNS</span><span>Token Info</span><span className="action-head">Action</span>
              </div>
              {rows.map(t => <div className="table-row table-grid" key={t.id}>
                <div className="pair-cell">
                  <button className="avatar-button" onClick={() => openToken(t)} aria-label={'Open '+t.name}><Avatar index={t.art} size={62}/><span className="rank">{155-t.id*7}</span><span className="avatar-chain"><ChainMark chain={t.chain}/></span></button>
                  <div className="pair-copy">
                    <div className="pair-name"><button onClick={() => openToken(t)}><strong>{t.symbol}</strong> <span>{t.name}</span></button><button className="tiny-icon" title="Add to watchlist" aria-label="Toggle watchlist" onClick={() => toggleSaved(t.id)}><Icon name="star" size={15} className={saved.includes(t.id) ? 'highlight' : ''}/></button><span className="fee">% {(0.8+(t.id%5)*.15).toFixed(1)}%</span></div>
                    <div className="pair-links"><span className="age">{t.age}</span><span className="mini-mark">♧</span><button title="Open token" aria-label="Open token" onClick={() => openToken(t)}><Icon name="external" size={15}/></button><button aria-label="Token details" onClick={() => openToken(t)}><Icon name="search" size={16}/></button></div>
                    <div className="pair-meta"><span><ChainMark chain={t.chain}/> {(265.8/(t.id+1)).toFixed(1)}</span><span>◉ {549-t.id*23}</span></div>
                  </div>
                  <div className="row-chart"><Sparkline seed={t.id+1} positive={t.change.startsWith('+')}/></div>
                </div>
                <div className="metric"><strong>${t.cap}</strong><small className={t.change.startsWith('+') ? 'up' : 'down'}>{t.change}</small></div>
                <div className="metric"><strong>${t.liquidity}</strong></div>
                <div className="metric"><strong>${t.volume}</strong></div>
                <div className="metric"><strong>{t.txns >= 1000 ? (t.txns/1000).toFixed(2)+'K' : t.txns}</strong><small><span className="up">{t.buys}</span> / <span className="down">{t.sells}</span></small></div>
                <div className="info-cell">
                  <div><Badge tone="red" text={'♙ '+(17.16+t.id*1.13).toFixed(2)+'%'}/><Badge text={'♧ '+(t.id%3)+'.0%'}/></div>
                  <div><Badge tone={t.id%2 ? 'green' : 'red'} text={'♧ '+(11.48-t.id*.31).toFixed(2)+'%'}/><Badge text={'◇ '+(8.51-t.id*.21).toFixed(2)+'%'}/></div>
                  <div><Badge tone="neutral" text={'♙ '+(6138-t.id*317)}/><Badge text={'♢ '+(3.16+t.id*.13).toFixed(2)+'%'}/></div>
                </div>
                <div className="action-cell"><button className="buy" onClick={() => {setSelected(t);setDialog('buy');}}>Buy {quick} {t.chain === 'Solana' ? 'SOL' : t.chain === 'BNB' ? 'BNB' : 'ETH'}</button></div>
              </div>)}
              {!rows.length && <div className="no-results">No pairs match these filters. <button onClick={() => {setChain('All');setPositive(false);setFavorites(false);setTab('Top');}}>Reset filters</button></div>}
            </div>
          </div>
        </section>
      </div>
    </main> : <main className="module"><h1>{section}</h1><p>Este módulo estará disponible próximamente.</p><button className="buy" onClick={() => navigate('Discover')}>Back to Discover</button></main>}

    <footer className="status-bar">
      <button className="preset" onClick={() => setDialog('quick')}>{preset}</button>
      <button className="pill-control" onClick={() => setDialog('wallet')}><Icon name="wallet" size={17}/> 1 <ChainMark chain="Solana"/> 0 <Icon name="chevron" size={14}/></button>
      <button className="utility" aria-label="Settings" onClick={() => setDialog('filters')}><Icon name="settings" size={17}/></button>
      <div className="status-prices"><span><ChainMark chain="Solana"/> $57.3</span><span><ChainMark chain="BNB"/> $439</span><span><ChainMark chain="Ethereum"/> $65.2</span></div>
      <span className="status-demo"><i/> Demo data</span>
    </footer>

    {dialog && <div className="overlay" onMouseDown={close}><div className="dialog" role="dialog" aria-modal="true" onMouseDown={e => e.stopPropagation()}>
      <button className="close" aria-label="Close" onClick={close}><Icon name="close"/></button>
      {dialog === 'search' && <><h2>Search pairs</h2><input autoFocus placeholder="Token name or symbol" value={query} onChange={e => setQuery(e.target.value)}/><div className="result-list">{results.map(t => <button key={t.id} onClick={() => openToken(t)}><Avatar index={t.art} size={32}/>{t.symbol} · {t.name}</button>)}{!results.length && <p>No results.</p>}</div></>}
      {dialog === 'filters' && <><h2>Discover filters</h2><label className="field">Sort by<select value={sort} onChange={e => setSort(e.target.value)}>{['Default','Market cap','Volume'].map(x => <option key={x}>{x}</option>)}</select></label><label className="check"><input type="checkbox" checked={positive} onChange={e => setPositive(e.target.checked)}/> Positive change only</label><div className="dialog-actions"><button onClick={() => {setPositive(false);setSort('Default');setChain('All');}}>Reset</button><button className="buy" onClick={close}>Apply</button></div></>}
      {dialog === 'networks' && <><h2>Networks</h2><div className="result-list">{chains.map(c => <button key={c} onClick={() => {setChain(c);close();}}><ChainMark chain={c}/> {c}</button>)}</div></>}
      {dialog === 'time' && <><h2>Time interval</h2><div className="result-list">{periods.map(p => <button key={p} onClick={() => {setPeriod(p);close();}}>{p} {period === p && '✓'}</button>)}</div></>}
      {dialog === 'wallet' && <><h2>Demo wallet</h2><p>Balance 0 SOL</p><p className="muted">No wallet connected. Trading is simulated.</p></>}
      {dialog === 'quick' && <><h2>Quick Buy settings</h2><label className="field">Demo amount<input type="number" min="0" step="any" value={quick} onChange={e => setQuick(e.target.value)}/></label><div className="dialog-actions"><button className="buy" onClick={close}>Save</button></div></>}
      {(dialog === 'detail' || dialog === 'buy') && selected && <><div className="detail-title"><Avatar index={selected.art} size={48}/><div><h2>{selected.symbol}</h2><p>{selected.name} · {selected.chain}</p></div></div><div className="detail-stats"><span>Market cap <strong>${selected.cap}</strong></span><span>Volume <strong>${selected.volume}</strong></span><span>Change <strong className={selected.change.startsWith('+') ? 'up' : 'down'}>{selected.change}</strong></span></div><div className="detail-chart"><Sparkline seed={selected.id+1} positive={selected.change.startsWith('+')}/></div>{dialog === 'buy' ? <><p className="muted">Demo only. No order will be placed.</p><button className="buy" onClick={() => {close();setNotice('Demo order preview closed');}}>Close preview</button></> : <button className="buy" onClick={() => toggleSaved(selected.id)}>{saved.includes(selected.id) ? 'Remove from watchlist' : 'Add to watchlist'}</button>}</>}
    </div></div>}
    {notice && <div className="toast" role="status">{notice}</div>}
  </div>;
}

function capValue(s) { return parseFloat(s) * (s.endsWith('M') ? 1000 : 1); }
function ChainMark({chain}) {
  const i = chains.indexOf(chain);
  return <span className={'chain-mark chain-'+i} aria-hidden="true">{symbols[i] || '◎'}</span>;
}
function Badge({tone='green',text}) { return <span className={'info-badge '+tone}>{text}</span>; }
