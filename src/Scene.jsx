import {useEffect,useRef} from 'react';
const range=n=>Array.from({length:n},(_,i)=>i);
const Pine=({x,y,s,c='#14523b'})=><g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-5 30h10v18H-5Z" fill="#4a2c1b"/><path d="M0-95 26-52H14L38-14H24L52 34H-52L-24-14h-14L-14-52h-12Z" fill={c}/>
  <path d="M0-95 26-52 8-58 0-48-9-59-26-52Z" fill="#eaf4ff"/>
  {[[-6,-44],[13,-24],[-20,4],[20,16],[0,-6],[-32,26]].map(([a,b],i)=><circle key={i} className="a-twinkle glint" style={{animationDelay:`${i*.23}s`}} cx={a} cy={b} r="4" fill={['#ffd36b','#ff5a66','#7cd8ff'][i%3]}/>)}</g>;
const House=({x,y,s,wall})=><g transform={`translate(${x} ${y}) scale(${s})`}>
  <g className="smoke" fill="#fff">{range(4).map(i=><circle key={i} cx="45" cy="-112" r="9" style={{animationDelay:`${i}s`}}/>)}</g>
  <path d="M34-60v-45h22v65Z" fill="#5d241f"/><path d="M-70 40v-80L0-95l70 55v80Z" fill={wall}/>
  <path d="M-84-34 0-100l84 66" fill="none" stroke="#f4f9ff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
  {[-48,22].map(a=><g key={a} className="window"><rect x={a} y="-30" width="26" height="28" rx="3" fill="#ffd98a"/><path d={`M${a+13}-30v28M${a}-16h26`} stroke="#8a4b20" strokeWidth="3"/></g>)}
  <path d="M-14 40V8q14-16 28 0v32Z" fill="#3b1d16"/><circle cy="2" r="9" fill="none" stroke="#2f8f5b" strokeWidth="5"/></g>;
const Layer=({depth,className='',children})=><svg className={'layer '+className} style={{'--d':depth}} viewBox="0 0 1200 500" preserveAspectRatio="xMidYMax slice">{children}</svg>;

export default function Scene(){
  const root=useRef(),canvas=useRef();
  useEffect(()=>{
    const el=root.current,c=canvas.current,g=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w,h,id,wind=0;
    const size=()=>{const r=devicePixelRatio||1;w=c.clientWidth;h=c.clientHeight;c.width=w*r;c.height=h*r;g.setTransform(r,0,0,r,0,0)};
    const flakes=range(220).map(()=>({x:Math.random(),y:Math.random(),z:Math.random()}));
    const move=e=>{if(still)return;const x=e.clientX/innerWidth-.5;wind=x;el.style.setProperty('--x',x);el.style.setProperty('--y',e.clientY/innerHeight-.5)};
    const draw=()=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';
      for(const f of flakes){f.y+=.0006+f.z*.0018;f.x+=Math.sin(f.y*14+f.z*9)*.0003+wind*.0012*f.z;if(f.y>1)f.y=0;f.x=(f.x+1)%1;
        g.globalAlpha=.25+f.z*.65;g.beginPath();g.arc(f.x*w,f.y*h,.6+f.z*f.z*3,0,7);g.fill()}
      if(!still)id=requestAnimationFrame(draw)};
    size();draw();addEventListener('resize',size);addEventListener('pointermove',move);
    return()=>{cancelAnimationFrame(id);removeEventListener('resize',size);removeEventListener('pointermove',move)};
  },[]);
  return <div ref={root} className="scene3d" aria-hidden="true">
    <div className="aurora"/><div className="stars">{range(90).map(i=><i key={i} style={{left:`${i*41.7%100}%`,top:`${i*23.3%62}%`,scale:`${.4+i%4*.3}`,animationDelay:`-${i*.37}s`}}/>)}</div>
    <i className="shoot"/><i className="shoot two"/><div className="moon"/>
    <svg className="sleigh" viewBox="0 0 200 60" fill="currentColor"><path d="M10 25h45l8-12 6 4-6 22H18Zm2 24h55q12 0 10-12l-4 1q1 7-7 7H12Z"/>{[100,155].map(x=><g key={x}><path d={`M${x} 28h28l8-14 9 3-8 8-3 12 4 14h-4l-7-12h-18l-7 12h-4l4-14Z`}/><path d={`M${x+36} 14l-4-12m8 12 6-12`} stroke="currentColor" strokeWidth="3"/></g>)}<path d="M62 28 180 24" stroke="currentColor"/><circle cx="183" cy="20" r="3" fill="#f0525a"/>{range(6).map(i=><circle key={i} className="a-twinkle" style={{animationDelay:`${i*.17}s`}} cx={6-i*14} cy={34+(i%3)*7} r={3-i*.35}/>)}</svg>
    <Layer depth="8"><path d="M0 330 170 170l120 110 180-170 190 200 150-140 190 160 90-80 110 90v160H0Z" fill="#1d3766"/><path d="m170 170 45 41-25-6-20 15-18-18-22 8Zm300-60 58 61-30-10-24 18-22-22-26 10Zm340 60 52 45-30-8-20 16-20-20-28 8Z" fill="#cfe0f5" opacity=".8"/></Layer>
    <Layer depth="16"><path d="M0 345Q260 260 560 340t640-30v190H0Z" fill="#3d5c91"/>{range(26).map(i=><Pine key={i} x={i*48+10} y={325+(i*37%30)} s={.35+i%3*.08} c="#173a52"/>)}</Layer>
    <Layer depth="26" className="scenery"><path d="M0 390Q280 300 600 385t600-35v150H0Z" fill="#cfe0f5"/>
      <House x={380} y={365} s={.75} wall="#2f5f7d"/><House x={820} y={362} s={.8} wall="#3f6b4a"/><House x={600} y={370} s={1.15} wall="#a13d33"/>
      {[[110,385,1.25],[245,405,.8],[975,400,.85],[1100,375,1.35]].map(([x,y,s])=><Pine key={x} x={x} y={y} s={s}/>)}</Layer>
    <Layer depth="40" className="scenery"><path d="M0 455Q310 395 650 460t550-40v80H0Z" fill="#fff"/>
      <g transform="translate(300 435)" fill="#fff" stroke="#c4d8f0" strokeWidth="2"><circle r="30"/><circle cy="-42" r="21"/><circle cy="-73" r="15"/><path d="M-20-58q20 10 40 0" stroke="#d8343f" strokeWidth="8" fill="none"/><path d="M-13-87h26l-3-18h-20Z" fill="#222"/><path d="m0-72 18 4-18 3Z" fill="#f28c28" stroke="none"/><path d="M-6-78h.1M6-78h.1M0-45h.1M0-32h.1" stroke="#222" strokeWidth="5" strokeLinecap="round"/></g>
      {[[905,448,'#d8343f'],[950,458,'#2f8f5b']].map(([x,y,c])=><g key={x} transform={`translate(${x} ${y})`}><rect x="-18" y="-28" width="36" height="30" rx="3" fill={c}/><path d="M0-28V2M-18-15h36M0-28q-18-18-10 0m10 0q18-18 10 0" stroke="#ffd36b" strokeWidth="4" fill="none"/></g>)}</Layer>
    <canvas ref={canvas}/>
  </div>;
}
