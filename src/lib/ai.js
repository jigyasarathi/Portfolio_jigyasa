import {esc} from './html.js';

const toHtml=t=>'<div class="bot" style="white-space:pre-line">'+esc(t.replace(/\*\*/g,''))
  .replace(/https?:\/\/[^\s<>()]+[^\s<>().,;]/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`)+'</div>';

// Returns null when the model can't answer, so the built-in replies take over.
export async function askAI(messages){
  try{
    const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages}),signal:AbortSignal.timeout(15000)});
    if(!r.ok){console.warn('AI unavailable:',r.status,await r.text());return null}
    const {text}=await r.json();
    return text?{text,html:toHtml(text)}:null;
  }catch{return null}
}
