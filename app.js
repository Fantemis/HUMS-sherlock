import {listFor,summary} from './data.js?v=2';
const $=id=>document.getElementById(id);
let tab='detection', selected=new Set();
const icon=(kind)=>kind==='Stations'?'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M13 18 Q43 49 51 18 Q37 46 13 18Z M32 35v19M23 54h18M32 25l12-12M41 11l5 5"/></svg>':'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><g transform="rotate(-35 32 32)"><rect x="25" y="21" width="14" height="22" rx="3"/><path d="M6 22h15v20H6zM43 22h15v20H43zM21 32h4M39 32h4M13 22v20M50 22v20M6 32h15M43 32h15M32 21v-8M28 13h8"/></g></svg>';
function render(){
 const data=listFor(tab);
 $('detection').setAttribute('aria-selected',String(tab==='detection'));
 $('prediction').setAttribute('aria-selected',String(tab==='prediction'));
 $('cards').innerHTML=data.map(o=>'<article class="card"><div class="card-icon" style="color:'+(o.severity==='High'?'#db6060':'#d89339')+'">'+icon(o.kind)+'<input type="checkbox" aria-label="Select demonstration anomaly '+o.id+'" data-id="'+o.id+'" '+(selected.has(o.id)?'checked':'')+'></div><div class="card-details"><p class="card-title">'+o.label+' #'+o.id+'</p><p><strong class="'+o.severity.toLowerCase()+'">'+o.severity+' Criticality</strong> &nbsp;|&nbsp; DEMO</p><p>Category '+o.category+'</p><p class="gray">'+o.date+'</p></div><button class="pill manage" data-manage="'+o.id+'">Manage</button></article>').join('');
 for(const group of ['Mission','Health']){
  const s=summary(data,group);
  $(group.toLowerCase()).innerHTML='<h2><span>'+(group==='Mission'?'◈':'♥')+'</span>'+(tab==='prediction'?'Predicted':'Anomalies')+' '+group+' Status</h2><div class="status-body"><div class="counter"><span>⚠</span><div>'+s.total+' Anomalies<br>'+(tab==='prediction'?'Predictions':'Detections')+'</div></div><div class="progress">'+s.breakdown.map(b=>'<div class="progress-row"><div class="track" role="img" aria-label="'+b.high+' high, '+b.medium+' medium"><i style="width:'+b.high*10+'%"></i><i style="width:'+b.medium*10+'%"></i></div><span>'+b.kind+'</span></div>').join('')+'</div></div>';
 }
 updateSelection();
}
function updateSelection(){ $('selection').textContent=selected.size?selected.size+' demonstration card'+(selected.size===1?'':'s')+' selected':'Select a demonstration card to highlight it.';document.querySelector('.earth-wrap').style.filter=selected.size?'drop-shadow(0 0 7px #00bbdf)':'none';}
function switchTab(next){tab=next;selected.clear();render();}
$('detection').onclick=()=>switchTab('detection'); $('prediction').onclick=()=>switchTab('prediction');
$('cards').addEventListener('change',e=>{if(!e.target.matches('input[data-id]'))return; const id=Number(e.target.dataset.id); e.target.checked?selected.add(id):selected.delete(id);updateSelection();});
$('cards').addEventListener('click',e=>{const btn=e.target.closest('[data-manage]');if(!btn)return; const o=listFor(tab).find(x=>x.id===Number(btn.dataset.manage)); if(!o)return;
 $('detail-content').innerHTML='<h3>'+o.label+' #'+o.id+'</h3><table class="detail-table"><tr><th>Criticality</th><td class="'+o.severity.toLowerCase()+'">'+o.severity+'</td></tr><tr><th>Category</th><td>'+o.category+'</td></tr><tr><th>Program</th><td>DEMO</td></tr><tr><th>Date</th><td>'+o.date+'</td></tr></table><h3>Illustrative history</h3><svg class="chart" viewBox="0 0 500 150" role="img" aria-label="Fixed illustrative sample chart"><path stroke="#ffffff25" d="M30 30H480M30 70H480M30 110H480" fill="none"/><polyline points="30,97 75,85 120,90 165,60 210,70 255,46 300,67 345,45 390,82 435,53 480,65" stroke="#00bbdf" stroke-width="3" fill="none"/></svg><p class="detail-muted">Fictional display data only; no analysis, actual prediction or operational action.</p>';
 $('detail').showModal();});
function expand(which){for(const id of ['alarms','performances']){const visible=id===which&&!($(id+'-toggle').getAttribute('aria-expanded')==='true');$(id).hidden=!visible;$(id+'-toggle').setAttribute('aria-expanded',String(visible));}}
$('alarms-toggle').onclick=()=>expand('alarms');$('performances-toggle').onclick=()=>expand('performances');
$('menu').onclick=()=>$('drawer').showModal();$('notifications').onclick=()=>$('notice').showModal();
for(const id of ['detail','drawer','notice'])$('close-'+id).onclick=()=>$(id).close();
document.querySelector('[data-close]').onclick=()=>$('drawer').close();
$('drawer-perf').onclick=()=>{$('drawer').close();if($('performances').hidden)expand('performances');};
$('reset').onclick=()=>{switchTab('detection');$('alarms').hidden=false;$('alarms-toggle').setAttribute('aria-expanded','true');$('performances').hidden=true;$('performances-toggle').setAttribute('aria-expanded','false');};
render();
