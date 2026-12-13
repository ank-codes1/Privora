const $=id=>document.getElementById(id), P=Privora
function add(parent,tag,text){
 const el=document.createElement(tag)
 el.textContent=text
 parent.append(el)
 return el
}
function tabs(id,labels,render){
 function choose(i){
 Array.from($(id).children).forEach((el,j)=>el.classList.toggle('selected',i===j))
 render(i)
 }
 labels.forEach((v,i)=>add($(id),'button',v).onclick=()=>choose(i))
 choose(0)
}
const examples={
 Email:'Please email the notes to alex@example.org.',
 Identity:'My student ID is ST-0042.',
 Location:'My home address is 42 Fiction Road.',
 Finance:'Test card 4242 4242 4242 4242',
 Credentials:'My password is Fiction#Sample77',
 Context:'I study at North Example College. I live in Demo City.',
 Phone:'Call +1 (202) 555-0147 after class.'
}
function scan(){
 const input=$('draft').value,hits=P.detect(input),out=$('findings')
 out.replaceChildren()
 add(out,'strong',P.risk(hits.map(h=>h.type)).label+' · '+hits.length+' findings')
 for(const h of hits.slice(0,25)){
 const d=add(out,'details','')
 add(d,'summary',h.type+' / '+h.method+' · '+P.levels[h.severity])
 add(d,'p',h.reason+' · Characters '+(h.start+1)+'–'+h.end)
 }
 $('safe').textContent=P.redact(input,hits,$('style').value)
 $('notice').textContent=hits.length?'Review before copying.':'No match does not guarantee privacy.'
 $('copy').disabled=!input
}
function loadExample(k){
 $('example').value=k
 $('draft').value=examples[k]
 scan()
}
Object.keys(examples).forEach((k,i)=>{
 $('example').add(new Option(k,k))
 if(i===6)return
 const a=i*Math.PI/3,x=220+151*Math.sin(a),y=190-148*Math.cos(a)
 const node=(parent,tag,attrs)=>{
 const el=document.createElementNS('http://www.w3.org/2000/svg',tag)
 for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value)
 parent.append(el)
 return el
 }
 node($('nodes'),'line',{x1:x,y1:y,x2:220,y2:190,stroke:'#38bdf8',class:'flow'})
 const g=node($('nodes'),'g',{role:'button',tabindex:0,'aria-label':'Scan '+k})
 node(g,'rect',{x:x-52,y:y-18,width:104,height:36,rx:12,fill:'#121e30',stroke:'#356174'})
 node(g,'text',{x,y:y+5,'text-anchor':'middle'}).textContent=k
 g.onclick=()=>{loadExample(k);location.hash='demo'}
 g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.onclick()}}
})
$('example').onchange=e=>loadExample(e.target.value)
$('scan').onclick=$('style').onchange=scan
$('draft').oninput=()=>{$('safe').textContent='';$('findings').textContent='Analyze your edited draft.';$('copy').disabled=true;$('notice').textContent=''}
$('clear').onclick=()=>{$('draft').value='';scan();$('draft').focus()}
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('safe').textContent);$('notice').textContent='Copied.'}
 catch{$('notice').textContent='Select the sanitized text and copy it manually.'}
}
loadExample('Email')
const messages=['I am in my early 20s.','I live in Demo City.','My birthday is June 8.']
let active=[true,true,true],timer
function conversation(){
 $('messages').replaceChildren()
 const counts={}
 messages.forEach((text,i)=>{
 const h=P.detect(text)[0]
 const a=add($('messages'),'article','')
 add(a,'p',active[i]?text:P.redact(text,[h]))
 if(active[i])counts[h.type]={...h,count:1}
 add(a,'button',active[i]?'Redact '+h.type:'Restore '+h.type).onclick=()=>{clearInterval(timer);active[i]=!active[i];conversation()}
 })
 drawGraph($('graph'),counts)
}
conversation()
$('play').onclick=()=>{
 clearInterval(timer)
 active.fill(false)
 let i=0
 const step=()=>{active[i++]=true;conversation();if(i===3)clearInterval(timer)}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){active.fill(true);conversation();return}
 timer=setInterval(step,950)
 step()
}
tabs('pipeline',['Draft','Normalize','Patterns','Context','Classify','Assess','Redact','Decide'],i=>{
 $('explain').textContent=[
 'Read the current textarea or visible editor text. This keeps work local but excludes attachments.',
 'Map full-width digits and nonbreaking spaces one character at a time. Offsets stay aligned. Other obfuscations can escape detection.',
 'Regular expressions find candidate spans. IPv4 bounds, Luhn and IBAN checks reject some malformed values. A valid checksum does not prove ownership.',
 'English disclosure phrases capture nearby text without a remote model. Unusual phrasing and misspellings can be missed.',
 'Overlapping spans are merged. The higher severity wins, which can hide a second label.',
 'Highest severity sets a floor. Distinct attributes and specific combinations can raise it. Repetition only changes counts.',
 'Replace from right to left to preserve offsets. Partial masks may leave recognizable details.',
 'Review, edit or dismiss the warning. Custom site controls can bypass event interception.'
 ][i]
})
for(const [title,desc,id] of [['Sentinel','Find sensitive spans','demo'],['Context','Inspect the detection rules','technology'],['Echo','Link details across messages','echo'],['Shield','Preview replacements','demo'],['Intelligence','Explore the local dashboard','preview'],['Labs','Compare detector performance','research']]){
 const a=add($('modules'),'article','')
 add(a,'h3',title)
 add(a,'a',desc+' →').href='#'+id
}
tabs('tabs',['Popup','Warning','Redaction','Dashboard','Compatibility'],i=>{
 const a=$('previewPanel'),hits=P.detect(examples.Email)
 a.replaceChildren()
 add(a,'strong',['⛨ PRIVORA · Protect mode','Sensitive information detected','Sanitized preview','Exposure by category','Experimental adapters'][i])
 if(i===3){drawGraph(a,{Email:{...hits[0],count:1}});return}
 add(a,'p',['One fictional draft · '+hits.length+' finding',hits[0].reason+' · '+P.levels[hits[0].severity],P.redact(examples.Email,hits),'','ChatGPT, Gemini, Claude, Copilot and Perplexity. Live compatibility has not been verified.'][i])
 if(i<3)add(a,'a','Try this draft →').href='#demo'
})
const R=globalThis.results,pct=n=>(n*100).toFixed(1)+'%'
$('setup').textContent='v'+R.version+' · '+R.samples+' synthetic prompts across 25 templates, plus '+R.conversations+' three-turn conversations. Exact spans and categories must both match. Scores use the shared detector in Node '+R.runtime+'.'
for(const [key,m] of Object.entries(R.methods)){
 const a=add($('scores'),'article','')
 add(a,'strong',key.toUpperCase())
 add(a,'h2',pct(m.f1))
 add(a,'p','F1 · '+pct(m.precision)+' precision · '+pct(m.recall)+' recall')
 const bar=add(a,'meter','')
 bar.value=m.f1
 bar.setAttribute('aria-label',key+' F1')
}
$('method').onchange=()=>{
 const m=R.methods[$('method').value],a=$('metrics')
 a.replaceChildren()
 add(a,'p',m.tp+' true positives · '+m.fp+' false positives · '+m.fn+' missed · '+pct(m.falseWarningRate)+' benign prompts flagged')
 for(const [key,t] of Object.entries(m.latency))add(a,'div',key+' · mean '+t.mean+' / median '+t.median+' / p95 '+t.p95+' ms')
 const d=add(a,'details','')
 add(d,'summary','Category F1 and errors')
 for(const [key,v] of Object.entries(m.by))add(d,'p',key+' · '+(v.tp+v.fn?pct(v.f1):'No positive samples'))
 add(d,'p','FP = false alarm. FN = missed. '+m.errors.join(' / '))
}
$('method').onchange()
$('compare').textContent='Independent messages caught '+R.independent.tp+' linked scenarios. Echo caught '+R.linked.tp+' of '+(R.linked.tp+R.linked.fn)+' and triggered '+R.linked.fp+' false alarms. Repeated templates make this a rule check, not a population estimate.'
