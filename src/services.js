const URL_=import.meta.env.VITE_SUPABASE_URL,KEY=import.meta.env.VITE_SUPABASE_ANON_KEY,STORE='quizmas-scores';
export const cloud=Boolean(URL_&&KEY);
const local=()=>{try{return JSON.parse(localStorage.getItem(STORE))||[]}catch{return[]}};
const api=async(path,opts={})=>{const r=await fetch(`${URL_}/rest/v1/quiz_scores${path}`,{...opts,headers:{apikey:KEY,'Content-Type':'application/json'},signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error(r.status);return r};
export async function getScores(cat){
  if(cloud)return(await api(`?select=*&order=score.desc,time_taken.asc&limit=10${cat?`&category=eq.${cat}`:''}`)).json();
  return local().filter(r=>!cat||r.category===cat).sort((a,b)=>b.score-a.score||a.time_taken-b.time_taken).slice(0,10);
}
export async function saveScore(row){
  if(cloud)return api('',{method:'POST',body:JSON.stringify(row)});
  localStorage.setItem(STORE,JSON.stringify([...local(),{...row,id:Date.now()}]));
}
let ctx,loop;
const off=k=>{try{return!!localStorage.getItem(k)}catch{return false}};
const audio=()=>{ctx??=new(window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume().catch(()=>{});return ctx};
function tone(f,at,len,vol,type='triangle'){const t=ctx.currentTime+.03+at,o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+len)}
// [frequency, delay, length]
const SOUNDS={pick:[[520,0,.09]],right:[[523,0,.18],[659,.1,.18],[784,.2,.18],[1047,.3,.5]],wrong:[[311,0,.25],[233,.2,.25],[175,.4,.5]]};
export function play(name){if(off('quizmas-mute'))return;try{audio();for(const[f,at,len]of SOUNDS[name])tone(f,at,len,name==='pick'?.15:.4)}catch{}}
