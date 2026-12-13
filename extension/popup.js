(async()=>{
 const $=id=>document.getElementById(id),P=Privora
 const url=new URL(location.href)
 const dashboard=url.searchParams.has('tab')
 const tab=dashboard?Number(url.searchParams.get('tab')):(await chrome.tabs.query({active:true,currentWindow:true}))[0]?.id
 if(dashboard){document.body.className='dashboard';$('open').hidden=true}
 const ask=msg=>chrome.tabs.sendMessage(tab,msg).catch(()=>null)
 const cfg={...P.defaults,...(await chrome.storage.local.get('settings')).settings}
 async function refresh(){
 const s=await ask({})||{}
 $('status').textContent=s.platform?s.platform+' · '+(s.ready?'Composer found':'No composer found')+' · experimental adapter':'Open a supported chat and reload it to activate Privora.'
 if(s.ready)$('status').textContent+=' · '+(!s.enabled?'Protection disabled':!s.live?'Draft alerts off':s.matches+' matches in current draft'+(s.matches&&s.score<s.threshold?' (below threshold)':''))
 $('level').textContent=!cfg.on||cfg.sites.includes(s.host)?'Protection off':cfg.echo?'Exposure · '+P.risk(Object.keys(s.counts||{})).label:cfg.mode+' mode · Echo off'
 $('stats').textContent=(s.analyzed||0)+' analyzed · '+(s.warnings||0)+' warnings · '+(s.redactions||0)+' redactions'
 drawGraph($('graph'),s.counts||{})
 $('methods').textContent=Object.entries(s.counts||{}).map(([k,v])=>k+' × '+v.count+' / '+v.method).join(' • ')
 $('events').replaceChildren()
 for(const item of s.events||[]){
 const a=document.createElement('article')
 a.textContent=new Date(item.time).toLocaleTimeString()+' · '+item.event
 $('events').append(a)
 }
 if(!s.events?.length)$('events').textContent=cfg.history?'No recorded activity.':'Enable activity history in Settings.'
 }
 function select(i){
 document.querySelectorAll('section').forEach((n,j)=>n.hidden=i!==j)
 document.querySelectorAll('nav button').forEach((n,j)=>n.classList.toggle('selected',i===j))
 refresh()
 }
 document.querySelectorAll('nav button').forEach((n,i)=>n.onclick=()=>select(i))
 select(dashboard?1:0)
 function field(key,label,options,item){
 const l=document.createElement('label')
 l.append(label+' ')
 const input=document.createElement(options?'select':'input')
 if(options){
 for(const v of options)input.add(new Option(key==='threshold'?P.levels[v]:v,v))
 input.value=cfg[key]
 }else{input.type='checkbox';input.checked=item?!cfg[key].includes(item):cfg[key]}
 input.onchange=async()=>{
 cfg[key]=item?input.checked?cfg[key].filter(v=>v!==item):[...cfg[key],item]:options?typeof cfg[key]==='number'?+input.value:input.value:input.checked
 await chrome.storage.local.set({settings:cfg})
 $('feedback').textContent='Saved locally.'
 setTimeout(refresh,100)
 }
 l.append(input)
 $(key==='on'?'toggle':'prefs').append(l)
 }
 field('on','Protection')
 field('mode','Mode',['Monitor','Protect','Strict'])
 field('threshold','Warn from',[1,2,3,4])
 field('style','Replacement',['Semantic','Full','Partial'])
 field('live','Show draft warnings')
 field('echo','Enable cumulative analysis')
 field('history','Keep activity history')
 field('minutes','Clear after idle minutes',[5,15,30,60])
 for(const site of chrome.runtime.getManifest().content_scripts[0].matches)field('sites',new URL(site).hostname,null,new URL(site).hostname)
 for(const k of P.categories)field('disabled',k,null,k)
 $('open').onclick=()=>chrome.tabs.create({url:chrome.runtime.getURL('popup.html?tab='+tab)})
 $('clear').onclick=async()=>{await ask({clear:true});await refresh();$('feedback').textContent='Session cleared.'}
 $('reset').onclick=$('wipe').onclick=async()=>{
 await chrome.storage.local.clear()
 await chrome.storage.local.set({settings:P.defaults})
 location.reload()
 }
})()
