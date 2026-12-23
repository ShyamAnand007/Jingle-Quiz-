const S={fill:'none',stroke:'currentColor',strokeWidth:4,strokeLinecap:'round',strokeLinejoin:'round'};
const ART={
christmas:<><path d="M60 12 33 48h13L24 78h17L18 102h84L79 78h17L74 48h13Z" fill="#2f8f5b"/><path d="M53 102h14v12H53Z" fill="#8a5a2b"/><path className="a-twinkle" fill="#ffe08a" d="m60 2 4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1Z"/>{[[50,48,'#f0525a'],[70,66,'#ffe08a'],[45,80,'#7cc4ff'],[75,92,'#f0525a'],[55,66,'#fff']].map(([x,y,c],i)=><circle key={i} className="a-twinkle" style={{animationDelay:`${i*.3}s`}} cx={x} cy={y} r="4" fill={c}/>)}</>,
science:<g {...S}><g className="a-spin">{[0,60,120].map(r=><g key={r} transform={`rotate(${r} 60 60)`}><ellipse cx="60" cy="60" rx="50" ry="19"/><circle cx="110" cy="60" r="5" fill="currentColor"/></g>)}</g><circle cx="60" cy="60" r="9" fill="currentColor"/></g>,
sports:<><ellipse cx="60" cy="108" rx="30" ry="5" fill="#0006"/><g className="a-bounce"><g className="a-spin" {...S}><circle cx="60" cy="60" r="34"/><path d="M26 60h68M60 26v68M36 36q26 24 0 48M84 36q-26 24 0 48"/></g></g></>,
history:<g {...S}><circle cx="60" cy="60" r="48"/><circle cx="60" cy="60" r="38" strokeDasharray="2 10"/><path className="a-needle" d="m60 26 10 34-10 34-10-34Z" fill="currentColor"/></g>,
movies:<g {...S}><path d="M18 50h84v52H18Z"/><path className="a-clap" d="m18 48 80-22 5 15-80 22m16-30 12 13m14-20 12 13"/><path d="m52 64 22 12-22 12Z" fill="currentColor"/></g>,
general:<g {...S}><path className="a-twinkle" d="M60 8v8M20 24l7 7m73-7-7 7M10 62h9m82 0h9"/><path d="M45 82c-24-20-12-54 15-54s39 34 15 54v12H45Zm2 22h26m-19 10h12m-16-52 10 10 10-10"/></g>};
export default ({cat,className=''})=><svg className={'art '+className} viewBox="0 0 120 120" aria-hidden="true">{ART[cat]}</svg>;
