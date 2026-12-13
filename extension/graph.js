globalThis.drawGraph=function(target,counts){
 const keys=Object.keys(counts),P=Privora
 target.replaceChildren()
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 400 340')
 target.append(svg)
 function shape(parent,name,attrs,caption=''){
 const item=document.createElementNS(svg.namespaceURI,name)
 for(const [k,v] of Object.entries(attrs))item.setAttribute(k,v)
 item.textContent=caption
 parent.append(item)
 return item
 }
 const info=document.createElement('p')
 info.role='status'
 target.append(info)
 info.textContent=keys.length?P.risk(keys).why+' Select a node to simulate removing it.':'No linked categories yet.'
 const points=keys.map((k,i)=>[200+150*Math.sin(i*6.283/keys.length),170-132*Math.cos(i*6.283/keys.length)])
 for(const [x,y] of points)shape(svg,'line',{x1:200,y1:170,x2:x,y2:y,stroke:'#38bdf8','stroke-dasharray':'4 5'})
 shape(svg,'circle',{cx:200,cy:170,r:58,fill:'#104140',stroke:'#5eead4'})
 shape(svg,'text',{x:200,y:174,'text-anchor':'middle'},P.risk(keys).label)
 keys.forEach((k,i)=>{
 const [x,y]=points[i],n=counts[k],g=shape(svg,'g',{role:'button',tabindex:0,'aria-label':k})
 const explain=k+' × '+n.count+' · '+P.levels[P.severity(k)]+' · '+n.method+' · '+n.reason+(n.time?' · '+new Date(n.time).toLocaleTimeString():'')+'. Without '+k+': '+P.risk(keys.filter(v=>v!==k)).label
 shape(g,'title',{},explain)
 shape(g,'circle',{cx:x,cy:y,r:21+P.severity(k)*3,fill:'#132940',stroke:P.severity(k)>2?'#f59e0b':'#38bdf8'})
 shape(g,'text',{x,y:y+5,'text-anchor':'middle'},k)
 g.onclick=g.onfocus=()=>info.textContent=explain
 g.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')g.onclick()}
 })
}
