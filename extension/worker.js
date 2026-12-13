chrome.runtime.onInstalled.addListener(()=>chrome.action.setBadgeBackgroundColor({color:'#135f65'}))
chrome.runtime.onMessage.addListener((msg,sender)=>{
  if(sender.tab && msg.badge!==undefined) chrome.action.setBadgeText({tabId:sender.tab.id,text:msg.badge?'!':''})
})
