{
const $=i=>document.getElementById(i);
const L=JSON.parse($('i18n').textContent);
const CAP=0.5, MAX=16;
const f=n=>L.fmt.replace('{n}',n.toFixed(1).replace('.',L.dec));
const g=n=>L.fmt.replace('{n}',n.toFixed(0));
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const on=i=>$(i)&&$(i).checked;
function calc(){
  const T=+$('tg').value, cm=on('cm'), sb=on('sb');
  const hw=cm?(sb?0.5:0.2):0;
  const wt=+$('wt').value*(1-hw);
  const cgRaw=+$('cg').value, cg=(cgRaw?Math.max(cgRaw-CAP,0):0)*(cm?0.8:1);
  const ce=on('ce')?1.05:0, bk=on('bk')?0.64:0, ds=on('ds')?0.825:0;
  const t=wt+cg+ce+bk+ds, upper=sb&&wt&&!cm;
  $('tot').textContent=(upper?L.up:'')+f(t);
  $('bar').style.width=Math.min(t/MAX*100,100)+'%';
  $('tm').style.left=(T/MAX*100)+'%';
  $('tl').style.left=(T/MAX*100)+'%';
  $('tl').textContent=L.tgt.replace('{t}',g(T));
  const rows=[wt,cg,ce,bk,ds].map((v,i)=>[L.rows[i],v]).filter(r=>r[1]>0);
  $('rows').innerHTML=rows.map(r=>'<div><span>'+esc(r[0])+'</span><b>'+esc(f(r[1]))+'</b></div>').join('');
  const vd=t>=T?(upper?L.paper:L.closes.replace('{x}',f(t-T))):L.part.replace('{p}',Math.round(t/T*100)).replace('{x}',f(T-t))+(upper?' '+L.hint:'');
  $('vd').textContent=vd.replace('{t}',g(T));
  $('wn').textContent=cm?L.cmn.replace('{p}',hw*100):'';
}
$('calc').addEventListener('input',calc);
$('calc').addEventListener('change',calc);
$('calc').addEventListener('submit',e=>e.preventDefault());
calc();
}
