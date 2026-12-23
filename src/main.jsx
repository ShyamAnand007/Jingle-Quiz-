import {useState,useEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {CATS,LEVELS,loadQuestions} from './data';
import {cloud,getScores,saveScore,play} from './services';
import Art from './Art';
import Scene from './Scene';
import './styles.css';
function App(){
  const[screen,go]=useState('home'),[cat,setCat]=useState(null),[level,setLevel]=useState('easy');
  const[muted,setMuted]=useState(()=>{try{return!!localStorage.getItem('quizmas-mute')}catch{return false}});
  const mute=()=>{try{muted?localStorage.removeItem('quizmas-mute'):localStorage.setItem('quizmas-mute','1');setMuted(!muted)}catch{}};
  const[qs,setQs]=useState([]),[result,setResult]=useState(null),[status,setStatus]=useState('');
  const start=async()=>{setStatus('loading');try{setQs(await loadQuestions(cat,level));setStatus('');go('quiz')}catch{setStatus('')}};
  const to=s=>{setStatus('');go(s)};
  return <main onClick={e=>e.target.closest('.card,.option')&&play('pick')} data-theme={['home','cats'].includes(screen)?'home':cat}>
    <div className="lights" aria-hidden="true">{Array.from({length:40},(_,i)=><i key={i}/>)}</div><div className="snow" aria-hidden="true"/>
    <button className="link mute" onClick={mute}>{muted?'Sound off':'Sound on'}</button>
    <div className="fx" aria-hidden="true">{Array.from({length:30},(_,i)=><i key={i} style={{left:`${i*37%100}%`,top:`${i*53%100}%`,animationDelay:`-${i*.7}s`,animationDuration:`${7+i%6}s`}}/>)}</div>
    {cat&&!['home','cats'].includes(screen)&&<Art cat={cat} className="scene"/>}
    {screen==='home'&&<section className="night"><Scene/><div className="title"><h1>Jingle Quiz</h1><p>Unwrap ten questions. Beat the clock. Make the nice list.</p><button className="btn" onClick={()=>{to('cats')}}>Start exploring</button></div></section>}
    {screen==='cats'&&<section><h2>Choose your world</h2><div className="grid">{Object.entries(CATS).map(([k,[n,d]])=><button key={k} data-theme={k} className="card" onClick={()=>{setCat(k);to('level')}}><Art cat={k}/><b>{n}</b><span>{d}</span></button>)}</div></section>}
    {screen==='level'&&<section><button className="link" onClick={()=>to('cats')}>Back to categories</button><Art cat={cat} className="lead"/><h2>{CATS[cat][0]}</h2><p>10 questions, 15 seconds per question</p>
      <div className="levels">{Object.entries(LEVELS).map(([k,d])=><button key={k} className="card" aria-pressed={level===k} onClick={()=>setLevel(k)}><b>{k}</b><span>{d}</span></button>)}</div>
      <button className="btn" disabled={status==='loading'} onClick={start}>{status==='loading'?'Loading questions…':'Start challenge'}</button>
</section>}
    {screen==='quiz'&&<Quiz qs={qs} cat={cat} level={level} exit={()=>to('cats')} done={r=>{setResult(r);to('results')}}/>}
    {screen==='results'&&<Results answers={result} qs={qs} cat={cat} level={level} replay={()=>to('level')} to={to}/>}
  </main>;
}

function Quiz({qs,cat,level,exit,done}){
  const[i,setI]=useState(0),[pick,setPick]=useState(null),[answers,setAnswers]=useState([]),[left,setLeft]=useState(15);
  const startAt=useRef(Date.now()),locked=useRef(false),q=qs[i],answered=answers.length>i,a=answers[i];
  const lock=choice=>{if(locked.current)return;locked.current=true;play(choice===q.correctAnswer?'right':'wrong');const time=Math.min(15,(Date.now()-startAt.current)/1000);setAnswers(x=>[...x,{choice,time,ok:choice===q.correctAnswer}])};
  const next=()=>{if(i===9)return done(answers);locked.current=false;startAt.current=Date.now();setPick(null);setLeft(15);setI(i+1)};
  useEffect(()=>{if(answered)return;const t=setInterval(()=>{const s=15-(Date.now()-startAt.current)/1000;setLeft(Math.max(0,s));if(s<=0)lock(null)},100);return()=>clearInterval(t)},[i,answered]);
  useEffect(()=>{if(a&&a.choice===null){const t=setTimeout(next,2000);return()=>clearTimeout(t)}},[answers]);
  let streak=0;answers.forEach(x=>streak=x.ok?streak+1:0);
  return <section className="quiz">
    <header><span>{CATS[cat][0]}, {level}</span><span className="score">{answers.filter(x=>x.ok).length*100} pts · streak {streak}</span><button className="link" onClick={exit}>Exit</button></header>
    {qs.offline&&<p role="status">Open Trivia DB is unavailable, so you’re playing the built-in set.</p>}
    <div className="progress" role="progressbar" aria-valuenow={i+1} aria-valuemax="10">{qs.map((_,n)=><i key={n} className={n<i||(n===i&&answered)?'on':''}/>)}</div>
    <div className="row"><span>Question {i+1} of 10</span><div className={'timer'+(left<=5?' low':'')} style={{'--p':left/15}}><b>{Math.ceil(left)}</b></div></div>
    <div key={i} className="enter"><h3>{q.question}</h3><div className="options">{q.options.map(o=><button key={o} disabled={answered} onClick={()=>setPick(o)} aria-pressed={pick===o}
      className={'option'+(answered&&o===q.correctAnswer?' right':answered&&o===a.choice?' wrong':'')}>{o}</button>)}</div></div>
    {answered?<div className="feedback" role="status"><b>{a.ok?'Ho ho, correct! +100':a.choice===null?'Time’s up':'Oh snow, not quite'}</b><p>{q.explanation}</p>{a.choice!==null&&<button className="btn" onClick={next}>{i===9?'Open my results':'Next question'}</button>}</div>
      :<button className="btn" disabled={!pick} onClick={()=>lock(pick)}>Confirm answer</button>}
  </section>;
}

function Results({answers,qs,cat,level,replay,to}){
  const right=answers.filter(a=>a.ok).length,skipped=answers.filter(a=>a.choice===null).length,score=right*100;
  const time=Math.round(answers.reduce((s,a)=>s+a.time,0));
  let run=0,best=0;answers.forEach(a=>{run=a.ok?run+1:0;best=Math.max(best,run)});
  const awards=[right===10&&'Perfect Score',right>=7&&time<=60&&'Speed Demon',best>=5&&'On Fire',right>=8&&level==='hard'&&'Brain Master'].filter(Boolean);
  const[shown,setShown]=useState(0),[name,setName]=useState(''),[rows,setRows]=useState(null),[saved,setSaved]=useState(''),[all,setAll]=useState(false),[err,setErr]=useState('');
  useEffect(()=>{if(shown<score){const t=setTimeout(()=>setShown(shown+Math.min(50,score-shown)),40);return()=>clearTimeout(t)}},[shown,score]);
  const refresh=()=>{setRows(null);getScores(all?null:cat).then(r=>{setRows(r);setErr('')}).catch(()=>{setRows([]);setErr('Couldn’t load the leaderboard. Check your connection and Supabase settings.')})};
  useEffect(refresh,[all,saved]);
  const save=async e=>{e.preventDefault();if(saved||!name.trim())return;setSaved('busy');try{await saveScore({username:name.trim(),category:cat,difficulty:level,score,correct_answers:right,time_taken:time});setSaved('done')}catch{setSaved('');setErr('Score not saved. Try again.')}};
  const stats=[['Correct',right],['Incorrect',10-right-skipped],['Unanswered',skipped],['Time',`${time}s`]];
  return <section className="results">
    {right>=7&&<div className="confetti" aria-hidden="true">{Array.from({length:36},(_,n)=><i key={n} style={{left:`${n*29%100}%`,animationDelay:`${n%12*.12}s`,background:['var(--acc)','#fff','#f0525a','#35c47c'][n%4]}}/>)}</div>}
    <div className="panel summary"><div className="ring" style={{'--p':shown/1000}}><div><b>{shown}</b><span>of 1000</span></div></div>
      <div><h2>{right>=9?'Top of the nice list':right>=7?'Safely on the nice list':right>=4?'Santa saw you try':'A lump of coal this time'}</h2><p>{CATS[cat][0]}, {level}. {right*10}% accuracy.</p></div></div>
    <dl className="stats">{stats.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <nav className="actions"><button className="btn" onClick={replay}>Play again</button><button className="link" onClick={()=>to('cats')}>Explore other categories</button><button className="link" onClick={()=>to('home')}>Home</button></nav>
    <div className="panel"><h3>Achievements</h3>{awards.length?<div className="awards">{awards.map(x=><span key={x}>★ {x}</span>)}</div>:<p>None this round. Five correct in a row earns On Fire.</p>}</div>
    <div className="panel"><h3>Answer review</h3>{qs.map((q,n)=><details key={n} className={answers[n].ok?'ok':'no'}><summary><em>{answers[n].ok?'✓':'✗'}</em><span>{n+1}. {q.question}</span></summary>
      <dl><dt>Your answer</dt><dd>{answers[n].choice??'Unanswered'}</dd><dt>Correct answer</dt><dd>{q.correctAnswer}</dd></dl><p>{q.explanation}</p></details>)}</div>
    <div className="panel"><h3>{cloud?'Global leaderboard':'Leaderboard on this device'}</h3>
      <form onSubmit={save}><input value={name} maxLength="20" onChange={e=>setName(e.target.value)} placeholder="Your name" aria-label="Your name"/><button className="btn" disabled={!!saved}>{saved==='done'?'Score saved':saved?'Saving…':'Save score'}</button></form>{err&&<p role="alert">{err}</p>}
      <div className="tabs"><button aria-pressed={!all} onClick={()=>setAll(false)}>This category</button><button aria-pressed={all} onClick={()=>setAll(true)}>All categories</button></div>
      {!rows?<p>Loading scores…</p>:rows.length?<table><thead><tr><th>Rank</th><th>Player</th><th>Score</th><th>Time</th></tr></thead><tbody>{rows.map((r,n)=><tr key={r.id}><td>{n+1}</td><td>{r.username}</td><td>{r.score}</td><td>{r.time_taken}s</td></tr>)}</tbody></table>:<p>No scores yet. Save yours to take first place.</p>}</div>
  </section>;
}

createRoot(document.getElementById('root')).render(<App/>);
