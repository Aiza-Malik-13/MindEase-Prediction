import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {Leaf,Moon,Sun,Mic,ArrowRight,Printer,Bookmark,Activity,History,FlaskConical} from 'lucide-react'
import Chart from 'chart.js/auto'
import './style.css'
const examples=['I feel calm and rested after a good night of sleep.','I am a bit nervous about my exam but I can cope.','I feel overwhelmed by deadlines and cannot concentrate.']
const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
async function api(path,method='GET',data){
 const r=await fetch('/api/'+path,{method,headers:{'Content-Type':'application/json','X-MindEase':'local'},body:JSON.stringify(data)})
 const json=await r.json()
 if(!r.ok)throw Error(json.error||'Request failed.')
 return json
}
function Trend({rows}){
 const ref=useRef(null)
 useEffect(()=>{
 const labels=['Low','Moderate','High','Mixed']
 const c=new Chart(ref.current,{type:'bar',data:{labels,datasets:[{data:labels.map(l=>rows.filter(r=>r[0]===l).length),backgroundColor:['#55ad93','#dca553','#dd8178','#9993d6'],borderRadius:8}]},options:{plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,ticks:{precision:0}}}}})
 return ()=>c.destroy()
 },[rows])
 return <canvas ref={ref} aria-label="Saved label counts"/>
}
function App(){
 const [tab,T]=useState(0),[dark,D]=useState(false),[text,S]=useState(''),[result,R]=useState(null),[error,E]=useState(''),[models,M]=useState({}),[rows,H]=useState([]),[saved,B]=useState(false),[busy,L]=useState(false),[mic,A]=useState(false)
 const rec=useRef()
 const fail=e=>E(e.message||'Start the local Flask server and retry.')
 useEffect(()=>{api('models').then(M).catch(fail);api('history').then(x=>H(x.rows)).catch(fail)},[])
 function edit(v){S(v.slice(0,1000));R(null);B(false);E('')}
 async function run(){L(true);E('');try{R(await api('check','POST',{text}))}catch(e){fail(e)}finally{L(false)}}
 async function history(method){L(true);try{H((await api('history',method,result?{label:result.label}:undefined)).rows);B(method==='POST');E('')}catch(e){fail(e)}finally{L(false)}}
 function speak(){
 if(mic){rec.current.stop();return}
 if(!Speech||!confirm('Your browser may send audio to an external speech service. Use sample speech only. Continue?'))return
 const r=rec.current=new Speech();r.lang='en-US';r.onresult=e=>edit(text+' '+e.results[0][0].transcript);r.onerror=()=>E('Voice input unavailable. Type your example instead.');r.onend=()=>A(false);try{r.start();A(true)}catch(e){fail(e)}
 }
 return <div className={dark?'dark':''}><header><div className="wrap flex items-center justify-between flex-wrap gap-3"><strong className="flex items-center gap-2 text-2xl"><Leaf/>MindEase</strong><nav>{['Check-in','History','Models'].map((n,i)=><button key={n} className={i===tab?'active':''} onClick={()=>T(i)}>{n}</button>)}</nav><button aria-label="Toggle theme" onClick={()=>D(!dark)}>{dark?<Sun/>:<Moon/>}</button></div></header>
 <main className="wrap"><div className="hero"><small>MACHINE LEARNING   /   LANGUAGE LAB</small><h1>{['A moment to reflect.','Saved check-ins.','Inside the models.'][tab]}</h1><p>{['Explore how three models read stress cues in English text.','Only labels and dates are stored on this computer.','Compare predictions on a small synthetic dataset.'][tab]}</p><div className="sun"/><div className="rings"/><i/><i/><i/></div>
 {error&&<p role="alert">{error}</p>}
 {!tab?<div className="grid gap-5 md:grid-cols-[1.4fr_1fr]"><section><h2>How was your day?</h2>
 <textarea aria-label="English text" disabled={busy||mic} value={text} maxLength={1000} placeholder="Write a few words about your day…" onChange={e=>edit(e.target.value)}/>
 <div className="flex items-center justify-between"><button disabled={!Speech||busy} onClick={speak}><Mic/>{mic?'Stop':Speech?'Dictate':'Voice unavailable'}</button><span>{text.length} / 1000</span></div>
 <p className="mt-5">Try a sample</p><div className="flex flex-wrap gap-2 my-3">{['Rest','Exam','Deadlines'].map((x,i)=><button className="chip" disabled={busy||mic} key={x} onClick={()=>edit(examples[i])}>{x}</button>)}</div>
 <button className="primary w-full" disabled={!text.trim()||busy||mic} onClick={run}>Analyze text <ArrowRight/></button></section>
 <section aria-live="polite"><h2><Activity/>Language pattern</h2>{result?<><h3>{result.label}</h3><p>Majority vote for this text. Mixed means all models disagree.</p>{Object.entries(result.votes).map(([n,v])=><div className="row" key={n}>{n}<b>{v}</b></div>)}
 <div className="flex flex-wrap mt-4"><button disabled={busy||saved} onClick={()=>history('POST')}><Bookmark/>{saved?'Saved':'Save label'}</button><button onClick={()=>window.print()}><Printer/>Print / PDF</button></div></>:<div className="empty"><div className="orb"><Leaf size={42}/></div><b>Ready when you are</b><p>Enter a sample to see each model’s vote.</p></div>}</section></div>
 :tab===1?<div className="grid gap-5 md:grid-cols-2"><section><h2><History/>Saved labels ({rows.length})</h2>{rows.length?<Trend rows={rows}/>:<p>Save a result from Check-in to start your chart.</p>}</section><section><h2>Recent activity</h2>{rows.map(([l,d],i)=><div key={i} className="row">{new Date(d.replace(' ','T')+'Z').toLocaleString()}<b>{l}</b></div>)}{!!rows.length&&<button disabled={busy} onClick={()=>confirm('Delete all saved labels?')&&history('DELETE')}>Clear history</button>}</section></div>
 :<section><h2><FlaskConical/>Model evaluation</h2><p>54 training sentences · 12 held out · TF-IDF words and word pairs</p>{Object.entries(models).map(([name,m])=><div key={name} className="row flex-wrap gap-2"><b>{name}</b><span>Accuracy {m.accuracy}% · Macro F1 {m.f1}%</span></div>)}<p className="mt-5">The examples share vocabulary and were written for this demo. Even a perfect score here cannot predict performance on real people. Negation, sarcasm and unfamiliar phrasing may produce misleading labels.</p></section>}
 {tab===0&&<div className="explore">
 <div className="eyeline">01 &nbsp; / &nbsp; THE MODEL LAB</div>
 <h4>One sentence, three perspectives.</h4>
 <p>Compare how each classifier reads the same words. A label describes language cues only.</p>
 <div className="grid gap-4 md:grid-cols-3 mt-6">
 {['Logistic regression','Linear SVM','Naive Bayes'].map((name,i)=><section key={name} className="method">
 <svg viewBox="0 0 240 100" aria-hidden="true">
 {i===0?<><path d="M12 84 C145 84 92 16 228 16" stroke="currentColor" fill="none" strokeWidth="3"/>{[48,90,120,150,192].map((x,k)=><circle key={x} cx={x} cy={[82,70,50,30,18][k]} r="6" fill="currentColor"/>)}</>:i===1?<>{[0,22,44].map(x=><path key={x} d={'M'+(53+x)+' 96 l94 -92'} stroke="currentColor" strokeDasharray={x===22?'0':'4 4'} strokeWidth="2"/>)}{[[44,26],[68,51],[88,22],[152,78],[193,68],[198,32]].map(([x,y])=><circle key={x} cx={x} cy={y} r="6" fill="currentColor"/>)}</>: [24,52,40,78,30,56,22,65,34].map((h,k)=><rect key={k} x={20+23*k} y={90-h} width="14" height={h} rx="6" fill="currentColor" opacity={.45+k*.06}/>)}
 </svg>
 <h2>{name}</h2><p>{['Combines the weights learned for words and phrases to score each label.','Uses boundaries learned from examples to separate the three classes.','Estimates which label best matches the word frequencies in your sentence.'][i]}</p>
 <div className="row"><span>Current vote</span><b>{result?.votes[name]||'Awaiting text'}</b></div></section>)}</div>
 <div className="eyeline">02 &nbsp; / &nbsp; TRY A CONTRAST</div>
 <h4>Change the words. Compare the votes.</h4>
 <p>Choose a sentence, then select Analyze text. Try both versions and notice whether the models pick up the difference.</p>
 <div className="grid gap-4 md:grid-cols-2 mt-6">
 {['I feel calm and prepared for my exam.','I do not feel calm and prepared for my exam.','My workload is manageable this week.','My workload is overwhelming and I cannot sleep.'].map((s,i)=><button disabled={busy||mic} key={s} className="example" onClick={()=>{edit(s);document.querySelector('textarea').focus();document.querySelector('textarea').scrollIntoView({block:'center',behavior:'smooth'})}}><div><small>{['EXAM / A','EXAM / B','WORK / A','WORK / B'][i]}</small><p>{s}</p></div><ArrowRight/></button>)}</div>
 <div className="note">Watch for negation. Adding “not” can reverse a sentence’s meaning while leaving most of its words unchanged. These models may miss that change.</div>
 <div className="grid gap-5 md:grid-cols-2 mt-10">
 <section><div className="eyeline">03 &nbsp; / &nbsp; YOUR ACTIVITY</div><h4>Saved patterns</h4>
 <p>{rows.length?rows.length+' saved labels':'Save a result to start your chart.'} Each bar counts a language label.</p>
 <Trend rows={rows}/><button className="chip" onClick={()=>{T(1);window.scrollTo(0,0)}}>View history <ArrowRight/></button></section>
 <section className="dataset"><div className="eyeline">04 &nbsp; / &nbsp; DATASET</div><h4>Behind the scores</h4>
 <div className="counts"><div><strong>54</strong>Training</div><div><strong>12</strong>Testing</div><div><strong>3</strong>Labels</div></div>
 <p>All 66 English examples were written for this demo. Shared wording makes the test easier. Even perfect test scores cannot establish real-world accuracy.</p>
 <button className="chip" onClick={()=>{T(2);window.scrollTo(0,0)}}>See model scores <ArrowRight/></button></section></div>
 <div className="eyeline">05 &nbsp; / &nbsp; FAQ</div><h4>Before you explore</h4>
 {['What does a High label mean?','How is the final label selected?','What gets saved?','Can I use Urdu or Roman Urdu?'].map((q,i)=><details key={q}><summary>{q}</summary><p>{['The wording resembles examples marked High. It does not measure personal stress or provide a diagnosis.','Two or more matching votes decide the result. Three different votes give Mixed. Agreement is not a measure of certainty.','Save label records the result and time on this device. Typed sentences are excluded from history. Dictation may send audio to a browser service. Use fictional examples.','The models learned from English examples only. Other languages and unfamiliar expressions may give unreliable results.'][i]}</p></details>)}
 <div className="closing"><strong><Leaf/> MindEase</strong><button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to check-in ↑</button></div></div>}
 <footer>Educational demo using synthetic examples. Labels describe wording only. This tool cannot assess mental health or diagnose stress. Use fictional text.</footer></main></div>
}
createRoot(document.getElementById('root')).render(<App/>)
