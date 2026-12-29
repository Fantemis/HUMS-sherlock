// Fixed fictional examples. No live telemetry, coordinates, predictions or operational functions.
export const observations = Object.freeze([
 {id:101,group:'Mission',label:'Payload Mission',severity:'High',category:'A',date:'12/06/2024 - 10:15:32',kind:'Payloads'},
 {id:102,group:'Health',label:'Satellite Health',severity:'Medium',category:'B',date:'12/06/2024 - 09:44:12',kind:'Payloads'},
 {id:103,group:'Mission',label:'Station Mission',severity:'Medium',category:'C',date:'12/06/2024 - 09:25:08',kind:'Stations'},
 {id:104,group:'Health',label:'Station Health',severity:'High',category:'A',date:'12/06/2024 - 08:32:18',kind:'Stations'},
 {id:105,group:'Mission',label:'Demo Link',severity:'Medium',category:'B',date:'11/06/2024 - 18:20:00',kind:'Links'},
 {id:106,group:'Health',label:'Satellite Health',severity:'Medium',category:'C',date:'11/06/2024 - 15:10:24',kind:'Payloads'}
].map(Object.freeze));
export const examples = Object.freeze([
 {id:201,group:'Mission',label:'Payload Mission',severity:'Medium',category:'A',date:'13/06/2024 - 14:10:00',kind:'Payloads'},
 {id:202,group:'Health',label:'Station Health',severity:'High',category:'B',date:'13/06/2024 - 16:15:00',kind:'Stations'},
 {id:203,group:'Health',label:'Demo Link',severity:'Medium',category:'C',date:'14/06/2024 - 08:00:00',kind:'Links'}
].map(Object.freeze));
export const listFor = tab => tab==='prediction'? examples : observations;
export function summary(data,group){
 const subset=data.filter(x=>x.group===group);
 return {total:subset.length, breakdown:['Payloads','Links','Stations'].map(kind=>({kind,high:subset.filter(x=>x.kind===kind&&x.severity==='High').length,medium:subset.filter(x=>x.kind===kind&&x.severity==='Medium').length}))}
}
