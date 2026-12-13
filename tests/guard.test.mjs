import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import '../extension/engine.js'
const P=globalThis.Privora
test('span integrity, merged matches and redaction styles',()=>{
 const s='🎓 My name is Zoë. Call +1 (202) 555-0123 or mail test@example.org.'
 const hits=P.detect(s)
 assert.deepEqual(hits.map(h=>h.type),['Name','Phone','Email'])
 assert.equal(P.redact(s,hits),'🎓 My name is [NAME]. Call [PHONE] or mail [EMAIL].')
 assert.equal(P.redact('My password is test@example.org',P.detect('My password is test@example.org'),'Partial'),'My password is [CREDENTIAL]')
 assert.equal(P.detect('4242 4242 4242 4242')[0].type,'Card')
 assert.equal(P.detect('192.0.2.1')[0].type,'IP')
 assert.equal(P.detect('999.999.555.222').length,0)
 assert.equal(P.detect('My student ID is S-432')[0].type,'ID')
 assert.equal(P.detect('My password is test', 'context',['Credential']).length,0)
 assert.equal(P.detect('Discuss password reset steps').length,0)
})
test('combination logic ignores repetitions and supports counterfactuals',()=>{
 assert.equal(P.risk(['Age','Age']).score,1)
 assert.equal(P.risk(['Age','Location','Birthday']).linked,true)
 assert.equal(P.risk(['Age','Location']).linked,false)
 assert.equal(P.risk(['Credential']).score,4)
})
const code=readFileSync('extension/guard.js','utf8')
async function harness(host,settings={}){
 let listener,configure,root,attempts=0
 const events={},messages=[]
 class Element{
 children=[]
 constructor(tag){this.tag=tag}
 append(el){this.children.push(el)}
 attachShadow(){return root=new Element('shadow')}
 getClientRects(){return [1]}
 contains(e){return e===this}
 remove(){root=null}
 focus(){}
 setAttribute(){}
 querySelector(k){return this.children.find(n=>n.tag===k)}
 closest(s){return s==='form'?null:this}
 dispatchEvent(){events.input({target:this})}
 isConnected=true
 }
 class Area extends Element{
 set value(v){this.v=v}
 get value(){return this.v}
 }
 const editor=new Area(),button=new Element('button')
 editor.value='private@example.org'
 const context={Privora:P,location:{hostname:host,href:'https://'+host+'/chat/1'},window:{addEventListener:(k,f)=>events[k]=f},document:{querySelectorAll:()=>[editor],documentElement:new Element(),createElement:k=>new Element(k),querySelector:()=>button},HTMLTextAreaElement:Area,Event:class{},setInterval(){},setTimeout(fn,ms){if(ms===300)fn()},clearTimeout(){},chrome:{runtime:{onMessage:{addListener:f=>listener=f},sendMessage:async m=>{messages.push(m)}},storage:{local:{get:async()=>({settings})},onChanged:{addListener:f=>configure=f}}}}
 vm.runInNewContext(code,context)
 await new Promise(r=>setImmediate(r))
 function fire(type='keydown',extra={}){
 let blocked=false
 events[type]({type,key:'Enter',target:type==='click'?button:editor,preventDefault(){blocked=true},stopImmediatePropagation(){},...extra})
 if(!blocked)attempts++
 return blocked
 }
 button.click=()=>fire('click')
 return {fire,editor,messages,context,attempts:()=>attempts,state:(m={})=>{let data;listener(m,null,s=>data=s);return data},action:name=>root.querySelector('section').children.find(n=>n.textContent===name).onclick(),set:opts=>configure({settings:{newValue:opts}},'local')}
}
for(const host of ['chatgpt.com','gemini.google.com','claude.ai','copilot.microsoft.com','www.perplexity.ai']){
 test(host+' simulated capture and redaction',async()=>{
 const h=await harness(host,{echo:true,history:true})
 assert.equal(h.fire(),true)
 assert.equal(h.fire('click'),true)
 assert.equal(h.fire('submit'),true)
 h.action('Redact & review')
 assert.equal(h.editor.value,'[EMAIL]')
 assert.equal(h.state().redactions,1)
 assert.equal(h.fire(),false)
 assert.doesNotMatch(JSON.stringify([h.state(),h.messages]),/private@example/)
 })
}
test('one approval, stale draft, opt-in isolation and navigation',async()=>{
 const h=await harness('chatgpt.com',{echo:true,history:true})
 h.fire()
 h.editor.value='changed@example.org'
 h.action('Send anyway')
 assert.equal(h.attempts(),0)
 h.fire()
 h.action('Send anyway')
 assert.equal(h.attempts(),1)
 assert.equal(h.state().counts.Email.count,1)
 assert.doesNotMatch(JSON.stringify([h.state(),h.messages]),/changed@example/)
 h.context.location.href+='2'
 assert.equal(h.state().analyzed,0)
 assert.equal(h.fire('keydown',{shiftKey:true}),false)
 assert.equal(h.fire('keydown',{isComposing:true}),false)
 h.set({mode:'Monitor'})
 assert.equal(h.fire(),false)
 assert.equal(Object.keys(h.state().counts).length,0)
 h.set({mode:'Strict',threshold:4})
 assert.equal(h.fire(),true)
 h.set({on:false})
 assert.equal(h.fire(),false)
})
test('no extension network or draft persistence APIs',()=>{
 for(const f of ['engine','guard','graph','popup','worker']){
 const js=readFileSync('extension/'+f+'.js','utf8')
 assert.doesNotMatch(js,/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|localStorage|indexedDB|innerHTML|eval)\b/)
 if(f!=='popup')assert.doesNotMatch(js,/storage\.\w+\.set/)
 }
})
test('every local website resource, section and script hook exists',()=>{
 const html=readFileSync('index.html','utf8')
 for(const [,path] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
 if(path.startsWith('#'))assert.ok(html.includes('id="'+path.slice(1)+'"'),path)
 else if(!path.startsWith('https:'))assert.ok(readFileSync(path).length)
 }
 for(const [,id] of readFileSync('site.js','utf8').matchAll(/\$\('([^']+)'\)/g))assert.ok(html.includes('id="'+id+'"'),id)
})
test('draft alerts before sending including paste and editor replacement',async()=>{
 const h=await harness('chatgpt.com')
 const doc=h.context.document
 const visible=h.editor
 const hidden=new visible.constructor()
 hidden.value=''
 doc.querySelectorAll=selector=>{
 assert.ok(selector.includes('ProseMirror'))
 return [hidden,visible]
 }
 doc.activeElement=visible
 assert.equal(h.state().matches,1)
 h.fire('paste')
 h.action('Redact & review')
 assert.equal(visible.value,'[EMAIL]')
 visible.value='demo@example.org'
 h.fire('input')
 h.action('Cancel')
 assert.equal(h.state().analyzed,0)
 assert.equal(h.state().matches,1)
})
