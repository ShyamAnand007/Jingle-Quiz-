import {XMAS_MORE,FALLBACK} from './extra';
export const CATS={christmas:['Christmas Special','Ten festive questions, lights on'],science:['Science & Technology','Atoms, code and space',17],sports:['Sports','Call it before the whistle',21],history:['History & Geography','Old empires, far places',23],movies:['Movies & Entertainment','Lights down, answers up',11],general:['General Knowledge','A bit of everything',9]};
export const LEVELS={easy:'Warm-up challenge',medium:'Test your knowledge',hard:'Expert challenge'};
// question | correct | wrong x3 | explanation
const XMAS=`Which country is the modern Christmas tree tradition usually traced to?|Germany|France|Italy|England|Decorated indoor trees are recorded in German-speaking lands from the 1500s.
In A Christmas Carol, what is Scrooge's first name?|Ebenezer|Jacob|Bob|Fred|Jacob Marley was his late business partner.
Which plant is traditionally hung up for kissing under?|Mistletoe|Holly|Ivy|Poinsettia|The custom was popular in England by the late 1700s.
Which country is the poinsettia native to?|Mexico|Norway|India|Egypt|It is named after Joel Poinsett, a US envoy to Mexico.
In the song The Twelve Days of Christmas, what is given on the fifth day?|Gold rings|Swans|French hens|Drummers|The five gold rings arrive on day five.
Which country sends London the Trafalgar Square tree each year?|Norway|Sweden|Finland|Canada|Oslo has sent it since 1947 in thanks for wartime support.
Which reindeer's name comes right after Dasher in the classic 1823 poem?|Dancer|Comet|Vixen|Cupid|The poem lists Dasher, Dancer, Prancer and Vixen.
In which country is KFC a popular Christmas meal?|Japan|Brazil|Spain|Kenya|A 1970s marketing campaign started the habit.
Who wrote How the Grinch Stole Christmas!?|Dr. Seuss|Roald Dahl|C. S. Lewis|Enid Blyton|It was published in 1957.
What is the day after Christmas called in the UK?|Boxing Day|Epiphany|Advent|Candlemas|It falls on 26 December.`;
export const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const make=(question,correct,wrong,explanation)=>({question,correctAnswer:correct,options:shuffle([correct,...wrong]),explanation});
export async function loadQuestions(cat,level){
  const parse=t=>shuffle(t.split('\n')).map(l=>{const[q,c,x1,x2,x3,e]=l.split('|');return make(q,c,[x1,x2,x3],e||`The correct answer is ${c}.`)});
  if(cat==='christmas')return parse(level==='easy'?XMAS:XMAS_MORE[level]);
  try{
    const id=cat==='history'&&Math.random()<.5?22:CATS[cat][2],x=decodeURIComponent;
    const r=await fetch(`https://opentdb.com/api.php?amount=10&category=${id}&difficulty=${level}&type=multiple&encode=url3986`,{signal:AbortSignal.timeout(8000)});
    const d=await r.json();
    const list=d.results.map(q=>make(x(q.question),x(q.correct_answer),q.incorrect_answers.map(x),`The correct answer is ${x(q.correct_answer)}.`));
    if(new Set(list.map(q=>q.question)).size!==10)throw Error('short');
    return list;
  }catch{return Object.assign(parse(FALLBACK[cat]),{offline:true})}
}
