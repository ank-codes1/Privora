// Shared by the demo, content script and Node benchmark. Offsets are UTF-16.
globalThis.Privora = (() => {
  const levels = ['Clear','Contextual','Medium','High','Critical']
  const groups = [[],['Name','Age','Location','School','Employer','Occupation'],['Email','Phone','Address','Birthday','IP'],['ID','Passport','Account'],['Card','IBAN','Credential']]
  const categories = groups.flat()
  const severity = k => groups.findIndex(g=>g.includes(k))
  const luhn = n => [...n].reverse().reduce((s,d,i)=>s+(i%2?d*2-(d>4?9:0):+d),0)%10===0 && !/^(\d)\1+$/.test(n)
  function iban(n) {
    let r=0
    for(const c of n.slice(4)+n.slice(0,4)) r=(r*(/[A-Z]/.test(c)?100:10)+parseInt(c,36))%97
    return r===1
  }
  const patterns = [
    ['Email',/(?<![\p{L}\d._%+-])[\p{L}\d._%+-]+@[\p{L}\d.-]+\.[\p{L}]{2,}/gu,'Address with a domain suffix'],
    ['IP',/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,'IPv4 octets',s=>s.split('.').every(x=>+x<256)],
    ['Card',/(?<!\d)\d(?:[ -]?\d){12,18}(?!\d)/g,'Payment number shape',s=>luhn(s.replace(/\D/g,''))],
    ['IBAN',/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]){11,30}\b/g,'International account structure',s=>iban(s.replaceAll(' ',''))],
    ['Phone',/(?<![\w.])(?:\+\d|\(\d|\d)(?:[ ()-]{0,3}\d){7,14}(?![\w.]?\d)/g,'Telephone digit grouping',s=>!/^(\d{4}-\d\d-\d\d|\d{8,9})$/.test(s)],
    ['ID',/\b(?:784-\d{4}-\d{7}-\d|\d{3}-\d{2}-\d{4})\b/g,'National identifier format'],
    ['Credential',/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]*PRIVATE KEY-----|$)|\b(?:sk-|gh[pousr]_|github_pat_|AKIA|AIza|Bearer\s+|eyJ)[\w./+=-]{12,}/gi,'Secret prefix or key block']
  ]
  const cues = {
    Name:'my name is|i am called', Age:'my age is|i am|i[’\']m',
    Location:'i live in|my city is|i am from|i live at', School:'i study at|my school is|i attend',
    Employer:'i work at|i work for',Occupation:'i work as|my job is',
    Address:'(?:my )?(?:home |street )?address', Birthday:'(?:my )?(?:birthday|date of birth|dob)',
    Account:'(?:my )?(?:bank )?account (?:number|no)',
    Passport:'(?:my )?passport(?: number| no)?',
    ID:'(?:my )?(?:student|employee|national|school|emirates|tax) (?:id|number)(?: number)?',
    Credential:'(?:my )?(?:password|passcode|api[ _-]?key|access token|secret key|pwd)'
  }
  const contexts=Object.entries(cues).map(([k,c])=>[k,new RegExp(
    '\\b(?:'+c+')\\s*(?:is\\b|[:=])?\\s*'+(k==='Age'?'((?:in my (?:early |late |mid-?)?)?\\d{1,3}(?:s|[-–]\\d{1,3}| years? old)?)\\b':
    k==='Credential'?'([^\\n;]{1,256})':k==='Address'?'([^\\n;.!?]{2,140})':
    '([^\\n,;.!?]{1,90}?)(?=\\s+(?:and|but|with|my|please)\\b|[\\n,;.!?]|$)'),'gi')])
  function detect(raw, mode='context', disabled=[]) {
    const text=raw.replace(/[\u00a0\t]/g,' ').replace(/[０-９]/g,x=>String(x.charCodeAt(0)-65296))
    const hits=[]
    function add(type,start,value,method,reason){
      if(!disabled.includes(type)&&value.trim())hits.push({type,start,end:start+value.trimEnd().length,method,reason,severity:severity(type)})
    }
    for(const [k,re,why,test] of patterns)for(const m of text.matchAll(re)){
      if(mode!=='regex'&&test&&!test(m[0]))continue
      if(k==='Phone'&&mode==='context'&&/(?:order|invoice|tracking) (?:number|id)[: ]*$/i.test(text.slice(Math.max(0,m.index-32),m.index)))continue
      add(k,m.index,m[0],mode!=='regex'&&test?'Validated':'Pattern',why)
    }
    if(mode==='context')for(const [k,re] of contexts)for(const m of text.matchAll(re)){
      const v=m[1]
      if(k==='Credential'&&/^(?:reset|manager|security|policy|requirements|tips|strength|protection)\b/i.test(v)&&!/[=:]|\bis\b/i.test(m[0].slice(0,-v.length)))continue
      if(k==='School'&&/^(closed|open|cancelled|online)\b/i.test(v))continue
      if(/^\s*(?:is|example|unknown|none|what|not|forgotten|important|safe|private|protected|reset)\s*$/i.test(v))continue
      add(k,m.index+m[0].length-v.length,v,'Context','Disclosure cue before a possible '+k.toLowerCase())
    }
    const out=[]
    for(const h of hits.sort((a,b)=>a.start-b.start||b.severity-a.severity)){
      const p=out.at(-1)
      if(!p||p.end<=h.start)out.push(h)
      else {
        if(h.severity>p.severity||h.severity===p.severity&&h.method==='Context')Object.assign(p,{...h,start:p.start,end:Math.max(p.end,h.end)})
        else p.end=Math.max(p.end,h.end)
      }
    }
    return out
  }
  function redact(text,hits,style='Semantic'){
    for(const h of [...hits].reverse()){
      const tag=style==='Full'?'[REDACTED]':style==='Partial'&&h.severity<4&&h.end-h.start>5?'••••'+text.slice(h.end-2,h.end):'['+h.type.toUpperCase()+']'
      text=text.slice(0,h.start)+tag+text.slice(h.end)
    }
    return text
  }
  const rules=[['Age','School','Birthday'],['Age','Location','Birthday'],['Name','School','Location'],['Name','Employer','Location']]
  function risk(types){
    const unique=[...new Set(types)], combo=rules.find(r=>r.every(k=>unique.includes(k)))
    const score=Math.max(0,...unique.map(severity),combo?3:unique.length>=2?2:0)
    return {score,label:levels[score],why:combo?'Linked attributes: '+combo.join(' + '):unique.length>1?'Multiple distinct categories. Highest severity sets a floor.':'Highest individual severity',linked:!!combo}
  }
  const defaults={on:true,mode:'Protect',threshold:1,style:'Semantic',echo:false,history:false,minutes:30,live:true,disabled:[],sites:[]}
  return {detect,redact,risk,levels,categories,severity,defaults,rules}
})()
