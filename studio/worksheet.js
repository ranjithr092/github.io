const fmt=(x,d=2)=>x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const mins=v=>fmt(v,2)+' min';
const cuts=(n,w)=>Array.from({length:n-1},(_,i)=>(i+1)*w).join(', ')||'None';
const $=id=>document.getElementById(id);
const inputs=Array.from(document.querySelectorAll('input'));
const node=(type,text='',cls='')=>{const x=document.createElement(type);x.textContent=text;x.className=cls;return x};
function row(label,value){
 const line=node('div','','row');
 line.append(node('span',label),node('strong',value));
 return line;
}
let records=[];
function update(){
 const valid=inputs.every(i=>i.validity.valid);
 const [headline,details,bars,hint]=valid?compute(...inputs.map(i=>i.valueAsNumber)):['Check the highlighted fields',[],[],'Use the limits shown under each highlighted field.'];
 for(const field of inputs){
  field.nextElementSibling.textContent=field.validity.valid?'':field.validationMessage;
 }
 $('title').textContent=headline;
 $('details').replaceChildren(...details.map(r=>row(...r)));
 $('hint').textContent=hint;
 $('bars').replaceChildren();
 const scale=Math.max(0,...bars.map(x=>x[1]))||1;
 const results=bars.map(([k,v])=>[k,Number.isInteger(v)?String(v):fmt(v,3).replace(/0$/,'')]);
 bars.forEach(([k,v],i)=>{
   const track=node('div','','track'),bar=node('span');
   bar.style.width=100*v/scale+'%';
   track.append(bar);$('bars').append(row(...results[i]),track);
 });
 $('save').disabled=!valid;
 $('print').disabled=!valid;
 records=[['Worksheet',document.querySelector('h1').textContent],...inputs.map(i=>[i.previousElementSibling.textContent,i.value]),['Result',headline],...details,...results,['Note',hint]];
}
$('save').onclick=()=>{
 const csv=records.map(r=>r.map(c=>'"'+String(c).replaceAll('"','""')+'"').join(',')).join('\r\n');
 const link=node('a');
 link.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
 link.download=location.pathname.split('/').pop().replace('.html','.csv');
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(link.href),1500);
};
$('reset').onclick=()=>{inputs.forEach(i=>i.value=i.defaultValue);update()};
$('print').onclick=()=>window.print();
document.addEventListener('input',update);
update();