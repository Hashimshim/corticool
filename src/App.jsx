import { useState, useEffect, useRef, useCallback } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Baloo+2:wght@700;800&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --purple: #6B4FA0; --purple-light: #9B7FD4; --purple-dark: #4A2F7A;
    --teal: #2ABFBF; --teal-light: #5DD9D9; --teal-dark: #1A8F8F;
    --bg: #F5F0FF; --card: rgba(255,255,255,0.85); --text: #2A1F3D;
    --text-light: #7B6A9A; --accent: #FF6B9D; --yellow: #FFD93D; --white: #FFFFFF;
  }
  .app { font-family:'Nunito',sans-serif; background:var(--bg); min-height:100vh; color:var(--text); overflow-x:hidden; }
  .bg-blobs { position:fixed; inset:0; z-index:0; pointer-events:none; }
  .blob { position:absolute; border-radius:50%; filter:blur(70px); opacity:0.3; animation:bfloat 9s ease-in-out infinite; }
  .blob-1 { width:350px; height:350px; background:var(--purple-light); top:-80px; right:-60px; }
  .blob-2 { width:280px; height:280px; background:var(--teal-light); bottom:120px; left:-50px; animation-delay:3s; }
  .blob-3 { width:200px; height:200px; background:#FFB3D1; top:45%; left:35%; animation-delay:6s; }
  @keyframes bfloat { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-28px) scale(1.06)} }
  .content { position:relative; z-index:1; }
  .nav { padding:16px 16px 8px; display:flex; align-items:center; justify-content:space-between; gap:10px; }
  .nav-logo { font-family:'Baloo 2',cursive; font-size:22px; display:flex; align-items:center; gap:4px; flex-shrink:0; }
  .logo-corti { color:var(--purple-dark); } .logo-cool { color:var(--teal); }
  .nav-tabs { display:flex; gap:3px; background:rgba(107,79,160,0.1); padding:3px; border-radius:50px; }
  .nav-tab { padding:6px 10px; border-radius:50px; border:none; background:transparent; cursor:pointer; font-family:'Nunito',sans-serif; font-size:11px; font-weight:700; color:var(--text-light); transition:all 0.25s; white-space:nowrap; }
  .nav-tab.active { background:var(--white); color:var(--purple-dark); box-shadow:0 2px 10px rgba(107,79,160,0.2); }
  .page-pad { padding-bottom:88px; }
  .section-title { font-size:12px; font-weight:800; color:var(--text-light); text-transform:uppercase; letter-spacing:1.2px; margin-bottom:12px; }
  .page-title { font-family:'Baloo 2',cursive; font-size:26px; color:var(--purple-dark); margin-bottom:4px; }
  .page-sub { font-size:13px; color:var(--text-light); font-weight:600; margin-bottom:20px; }

  /* HOME */
  .home { padding:10px 18px 40px; }
  .hero-card { background:linear-gradient(135deg,var(--purple-dark) 0%,var(--purple) 50%,var(--teal) 100%); border-radius:24px; padding:22px 20px; color:white; margin-bottom:18px; position:relative; overflow:hidden; }
  .hero-card::after { content:'🧊'; position:absolute; right:14px; bottom:-8px; font-size:80px; opacity:0.12; }
  .hero-tag { display:inline-block; background:rgba(255,255,255,0.2); border-radius:50px; font-size:11px; font-weight:700; padding:3px 10px; margin-bottom:8px; }
  .hero-title { font-family:'Baloo 2',cursive; font-size:22px; line-height:1.2; margin-bottom:14px; }
  .hero-slogan { font-size:10px; opacity:0.75; margin-bottom:6px; font-weight:600; text-transform:uppercase; letter-spacing:1px; }
  .cortisol-bar-track { background:rgba(255,255,255,0.2); border-radius:50px; height:8px; overflow:hidden; margin-bottom:5px; }
  .cortisol-bar-fill { height:100%; border-radius:50px; background:linear-gradient(90deg,#A8E6CF,#FFD93D,#FF6B9D); }
  .bar-labels { display:flex; justify-content:space-between; font-size:10px; opacity:0.7; }
  .mood-row { display:flex; gap:7px; margin-bottom:20px; overflow-x:auto; padding-bottom:4px; }
  .mood-btn { flex-shrink:0; display:flex; flex-direction:column; align-items:center; gap:3px; background:var(--card); border:2.5px solid transparent; border-radius:14px; padding:10px 12px; cursor:pointer; backdrop-filter:blur(10px); transition:all 0.2s; font-family:'Nunito',sans-serif; box-shadow:0 2px 8px rgba(107,79,160,0.08); }
  .mood-btn:hover { transform:translateY(-3px) rotate(-3deg); }
  .mood-btn.selected { border-color:var(--teal); background:rgba(42,191,191,0.12); }
  .mood-emoji { font-size:24px; } .mood-label { font-size:10px; color:var(--text-light); font-weight:700; }
  .features-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:18px; }
  .feature-card { background:var(--card); backdrop-filter:blur(10px); border-radius:18px; padding:16px; cursor:pointer; transition:all 0.25s; border:2px solid rgba(255,255,255,0.9); box-shadow:0 3px 14px rgba(107,79,160,0.08); position:relative; overflow:hidden; }
  .feature-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; border-radius:18px 18px 0 0; }
  .feature-card:nth-child(1)::before{background:var(--purple)} .feature-card:nth-child(2)::before{background:var(--teal)} .feature-card:nth-child(3)::before{background:var(--accent)} .feature-card:nth-child(4)::before{background:var(--yellow)} .feature-card:nth-child(5)::before{background:#26DE81}
  .feature-card:hover { transform:translateY(-4px); box-shadow:0 12px 28px rgba(107,79,160,0.15); }
  .feature-icon { font-size:26px; margin-bottom:6px; } .feature-name { font-size:13px; font-weight:800; margin-bottom:2px; } .feature-desc { font-size:11px; color:var(--text-light); line-height:1.4; }
  .slogan-card { background:linear-gradient(135deg,var(--teal-dark),var(--teal)); border-radius:20px; padding:18px; color:white; text-align:center; }
  .slogan-main { font-family:'Baloo 2',cursive; font-size:18px; margin-bottom:4px; } .slogan-sub { font-size:12px; opacity:0.85; }

  /* BREATHE */
  .breathe-page { padding:14px 18px 40px; }
  .breathe-wrap { display:flex; justify-content:center; margin-bottom:24px; }
  .breathe-outer { width:200px; height:200px; border-radius:50%; display:flex; align-items:center; justify-content:center; background:rgba(107,79,160,0.08); position:relative; }
  .breathe-ring { position:absolute; inset:0; border-radius:50%; border:3px solid var(--purple-light); opacity:0.5; }
  .breathe-ring.active { animation:ringPulse 8s ease-in-out infinite; }
  @keyframes ringPulse { 0%,100%{transform:scale(1);opacity:0.5} 40%{transform:scale(1.28);opacity:1} 70%{transform:scale(1.28);opacity:0.7} }
  .breathe-inner { width:130px; height:130px; border-radius:50%; background:linear-gradient(135deg,var(--purple),var(--teal)); display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 8px 30px rgba(107,79,160,0.35); cursor:pointer; }
  .breathe-inner.active { animation:innerPulse 8s ease-in-out infinite; }
  @keyframes innerPulse { 0%,100%{transform:scale(1)} 40%{transform:scale(1.14)} 70%{transform:scale(1.14)} }
  .b-label { font-size:12px; color:white; font-weight:800; } .b-count { font-family:'Baloo 2',cursive; font-size:36px; color:white; line-height:1; }
  .tech-list { display:flex; flex-direction:column; gap:9px; }
  .tech-item { background:var(--card); border-radius:14px; padding:14px; display:flex; align-items:center; gap:12px; cursor:pointer; border:2.5px solid transparent; transition:all 0.2s; backdrop-filter:blur(10px); }
  .tech-item.active { border-color:var(--teal); background:rgba(42,191,191,0.08); }
  .tech-emoji { font-size:26px; } .tech-name { font-size:13px; font-weight:800; margin-bottom:2px; } .tech-steps { font-size:11px; color:var(--text-light); }
  .tech-badge { margin-left:auto; background:var(--teal); color:white; font-size:10px; font-weight:800; padding:3px 9px; border-radius:50px; white-space:nowrap; }

  /* TOOLS */
  .tools-page { padding:14px 18px 40px; }
  .pom-card { background:linear-gradient(135deg,var(--purple-dark),var(--purple)); border-radius:24px; padding:22px; color:white; margin-bottom:16px; text-align:center; position:relative; overflow:hidden; }
  .pom-card::after { content:'🍅'; position:absolute; right:14px; top:10px; font-size:48px; opacity:0.15; }
  .pom-tag { display:inline-block; background:rgba(255,255,255,0.18); border-radius:50px; font-size:10px; font-weight:800; padding:3px 12px; margin-bottom:8px; text-transform:uppercase; letter-spacing:1px; }
  .pom-time { font-family:'Baloo 2',cursive; font-size:60px; line-height:1; margin-bottom:14px; }
  .pom-btns { display:flex; gap:8px; justify-content:center; }
  .pbtn { padding:10px 22px; border-radius:50px; border:none; font-family:'Nunito',sans-serif; font-size:13px; font-weight:800; cursor:pointer; transition:all 0.2s; }
  .pbtn.go { background:var(--teal); color:white; } .pbtn.reset { background:rgba(255,255,255,0.18); color:white; } .pbtn:hover { transform:scale(1.06); }
  .pom-dots { margin-top:12px; font-size:12px; opacity:0.7; }
  .pdot { display:inline-block; width:8px; height:8px; border-radius:50%; margin:0 3px; background:rgba(255,255,255,0.25); }
  .pdot.done { background:var(--teal-light); }
  .tools-grid2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .tool2 { background:var(--card); border-radius:16px; padding:16px; cursor:pointer; transition:all 0.25s; backdrop-filter:blur(10px); border:2px solid rgba(255,255,255,0.9); }
  .tool2:hover { transform:translateY(-3px); }
  .tool2-icon { font-size:24px; margin-bottom:6px; } .tool2-name { font-size:13px; font-weight:800; margin-bottom:2px; } .tool2-desc { font-size:11px; color:var(--text-light); line-height:1.4; }

  /* SOUNDS */
  .sounds-page { padding:14px 18px 40px; }
  .now-playing {
    background:linear-gradient(135deg,var(--purple-dark),var(--purple),var(--teal));
    border-radius:24px; padding:22px; color:white; margin-bottom:18px;
    text-align:center; position:relative; overflow:hidden;
  }
  .np-waves { display:flex; align-items:center; justify-content:center; gap:4px; height:40px; margin-bottom:12px; }
  .np-wave { width:4px; border-radius:4px; background:rgba(255,255,255,0.7); }
  .np-wave.playing { animation:wave 1.2s ease-in-out infinite; }
  .np-wave:nth-child(1){animation-delay:0s;height:14px} .np-wave:nth-child(2){animation-delay:0.1s;height:28px} .np-wave:nth-child(3){animation-delay:0.2s;height:20px} .np-wave:nth-child(4){animation-delay:0.3s;height:34px} .np-wave:nth-child(5){animation-delay:0.4s;height:22px} .np-wave:nth-child(6){animation-delay:0.5s;height:16px} .np-wave:nth-child(7){animation-delay:0.15s;height:30px}
  @keyframes wave { 0%,100%{transform:scaleY(0.4)} 50%{transform:scaleY(1.2)} }
  .np-name { font-family:'Baloo 2',cursive; font-size:20px; margin-bottom:4px; }
  .np-idle { font-size:14px; opacity:0.7; }
  .np-vol { display:flex; align-items:center; gap:10px; margin-top:14px; }
  .np-vol-icon { font-size:18px; }
  .vol-slider { flex:1; -webkit-appearance:none; height:6px; border-radius:6px; background:rgba(255,255,255,0.3); outline:none; cursor:pointer; }
  .vol-slider::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%; background:white; cursor:pointer; box-shadow:0 2px 8px rgba(0,0,0,0.2); }

  .timer-card { background:var(--card); backdrop-filter:blur(10px); border-radius:20px; padding:18px; margin-bottom:18px; border:2px solid rgba(255,255,255,0.9); box-shadow:0 3px 14px rgba(107,79,160,0.08); }
  .timer-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:14px; }
  .timer-title { font-size:15px; font-weight:800; color:var(--text); display:flex; align-items:center; gap:6px; }
  .timer-countdown { font-family:'Baloo 2',cursive; font-size:24px; color:var(--purple-dark); }
  .timer-options { display:flex; gap:8px; flex-wrap:wrap; }
  .timer-opt { padding:8px 14px; border-radius:50px; border:2px solid rgba(107,79,160,0.2); background:transparent; cursor:pointer; font-family:'Nunito',sans-serif; font-size:12px; font-weight:800; color:var(--text-light); transition:all 0.2s; }
  .timer-opt.active { background:var(--purple); color:white; border-color:var(--purple); }
  .timer-opt:hover { border-color:var(--purple-light); }
  .timer-custom { display:flex; align-items:center; gap:8px; margin-top:10px; }
  .timer-input { flex:1; padding:8px 14px; border-radius:50px; border:2px solid rgba(107,79,160,0.2); background:transparent; font-family:'Nunito',sans-serif; font-size:13px; font-weight:700; color:var(--text); outline:none; }
  .timer-input:focus { border-color:var(--purple); }
  .timer-set-btn { padding:8px 18px; border-radius:50px; border:none; background:var(--purple); color:white; font-family:'Nunito',sans-serif; font-size:12px; font-weight:800; cursor:pointer; }

  .sounds-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .sound-card { background:var(--card); backdrop-filter:blur(10px); border-radius:18px; padding:16px; cursor:pointer; transition:all 0.25s; border:2.5px solid transparent; box-shadow:0 3px 14px rgba(107,79,160,0.08); text-align:center; position:relative; overflow:hidden; }
  .sound-card.playing { border-color:var(--teal); background:rgba(42,191,191,0.1); }
  .sound-card:hover { transform:translateY(-3px); box-shadow:0 10px 24px rgba(107,79,160,0.14); }
  .sound-emoji { font-size:36px; margin-bottom:8px; display:block; }
  .sound-name { font-size:13px; font-weight:800; margin-bottom:2px; }
  .sound-mood { font-size:10px; color:var(--text-light); }
  .sound-playing-dot { position:absolute; top:10px; right:10px; width:8px; height:8px; border-radius:50%; background:var(--teal); animation:dotPulse 1s ease-in-out infinite; }
  @keyframes dotPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.4)} }

  /* GAMES */
  .games-page { padding:14px 18px 40px; }
  .games-list { display:flex; flex-direction:column; gap:12px; }
  .game-banner { border-radius:22px; padding:18px 20px; cursor:pointer; color:white; transition:all 0.25s; position:relative; overflow:hidden; }
  .game-banner:hover { transform:translateY(-3px); box-shadow:0 14px 32px rgba(0,0,0,0.18); }
  .game-banner-1 { background:linear-gradient(135deg,#4A2F7A,#6B4FA0); }
  .game-banner-2 { background:linear-gradient(135deg,#1A8F8F,#2ABFBF); }
  .game-banner-3 { background:linear-gradient(135deg,#B03060,#FF6B9D); }
  .game-banner-bg { position:absolute; right:10px; bottom:-6px; font-size:72px; opacity:0.15; }
  .game-tag { display:inline-block; background:rgba(255,255,255,0.2); border-radius:50px; font-size:10px; font-weight:800; padding:3px 10px; margin-bottom:6px; text-transform:uppercase; letter-spacing:1px; }
  .game-title { font-family:'Baloo 2',cursive; font-size:20px; margin-bottom:3px; }
  .game-desc { font-size:12px; opacity:0.85; }
  .play-btn { display:inline-block; margin-top:10px; background:rgba(255,255,255,0.25); border-radius:50px; padding:7px 18px; font-size:12px; font-weight:800; }

  /* BUBBLE POP */
  .bubble-area { position:relative; width:100%; height:300px; background:linear-gradient(180deg,rgba(107,79,160,0.05),rgba(42,191,191,0.08)); border-radius:18px; overflow:hidden; margin-bottom:14px; cursor:crosshair; border:2px solid rgba(107,79,160,0.1); }
  .bubble { position:absolute; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; user-select:none; font-size:16px; animation:bubbleFloat linear infinite; }
  @keyframes bubbleFloat { 0%{transform:translateY(0)} 100%{transform:translateY(-320px)} }
  .bubble.popped { animation:pop 0.3s ease-out forwards; }
  @keyframes pop { 0%{transform:scale(1);opacity:1} 50%{transform:scale(1.6);opacity:0.5} 100%{transform:scale(0);opacity:0} }
  .score-bar { display:flex; gap:10px; margin-bottom:12px; }
  .game-stat { flex:1; background:var(--card); border-radius:14px; padding:10px; text-align:center; backdrop-filter:blur(10px); }
  .score-num { font-family:'Baloo 2',cursive; font-size:30px; color:var(--purple-dark); }
  .score-label { font-size:11px; color:var(--text-light); font-weight:700; }

  .sort-grid { display:grid; grid-template-columns:repeat(5,1fr); gap:8px; margin-bottom:14px; }
  .color-tile { width:100%; aspect-ratio:1; border-radius:10px; cursor:pointer; transition:all 0.2s; border:3px solid transparent; box-shadow:0 3px 8px rgba(0,0,0,0.12); }
  .color-tile.selected { border-color:white; transform:scale(1.12); }
  .color-tile:hover { transform:scale(1.08); }
  .sort-slots { display:grid; grid-template-columns:repeat(5,1fr); gap:8px; }
  .sort-slot { width:100%; aspect-ratio:1; border-radius:10px; border:2.5px dashed rgba(107,79,160,0.25); display:flex; align-items:center; justify-content:center; font-size:18px; cursor:pointer; transition:all 0.2s; background:rgba(255,255,255,0.5); }
  .sort-slot.filled { border-style:solid; border-color:transparent; }
  .success-msg { text-align:center; padding:16px; font-family:'Baloo 2',cursive; font-size:20px; color:var(--teal-dark); }

  .memory-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; margin-bottom:14px; }
  .mem-card { aspect-ratio:1; border-radius:12px; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:26px; transition:all 0.3s; border:none; background:linear-gradient(135deg,var(--purple),var(--purple-light)); box-shadow:0 3px 10px rgba(107,79,160,0.2); }
  .mem-card.flipped,.mem-card.matched { background:var(--card); border:2px solid rgba(107,79,160,0.15); }
  .mem-card.matched { background:rgba(42,191,191,0.15); border-color:var(--teal); }
  .mem-card:hover:not(.matched) { transform:scale(1.05); }
  .mem-stats { display:flex; gap:8px; margin-bottom:14px; }
  .mem-stat { flex:1; background:var(--card); border-radius:12px; padding:10px; text-align:center; backdrop-filter:blur(10px); }
  .mem-stat-num { font-family:'Baloo 2',cursive; font-size:26px; color:var(--purple-dark); }
  .mem-stat-label { font-size:10px; color:var(--text-light); font-weight:700; }

  .back-btn { display:flex; align-items:center; gap:6px; border:none; background:rgba(107,79,160,0.1); border-radius:50px; padding:7px 14px; font-family:'Nunito',sans-serif; font-size:12px; font-weight:800; color:var(--purple-dark); cursor:pointer; margin-bottom:14px; }
  .reset-game-btn { width:100%; padding:13px; border-radius:14px; border:none; background:linear-gradient(135deg,var(--purple),var(--teal)); color:white; font-family:'Nunito',sans-serif; font-size:14px; font-weight:800; cursor:pointer; }

  .bottom-nav { position:fixed; bottom:0; left:0; right:0; z-index:100; background:rgba(245,240,255,0.92); backdrop-filter:blur(20px); border-top:1px solid rgba(107,79,160,0.12); display:flex; padding:8px 4px 16px; }
  .bnav-btn { flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; border:none; background:transparent; cursor:pointer; padding:7px 4px; border-radius:14px; transition:all 0.2s; font-family:'Nunito',sans-serif; }
  .bnav-btn.active { background:rgba(107,79,160,0.12); }
  .bnav-icon { font-size:20px; } .bnav-label { font-size:9px; color:var(--text-light); font-weight:700; }
  .bnav-btn.active .bnav-label { color:var(--purple-dark); }
`;

// ── WEB AUDIO SOUND ENGINE ────────────────────────────────────────
function useSound() {
  const ctxRef = useRef(null);
  const nodesRef = useRef({});

  const getCtx = () => {
    if (!ctxRef.current) ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    return ctxRef.current;
  };

  const stopAll = () => {
    Object.values(nodesRef.current).forEach(nodes => nodes.forEach(n => { try { n.stop?.(); n.disconnect?.(); } catch(e){} }));
    nodesRef.current = {};
  };

  const playRain = (vol) => {
    const ctx = getCtx(); const master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination);
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i] = (Math.random()*2-1) * 0.4;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=800;
    src.connect(lp); lp.connect(master); src.start();
    const src2 = ctx.createBufferSource();
    const buf2 = ctx.createBuffer(1, ctx.sampleRate*2, ctx.sampleRate);
    const d2 = buf2.getChannelData(0);
    for(let i=0;i<d2.length;i++) d2[i] = Math.random()<0.003 ? (Math.random()*2-1)*2 : 0;
    src2.buffer=buf2; src2.loop=true;
    const hp = ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=2000;
    const g2 = ctx.createGain(); g2.gain.value=0.6;
    src2.connect(hp); hp.connect(g2); g2.connect(master); src2.start();
    nodesRef.current['rain'] = [src, src2, master];
  };

  const playOcean = (vol) => {
    const ctx = getCtx(); const master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination);
    const makeWave = (freq, amp, delay) => {
      const osc = ctx.createOscillator(); const g = ctx.createGain();
      osc.type='sine'; osc.frequency.value=freq;
      const lfo = ctx.createOscillator(); const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08 + delay*0.02; lfoGain.gain.value = amp;
      lfo.connect(lfoGain); lfoGain.connect(g.gain); g.gain.value=amp;
      osc.connect(g); g.connect(master); osc.start(); lfo.start();
      return [osc,g,lfo,lfoGain];
    };
    const buf = ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
    const d=buf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*0.15;
    const noise=ctx.createBufferSource(); noise.buffer=buf; noise.loop=true;
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=400;
    const ng=ctx.createGain(); ng.gain.value=0.5;
    noise.connect(lp); lp.connect(ng); ng.connect(master); noise.start();
    const w1=makeWave(60,0.3,0); const w2=makeWave(90,0.2,1); const w3=makeWave(45,0.25,2);
    nodesRef.current['ocean']=[...w1,...w2,...w3,noise,master];
  };

  const playForest = (vol) => {
    const ctx = getCtx(); const master = ctx.createGain(); master.gain.value=vol; master.connect(ctx.destination);
    const makeBird = (baseFreq, interval) => {
      const chirp = () => {
        if(!nodesRef.current['forest']) return;
        const o=ctx.createOscillator(); const g=ctx.createGain();
        o.type='sine'; o.frequency.setValueAtTime(baseFreq,ctx.currentTime);
        o.frequency.linearRampToValueAtTime(baseFreq*1.3,ctx.currentTime+0.1);
        o.frequency.linearRampToValueAtTime(baseFreq,ctx.currentTime+0.2);
        g.gain.setValueAtTime(0,ctx.currentTime); g.gain.linearRampToValueAtTime(0.12,ctx.currentTime+0.05);
        g.gain.linearRampToValueAtTime(0,ctx.currentTime+0.25);
        o.connect(g); g.connect(master); o.start(); o.stop(ctx.currentTime+0.3);
        setTimeout(chirp, interval + Math.random()*2000);
      };
      setTimeout(chirp, Math.random()*3000);
    };
    const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const d=buf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*0.05;
    const wind=ctx.createBufferSource(); wind.buffer=buf; wind.loop=true;
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=300;
    wind.connect(lp); lp.connect(master); wind.start();
    makeBird(800,3000); makeBird(1200,4500); makeBird(600,6000);
    nodesRef.current['forest']=[wind,master,{}];
  };

  const playFire = (vol) => {
    const ctx=getCtx(); const master=ctx.createGain(); master.gain.value=vol; master.connect(ctx.destination);
    const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const d=buf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    const src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=500;
    const lfo=ctx.createOscillator(); const lfoG=ctx.createGain();
    lfo.frequency.value=3; lfoG.gain.value=0.2;
    lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start();
    src.connect(lp); lp.connect(master); src.start();
    nodesRef.current['fire']=[src,lfo,master];
  };

  const playWhiteNoise = (vol) => {
    const ctx=getCtx(); const master=ctx.createGain(); master.gain.value=vol*0.6; master.connect(ctx.destination);
    const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const d=buf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    const src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    src.connect(master); src.start();
    nodesRef.current['white']=[src,master];
  };

  const playStream = (vol) => {
    const ctx=getCtx(); const master=ctx.createGain(); master.gain.value=vol; master.connect(ctx.destination);
    const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    const d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*(0.3+0.4*Math.sin(i*0.001));
    const src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    const bp=ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=1200; bp.Q.value=0.5;
    const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2000;
    src.connect(bp); bp.connect(lp); lp.connect(master); src.start();
    nodesRef.current['stream']=[src,master];
  };

  const setVolume = (id, vol) => {
    const nodes = nodesRef.current[id];
    if(nodes) { const master=nodes[nodes.length-1]; if(master?.gain) master.gain.value=vol; }
  };

  return { playRain, playOcean, playForest, playFire, playWhiteNoise, playStream, stopAll, setVolume };
}

// ── GAMES ─────────────────────────────────────────────────────────
function BubbleGame({onBack}) {
  const [bubbles,setBubbles]=useState([]); const [score,setScore]=useState(0); const [popped,setPopped]=useState([]);
  const nextId=useRef(0);
  const colors=["rgba(107,79,160,0.7)","rgba(42,191,191,0.7)","rgba(255,107,157,0.7)","rgba(255,217,61,0.7)","rgba(93,217,217,0.7)"];
  const emojis=["💜","🧊","✨","🌊","💫","🎈","🫧","⭐"];
  useEffect(()=>{ const iv=setInterval(()=>{ const id=nextId.current++; setBubbles(b=>[...b.slice(-14),{id,x:5+Math.random()*82,size:36+Math.random()*34,color:colors[Math.floor(Math.random()*colors.length)],emoji:emojis[Math.floor(Math.random()*emojis.length)],dur:4+Math.random()*4}]); },900); return()=>clearInterval(iv); },[]);
  const pop=(id)=>{ setPopped(p=>[...p,id]); setScore(s=>s+1); setTimeout(()=>{ setBubbles(b=>b.filter(x=>x.id!==id)); setPopped(p=>p.filter(x=>x!==id)); },300); };
  return(<div><button className="back-btn" onClick={onBack}>← Retour</button><div className="page-title">Bubble Pop 🫧</div><div className="page-sub">Éclate les bulles, relâche la pression !</div><div className="score-bar"><div className="game-stat"><div className="score-num">{score}</div><div className="score-label">bulles éclatées</div></div></div><div className="bubble-area">{bubbles.map(b=>(<div key={b.id} className={`bubble ${popped.includes(b.id)?"popped":""}`} style={{left:`${b.x}%`,bottom:0,width:b.size,height:b.size,background:b.color,animationDuration:`${b.dur}s`}} onClick={()=>pop(b.id)}>{b.emoji}</div>))}</div><button className="reset-game-btn" onClick={()=>setScore(0)}>↺ Recommencer</button></div>);
}

const PALETTES=[["#FF6B9D","#FFD93D","#6B4FA0","#2ABFBF","#FF8C42"],["#A8E6CF","#FFD93D","#FF6B9D","#9B7FD4","#5DD9D9"],["#F7B731","#45AAF2","#A55EEA","#26DE81","#FC5C65"]];
function SortGame({onBack}) {
  const [level,setLevel]=useState(0); const target=PALETTES[level];
  const [tiles,setTiles]=useState(()=>[...PALETTES[0]].sort(()=>Math.random()-0.5));
  const [slots,setSlots]=useState(Array(5).fill(null)); const [selected,setSelected]=useState(null); const [win,setWin]=useState(false);
  const reset=()=>{ setTiles([...PALETTES[level]].sort(()=>Math.random()-0.5)); setSlots(Array(5).fill(null)); setSelected(null); setWin(false); };
  useEffect(reset,[level]);
  const pickTile=(c)=>setSelected(selected===c?null:c);
  const placeSlot=(i)=>{ if(!selected||slots[i]) return; const ns=[...slots]; ns[i]=selected; setSlots(ns); setTiles(t=>t.filter(c=>c!==selected)); setSelected(null); if(ns.every((c,j)=>c===target[j])) setWin(true); };
  return(<div><button className="back-btn" onClick={onBack}>← Retour</button><div className="page-title">Tri des couleurs 🎨</div><div className="page-sub">Replace les couleurs dans le bon ordre.</div><div className="section-title">Ordre cible</div><div className="sort-grid" style={{marginBottom:16}}>{target.map((c,i)=><div key={i} className="color-tile" style={{background:c,opacity:0.45,cursor:'default'}}/>)}</div><div className="section-title">Tes tuiles</div><div className="sort-grid">{tiles.map((c,i)=><div key={i} className={`color-tile ${selected===c?"selected":""}`} style={{background:c}} onClick={()=>pickTile(c)}/>)}{Array(5-tiles.length).fill(null).map((_,i)=><div key={"ph"+i} style={{aspectRatio:"1"}}/>)}</div><div style={{marginTop:12}} className="section-title">Tes cases</div><div className="sort-slots">{slots.map((c,i)=><div key={i} className={`sort-slot ${c?"filled":""}`} style={c?{background:c}:{}} onClick={()=>placeSlot(i)}>{!c&&"?"}</div>)}</div>{win&&<div className="success-msg">🎉 Niveau {level+1} réussi !</div>}<div style={{display:"flex",gap:8,marginTop:12}}><button className="reset-game-btn" style={{flex:1}} onClick={reset}>↺ Reset</button>{win&&level<PALETTES.length-1&&<button className="reset-game-btn" style={{flex:1,background:"linear-gradient(135deg,var(--teal-dark),var(--teal))"}} onClick={()=>setLevel(l=>l+1)}>Suivant →</button>}</div></div>);
}

const EMOJIS=["🌸","🧊","💜","🌊","⭐","🎈","🦋","🍃"];
function MemoryGame({onBack}) {
  const makeCards=()=>{ const p=[...EMOJIS,...EMOJIS].map((e,i)=>({id:i,emoji:e,flipped:false,matched:false})); for(let i=p.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]];} return p; };
  const [cards,setCards]=useState(makeCards); const [flipped,setFlipped]=useState([]); const [moves,setMoves]=useState(0); const [matches,setMatches]=useState(0); const [locked,setLocked]=useState(false);
  const flip=(id)=>{ if(locked) return; const card=cards.find(c=>c.id===id); if(!card||card.flipped||card.matched) return; const nf=[...flipped,id]; setCards(cs=>cs.map(c=>c.id===id?{...c,flipped:true}:c)); if(nf.length===2){setMoves(m=>m+1);setLocked(true);const[a,b]=nf.map(i=>cards.find(c=>c.id===i));if(a.emoji===b.emoji){setCards(cs=>cs.map(c=>nf.includes(c.id)?{...c,matched:true,flipped:true}:c));setMatches(m=>m+1);setFlipped([]);setLocked(false);}else{setTimeout(()=>{setCards(cs=>cs.map(c=>nf.includes(c.id)?{...c,flipped:false}:c));setFlipped([]);setLocked(false);},900);}setFlipped([]);}else{setFlipped(nf);} };
  const reset=()=>{ setCards(makeCards());setFlipped([]);setMoves(0);setMatches(0);setLocked(false); };
  return(<div><button className="back-btn" onClick={onBack}>← Retour</button><div className="page-title">Memory Zen 🧠</div><div className="page-sub">Retrouve les paires — concentration totale !</div><div className="mem-stats"><div className="mem-stat"><div className="mem-stat-num">{moves}</div><div className="mem-stat-label">Coups</div></div><div className="mem-stat"><div className="mem-stat-num">{matches}</div><div className="mem-stat-label">Paires</div></div><div className="mem-stat"><div className="mem-stat-num">{EMOJIS.length-matches}</div><div className="mem-stat-label">Restantes</div></div></div>{matches===EMOJIS.length&&<div className="success-msg">🏆 Bravo ! {moves} coups !</div>}<div className="memory-grid">{cards.map(c=>(<button key={c.id} className={`mem-card ${c.flipped||c.matched?"flipped":""} ${c.matched?"matched":""}`} onClick={()=>flip(c.id)}>{(c.flipped||c.matched)?c.emoji:""}</button>))}</div><button className="reset-game-btn" onClick={reset}>↺ Nouvelle partie</button></div>);
}

// ── SOUNDS PAGE ───────────────────────────────────────────────────
const SOUNDS = [
  {id:"rain",emoji:"🌧️",name:"Pluie douce",mood:"Relaxant"},
  {id:"ocean",emoji:"🌊",name:"Vagues océan",mood:"Apaisant"},
  {id:"forest",emoji:"🌿",name:"Forêt & oiseaux",mood:"Zen"},
  {id:"fire",emoji:"🔥",name:"Feu de cheminée",mood:"Cocooning"},
  {id:"white",emoji:"☁️",name:"Bruit blanc",mood:"Focus"},
  {id:"stream",emoji:"💧",name:"Ruisseau",mood:"Méditatif"},
];

const TIMER_OPTS = [{label:"5 min",val:5},{label:"10 min",val:10},{label:"20 min",val:20},{label:"30 min",val:30},{label:"45 min",val:45},{label:"1h",val:60}];

function SoundsPage() {
  const [playing, setPlaying] = useState(null);
  const [volume, setVolume] = useState(0.5);
  const [timerMin, setTimerMin] = useState(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [customMin, setCustomMin] = useState("");
  const sound = useSound();
  const timerRef = useRef(null);

  const playMap = {rain:sound.playRain,ocean:sound.playOcean,forest:sound.playForest,fire:sound.playFire,white:sound.playWhiteNoise,stream:sound.playStream};

  const startTimer = (min) => {
    clearInterval(timerRef.current);
    setTimerMin(min); setTimeLeft(min*60);
    timerRef.current = setInterval(()=>{
      setTimeLeft(t=>{
        if(t<=1){ clearInterval(timerRef.current); stopSound(); setTimerMin(null); return 0; }
        return t-1;
      });
    },1000);
  };

  const stopSound = () => { sound.stopAll(); setPlaying(null); clearInterval(timerRef.current); setTimerMin(null); setTimeLeft(0); };

  const toggleSound = (id) => {
    if(playing===id){ stopSound(); return; }
    sound.stopAll(); setPlaying(id);
    playMap[id](volume);
    if(timerMin) startTimer(timerMin);
  };

  const handleVolume = (v) => { setVolume(v); if(playing) sound.setVolume(playing,v); };

  useEffect(()=>()=>{ sound.stopAll(); clearInterval(timerRef.current); },[]);

  const fmt = s => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

  return (
    <div className="sounds-page">
      <div className="page-title">Sons apaisants 🎵</div>
      <div className="page-sub">Choisis un son, règle le timer, laisse-toi aller.</div>

      <div className="now-playing">
        <div className="np-waves">
          {[1,2,3,4,5,6,7].map(i=><div key={i} className={`np-wave ${playing?"playing":""}`}/>)}
        </div>
        {playing ? <div className="np-name">{SOUNDS.find(s=>s.id===playing)?.emoji} {SOUNDS.find(s=>s.id===playing)?.name}</div> : <div className="np-idle">Aucun son joué</div>}
        {timerMin && <div style={{fontSize:12,opacity:0.8,marginTop:4}}>⏱ Arrêt dans {fmt(timeLeft)}</div>}
        <div className="np-vol">
          <span className="np-vol-icon">🔈</span>
          <input type="range" className="vol-slider" min="0" max="1" step="0.01" value={volume} onChange={e=>handleVolume(parseFloat(e.target.value))}/>
          <span className="np-vol-icon">🔊</span>
        </div>
      </div>

      <div className="timer-card">
        <div className="timer-header">
          <div className="timer-title">⏱ Timer d'arrêt auto</div>
          {timerMin && <div className="timer-countdown">{fmt(timeLeft)}</div>}
        </div>
        <div className="timer-options">
          {TIMER_OPTS.map(o=>(
            <button key={o.val} className={`timer-opt ${timerMin===o.val?"active":""}`} onClick={()=>timerMin===o.val?(()=>{clearInterval(timerRef.current);setTimerMin(null);setTimeLeft(0);})():startTimer(o.val)}>{o.label}</button>
          ))}
        </div>
        <div className="timer-custom">
          <input className="timer-input" type="number" placeholder="Autre durée (min)" value={customMin} onChange={e=>setCustomMin(e.target.value)} min="1" max="180"/>
          <button className="timer-set-btn" onClick={()=>{ if(customMin>0){startTimer(parseInt(customMin));setCustomMin("");} }}>OK</button>
        </div>
      </div>

      <div className="section-title">Choisir un son</div>
      <div className="sounds-grid">
        {SOUNDS.map(s=>(
          <div key={s.id} className={`sound-card ${playing===s.id?"playing":""}`} onClick={()=>toggleSound(s.id)}>
            {playing===s.id && <div className="sound-playing-dot"/>}
            <span className="sound-emoji">{s.emoji}</span>
            <div className="sound-name">{s.name}</div>
            <div className="sound-mood">{s.mood}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────
const moods=[{emoji:"😌",label:"Calme"},{emoji:"😤",label:"Stressé"},{emoji:"😴",label:"Fatigué"},{emoji:"🤩",label:"Motivé"},{emoji:"😰",label:"Anxieux"}];
const features=[{icon:"🫁",name:"Respiration",desc:"Réduis ton cortisol en 5 min",page:"breathe"},{icon:"🍅",name:"Pomodoro",desc:"Focus total, zéro culpabilité",page:"tools"},{icon:"🎵",name:"Sons zen",desc:"Nature & timer d'arrêt auto",page:"sounds"},{icon:"🎮",name:"Mini-jeux",desc:"Déstresse en jouant",page:"games"}];
const techniques=[{emoji:"4️⃣",name:"4-7-8",steps:"Inspire 4s • Retiens 7s • Expire 8s",id:"478",label:"Anti-panique"},{emoji:"📦",name:"Carrée",steps:"4s x 4 phases égales",id:"box",label:"Focus"},{emoji:"🌊",name:"Cohérence",steps:"5s inspire • 5s expire",id:"coh",label:"Zen+"}];

export default function App() {
  const [tab,setTab]=useState("home"); const [mood,setMood]=useState(null);
  const [breatheOn,setBreatheOn]=useState(false); const [phase,setPhase]=useState("Inspire"); const [cnt,setCnt]=useState(4); const [tech,setTech]=useState("478");
  const [pomRun,setPomRun]=useState(false); const [pomSec,setPomSec]=useState(25*60); const [cycles,setCycles]=useState(0);
  const [activeGame,setActiveGame]=useState(null);
  const bRef=useRef(null); const pRef=useRef(null);

  useEffect(()=>{ if(!breatheOn) return; const phases=tech==="478"?[["Inspire",4],["Retiens",7],["Expire",8]]:tech==="box"?[["Inspire",4],["Retiens",4],["Expire",4],["Retiens",4]]:[["Inspire",5],["Expire",5]]; let pi=0,c=phases[0][1]; setPhase(phases[0][0]); setCnt(c); bRef.current=setInterval(()=>{ c--; if(c<=0){pi=(pi+1)%phases.length;c=phases[pi][1];setPhase(phases[pi][0]);} setCnt(c); },1000); return()=>clearInterval(bRef.current); },[breatheOn,tech]);
  useEffect(()=>{ if(!pomRun) return; pRef.current=setInterval(()=>{ setPomSec(s=>{ if(s<=1){setCycles(c=>c+1);setPomRun(false);return 25*60;} return s-1; }); },1000); return()=>clearInterval(pRef.current); },[pomRun]);

  const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
  const hr=new Date().getHours();
  const greet=hr<12?"Bonjour":hr<18?"Bon après-midi":"Bonsoir";

  return(<>
    <style>{styles}</style>
    <div className="app">
      <div className="bg-blobs"><div className="blob blob-1"/><div className="blob blob-2"/><div className="blob blob-3"/></div>
      <div className="content page-pad">
        <div className="nav">
          <div className="nav-logo"><span className="logo-corti">Corti</span><span className="logo-cool">Cool</span> 🧊</div>
          <div className="nav-tabs">
            {[["home","🏠 Home"],["breathe","🫁 Respirer"],["sounds","🎵 Sons"],["tools","🛠️ Outils"],["games","🎮 Jeux"]].map(([id,label])=>(
              <button key={id} className={`nav-tab ${tab===id?"active":""}`} onClick={()=>{setTab(id);setActiveGame(null);}}>{label}</button>
            ))}
          </div>
        </div>

        {tab==="home"&&(<div className="home">
          <div className="hero-card"><div className="hero-tag">👋 {greet} !</div><div className="hero-title">Stress who? 😎<br/>C'est l'heure de cool down.</div><div className="hero-slogan">Niveau cortisol</div><div className="cortisol-bar-track"><div className="cortisol-bar-fill" style={{width:"62%"}}/></div><div className="bar-labels"><span>😌 Cool</span><span>🔥 Overload</span></div></div>
          <div className="section-title">Ton humeur du moment</div>
          <div className="mood-row">{moods.map(m=>(<button key={m.label} className={`mood-btn ${mood===m.label?"selected":""}`} onClick={()=>setMood(m.label)}><span className="mood-emoji">{m.emoji}</span><span className="mood-label">{m.label}</span></button>))}</div>
          <div className="section-title">Que veux-tu faire ?</div>
          <div className="features-grid">{features.map(f=>(<div key={f.name} className="feature-card" onClick={()=>f.page&&setTab(f.page)}><div className="feature-icon">{f.icon}</div><div className="feature-name">{f.name}</div><div className="feature-desc">{f.desc}</div></div>))}</div>
          <div className="slogan-card"><div className="slogan-main">Lower cortisol. Raise coolness. 🧊</div><div className="slogan-sub">Ton allié contre le stress académique</div></div>
        </div>)}

        {tab==="breathe"&&(<div className="breathe-page">
          <div className="page-title">Respire 🫁</div><div className="page-sub">Quelques souffles = moins de cortisol.</div>
          <div className="breathe-wrap"><div className="breathe-outer"><div className={`breathe-ring ${breatheOn?"active":""}`}/><div className={`breathe-inner ${breatheOn?"active":""}`} onClick={()=>setBreatheOn(a=>!a)}><div className="b-label">{breatheOn?phase:"Appuie ici"}</div>{breatheOn&&<div className="b-count">{cnt}</div>}</div></div></div>
          <div className="section-title">Technique</div>
          <div className="tech-list">{techniques.map(t=>(<div key={t.id} className={`tech-item ${tech===t.id?"active":""}`} onClick={()=>{setTech(t.id);setBreatheOn(false);}}><span className="tech-emoji">{t.emoji}</span><div><div className="tech-name">{t.name}</div><div className="tech-steps">{t.steps}</div></div><div className="tech-badge">{t.label}</div></div>))}</div>
        </div>)}

        {tab==="sounds"&&<SoundsPage/>}

        {tab==="tools"&&(<div className="tools-page">
          <div className="page-title">Outils 🛠️</div><div className="page-sub">Productif ET détendu.</div>
          <div className="pom-card"><div className="pom-tag">🍅 Pomodoro</div><div className="pom-time">{fmt(pomSec)}</div><div className="pom-btns"><button className="pbtn go" onClick={()=>setPomRun(r=>!r)}>{pomRun?"⏸ Pause":"▶ Start"}</button><button className="pbtn reset" onClick={()=>{setPomRun(false);setPomSec(25*60);}}>↺ Reset</button></div><div className="pom-dots">{[0,1,2,3].map(i=><span key={i} className={`pdot ${i<cycles?"done":""}`}/>)}<span style={{marginLeft:8}}>{cycles} cycle{cycles!==1?"s":""} 🎉</span></div></div>
          <div className="section-title">Autres outils</div>
          <div className="tools-grid2">{[{icon:"📓",name:"Journal",desc:"Libère tes pensées"},{icon:"🎯",name:"Objectifs",desc:"Max 3 tâches/jour"},{icon:"😴",name:"Routine soir",desc:"Dors mieux"},{icon:"💧",name:"Hydratation",desc:"Rappels horaires"},{icon:"🧘",name:"Méditation",desc:"5 min de silence"},{icon:"📊",name:"Progrès",desc:"Vois ton évolution"}].map(t=>(<div key={t.name} className="tool2"><div className="tool2-icon">{t.icon}</div><div className="tool2-name">{t.name}</div><div className="tool2-desc">{t.desc}</div></div>))}</div>
        </div>)}

        {tab==="games"&&(<div className="games-page">
          {!activeGame&&<><div className="page-title">Mini-jeux 🎮</div><div className="page-sub">5 min de jeu = stress divisé par 2.</div><div className="games-list"><div className="game-banner game-banner-1" onClick={()=>setActiveGame("bubble")}><div className="game-banner-bg">🫧</div><div className="game-tag">Relaxant</div><div className="game-title">Bubble Pop 🫧</div><div className="game-desc">Éclate les bulles qui montent !</div><div className="play-btn">▶ Jouer</div></div><div className="game-banner game-banner-2" onClick={()=>setActiveGame("sort")}><div className="game-banner-bg">🎨</div><div className="game-tag">Concentration</div><div className="game-title">Tri des couleurs 🎨</div><div className="game-desc">Replace les couleurs dans l'ordre.</div><div className="play-btn">▶ Jouer</div></div><div className="game-banner game-banner-3" onClick={()=>setActiveGame("memory")}><div className="game-banner-bg">🧠</div><div className="game-tag">Mémoire</div><div className="game-title">Memory Zen 🧠</div><div className="game-desc">Retrouve les paires d'emojis.</div><div className="play-btn">▶ Jouer</div></div></div></>}
          {activeGame==="bubble"&&<BubbleGame onBack={()=>setActiveGame(null)}/>}
          {activeGame==="sort"&&<SortGame onBack={()=>setActiveGame(null)}/>}
          {activeGame==="memory"&&<MemoryGame onBack={()=>setActiveGame(null)}/>}
        </div>)}
      </div>

      <div className="bottom-nav">
        {[{id:"home",icon:"🏠",label:"Accueil"},{id:"breathe",icon:"🫁",label:"Respirer"},{id:"sounds",icon:"🎵",label:"Sons"},{id:"tools",icon:"🛠️",label:"Outils"},{id:"games",icon:"🎮",label:"Jeux"}].map(n=>(
          <button key={n.id} className={`bnav-btn ${tab===n.id?"active":""}`} onClick={()=>{setTab(n.id);setActiveGame(null);}}>
            <span className="bnav-icon">{n.icon}</span><span className="bnav-label">{n.label}</span>
          </button>
        ))}
      </div>
    </div>
  </>);
}