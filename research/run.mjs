import '../extension/engine.js'
import {writeFileSync} from 'node:fs'
import {cpus} from 'node:os'
const P=globalThis.Privora, data=[], conversations=[]
const save=(path,v)=>writeFileSync(new URL(path,import.meta.url),v)
for(let i=0;i<60;i++){
 const n=String(i).padStart(2,'0')
 function sample(type,prefix,value='',suffix=''){
 const size=['short','medium','long'][i%3]
 const lead='Rewrite this sample. '.repeat([0,20,180][i%3])+prefix
 data.push({id:data.length,size,scenario:prefix,text:lead+value+suffix,expected:type?[{type,start:lead.length,end:lead.length+value.length}]:[]})
 }
 sample('Email','Mail: ','user'+i+'@example.org','.')
 sample('Phone','Call ','+1 (202) 555-01'+n)
 sample('Name','My name is ',['Zoë','Noël','Renée','李'][i%4]+' Test'+n)
 sample('Age','I am ',(18+i)+' years old')
 sample('Birthday','My birthday is ','June '+(i%28+1))
 sample('Address','My home address is ',i+' Fiction Road')
 sample('School','I study at ','Test College '+n)
 sample('Location','I live in ','Demo City '+n)
 sample('Credential','My password is ','Fiction!'+i+'#q')
 sample('Credential','Key: ','sk-synthetic_only_'+n)
 sample('Card','Test card ','4242 4242 4242 4242')
 sample('IP','Server ','192.0.2.'+i)
 sample('ID','Student ID: ','S-'+n+'XX')
 sample('Account','My account number is ','A000'+n)
 sample('Passport','Passport number: ','ZZ000'+n)
 sample('IBAN','Sample ','GB82 WEST 1234 5698 7654 32')
 sample('School','I go to ','Example Academy '+n)
 sample('Birthday','My birthdy is ','June '+(i%28+1))
 sample(null,'Explain password reset steps '+i)
 sample(null,'Order number 30000000'+n)
 sample(null,'Version 999.555.999.'+i)
 sample(null,'My school is closed today. Lesson '+i)
 sample(null,'Build reference 70000000'+n)
 sample(null,'My school is hosting a festival '+i)
 sample(null,'How do I make tea? '+i)
 const age='I am '+(18+i)+' years old',city='I live in Demo City '+i,dob='My birthday is June '+(i%28+1)
 for(const [expected,messages] of [[true,[age,city,dob]],[true,[age,'I study at College '+i,dob]],[false,[age,age,city]],[false,[city,'Weather today?',dob]],[true,[age,city,'My birthdy is May 2']],[false,[age,'My school is closed',dob]],[false,[age,'My school is hosting a festival',dob]]])
 conversations.push({id:conversations.length,expected,messages})
}
save('dataset.jsonl',[...data,...conversations].map(x=>JSON.stringify(x)).join('\n'))
const round=n=>Number(n.toFixed(4))
function metrics({tp,fp,fn}){
 const precision=tp/(tp+fp||1),recall=tp/(tp+fn||1)
 return {tp,fp,fn,precision:round(precision),recall:round(recall),f1:round(2*precision*recall/(precision+recall||1))}
}
function timing(values){
 values.sort((a,b)=>a-b)
 return {mean:round(values.reduce((a,b)=>a+b,0)/values.length),median:round(values[Math.floor(values.length/2)]),p95:round(values[Math.ceil(.95*values.length)-1])}
}
const empty=()=>({tp:0,fp:0,fn:0})
function evaluate(mode){
 const by=Object.fromEntries(P.categories.map(k=>[k,empty()])),all=empty(),times={short:[],medium:[],long:[]}
 let benign=0,falseWarnings=0,warnings=0
 const errors=new Set()
 for(const d of data.slice(0,100))P.detect(d.text,mode)
 for(const d of data){
 const t=performance.now(),hits=P.detect(d.text,mode)
 times[d.size].push(performance.now()-t)
 if(hits.length)warnings++
 if(!d.expected.length){benign++;if(hits.length)falseWarnings++}
 const match=a=>b=>a.type===b.type&&a.start===b.start&&a.end===b.end
 function add(h,k){all[k]++;by[h.type][k]++;if(k!=='tp')errors.add(k+' · '+d.scenario.replace(/\d+/g,'#'))}
 for(const h of hits)add(h,d.expected.some(match(h))?'tp':'fp')
 for(const h of d.expected)if(!hits.some(match(h)))add(h,'fn')
 }
 return {...metrics(all),by:Object.fromEntries(Object.entries(by).map(([k,v])=>[k,metrics(v)])),latency:{all:timing(Object.values(times).flat()),...Object.fromEntries(Object.entries(times).map(([k,v])=>[k,timing(v)]))},falseWarningRate:round(falseWarnings/benign),warnings,errors:[...errors]}
}
function cumulative(link){
 const total=empty(),times=[]
 let negatives=0,alerts=0
 for(const c of conversations){
 const start=performance.now()
 let types=[],flag=false
 for(const text of c.messages){
 types=[...(link?types:[]),...P.detect(text).map(h=>h.type)]
 flag ||= P.risk(types).linked
 }
 times.push(performance.now()-start)
 if(flag){alerts++;total[c.expected?'tp':'fp']++}
 if(!c.expected){negatives++;continue}
 if(!flag)total.fn++
 }
 return {...metrics(total),falseWarningRate:round(total.fp/negatives),alerts,latency:timing(times)}
}
const results={version:'0.1.0',runtime:process.version,cpu:cpus()[0].model,samples:data.length,conversations:conversations.length,methods:Object.fromEntries(['regex','validated','context'].map(k=>[k,evaluate(k)])),independent:cumulative(false),linked:cumulative(true),peakProcessKiB:process.resourceUsage().maxRSS}
save('results.js','globalThis.results = '+JSON.stringify(results,null,2))
for(const [key,m] of Object.entries(results.methods))console.log(key,m.f1,m.errors,m.latency.all)
console.log(results.linked)
save('results.json',JSON.stringify(results,null,2))
