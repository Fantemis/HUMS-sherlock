// Independent synthetic civil-equipment scenario. No production data or models.
export const assets = Object.freeze([
{id:'EQ-001',name:'Pompe de circulation A',type:'Pompe',zone:'Bâtiment A',health:96,usage:78,hours:1840,status:'normal',icon:'◉',history:[93,95,95,97,96,96,96]},
{id:'EQ-002',name:'Convoyeur de colis',type:'Convoyeur',zone:'Zone emballage',health:93,usage:64,hours:2110,status:'normal',icon:'▱',history:[94,96,95,94,93,94,93]},
{id:'EQ-003',name:'Ventilation atelier',type:'Ventilation',zone:'Bâtiment B',health:78,usage:88,hours:2480,status:'watch',icon:'✳',history:[88,86,85,84,83,80,78]},
{id:'EQ-004',name:'Unité de refroidissement',type:'Refroidissement',zone:'Local technique',health:61,usage:72,hours:2910,status:'attention',icon:'❄',history:[80,77,74,72,69,65,61]},
{id:'EQ-005',name:'Moteur de mélange',type:'Moteur',zone:'Zone production',health:97,usage:55,hours:1490,status:'normal',icon:'◈',history:[94,95,96,96,97,96,97]},
{id:'EQ-006',name:'Unité de filtration',type:'Filtration',zone:'Bâtiment A',health:87,usage:61,hours:1900,status:'normal',icon:'▦',history:[89,90,88,89,87,87,87]},
{id:'EQ-007',name:'Monte-charge atelier',type:'Logistique',zone:'Zone logistique',health:76,usage:81,hours:2770,status:'watch',icon:'⇅',history:[84,83,82,80,79,79,76]},
{id:'EQ-008',name:'Compresseur d’air',type:'Compresseur',zone:'Local technique',health:95,usage:69,hours:1270,status:'normal',icon:'◌',history:[92,92,93,94,94,95,95]}
].map(Object.freeze));
export const events = Object.freeze([
{id:'EV-104',asset:'EQ-004',status:'attention',title:'Indice illustratif en baisse',description:'La série synthétique montre une variation marquée dans le scénario de démonstration.',time:'Aujourd’hui, 08:15'},
{id:'EV-103',asset:'EQ-003',status:'watch',title:'Variation de l’indicateur de santé',description:'Événement simulé à examiner dans le journal.',time:'Aujourd’hui, 07:40'},
{id:'EV-102',asset:'EQ-007',status:'watch',title:'Observation enregistrée',description:'Une observation fictive a été ajoutée au suivi.',time:'Hier, 16:20'},
{id:'EV-101',asset:'EQ-001',status:'normal',title:'Relevé de démonstration terminé',description:'Le scénario affiche un état stable.',time:'Hier, 09:00'}
].map(Object.freeze));
export const label = Object.freeze({normal:'Stable',watch:'À surveiller',attention:'À examiner'});
export function summary(items=assets){return {count:items.length,average:items.length?Math.round(items.reduce((s,a)=>s+a.health,0)/items.length):0,normal:items.filter(a=>a.status==='normal').length,watch:items.filter(a=>a.status==='watch').length,attention:items.filter(a=>a.status==='attention').length,usage:items.length?Math.round(items.reduce((s,a)=>s+a.usage,0)/items.length):0}}
export function searchAssets(query='',status='all'){const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const term=norm(query.trim());return assets.filter(a=>(status==='all'||a.status===status)&&norm([a.name,a.id,a.zone,a.type].join(' ')).includes(term));}
export function eventList(read,filter='all'){return events.filter(e=>filter==='all'||(filter==='read'?read.has(e.id):!read.has(e.id)));}
export function periodSeries(period){const daily=Array.from({length:7},(_,i)=>Math.round(assets.reduce((s,a)=>s+a.history[i],0)/assets.length));if(period===24)return [87,87,86,87,86,85,daily.at(-1)];if(period===30)return [95,94,93,92,91,89,daily.at(-1)];return daily;}
export function csv(items=assets){const cell=v=>'"'+String(v).replaceAll('"','""')+'"';return [['Identifiant','Nom','Type','Zone','Indice fictif','Usage fictif (%)','Heures fictives','État'],...items.map(a=>[a.id,a.name,a.type,a.zone,a.health,a.usage,a.hours,label[a.status]])].map(r=>r.map(cell).join(';')).join('\r\n');}
