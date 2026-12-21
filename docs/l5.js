'use strict';
const $=s=>document.querySelector(s), study=window.L5;
const names={base:"固定基线",doc:"仅文档",tree:"仅行为树",full:"完整候选"},arms=Object.keys(names);
const labels={SUCCESS:"完成",INVENTORY_LOOP:"重复查库存",NEXT_TARGET_FEASIBLE_LOOP:"重复查第二件",FEASIBLE_LOOP:"重复查可抓性",UNBOUND_LOOP:"未绑定循环",OTHER_LOOP:"其他循环",OUTSIDE_WORKCELL:"越界",ENTRY_JAM:"进夹卡件",RELEASE_JAM:"释放卡件",WRONG_DELIVERY:"错交"};
const highlights=['24-11','32-11','40-09','48-09','56-12','64-09','72-08','80-09'];
const tiers=Object.keys(study.tiers);
const sign=x=>(x>0?'+':'')+(100*x).toFixed(2);
const caption={
'24-11':'两组均在交付第一件后重抓，第二件 19 号零件越界。',
'48-09':'两组的第二次取件都使旁边的 3 号件越界。完整组最后执行 PickOrExpose。',
'72-08':'两组均完成交付。完整组使用原有 PickOrExpose 成功取出第二件。',
'80-09':'两组选中的都是 19 号件，第二次抓取时 31 号件也进入目标框，判为错交。'};
const colors=['#7588a5','#6187c9','#278485','#3249be'];
$('#arms-body').innerHTML=arms.map((a,i)=>{
 const t=study.summary[a],p=(100*t.success/t.n).toFixed(1);
 return '<tr><th>'+names[a]+'</th><td><div class="lb"><span><i style="width:'+2*p+'%;background:'+colors[i]+'"></i></span><strong>'+p+'%</strong></div></td><td>'+t.success+' / 128</td><td>'+t.delivered+' / 256</td><td>'+t.statuses.DECISION_LOOP+'</td><td>'+t.calls+'</td><td>'+(t.statuses.OUTSIDE_WORKCELL||0)+' / '+t.wrong+'</td></tr>';
}).join('');
$('#contrasts').innerHTML=Object.entries(study.contrasts).map(([k,c])=>'<tr><th>'+(k==='interaction'?'文档与树的交互':k.split('-').map(x=>names[x]).join(' − '))+'</th><td>'+sign(c.delta)+'</td><td>'+c.stratified_ci95.map(sign).join(' 至 ')+'</td><td>'+(k==='interaction'?'—':c.gains+' / '+c.losses)+'</td><td>'+(k==='interaction'?'—':c.mcnemar_p<.001?'&lt; 0.001':c.mcnemar_p.toFixed(3))+'</td></tr>').join('');
function changed(r){return Number(r.full[1]==='SUCCESS')-Number(r.base[1]==='SUCCESS')}
$('#tiers').innerHTML=tiers.map(n=>{
 const t=study.tiers[n], d=study.items.filter(x=>x.n==n).map(changed);
 return '<tr><th>'+n+' 件</th>'+arms.map(a=>'<td style="background:rgba(50,73,190,'+(t[a].success*.023)+')">'+t[a].success+'</td>').join('')+'<td>+'+d.filter(x=>x===1).length+' / −'+d.filter(x=>x===-1).length+'</td></tr>';
}).join('');
let videoList=[],activeId;
const play=$('#play-both');
function replay(id){
 videoList.forEach(v=>v.pause()); activeId=id;
 const row=study.items.find(x=>x.id===id);
 document.querySelectorAll('[data-example]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.example===id));
 $('#videos').innerHTML=['base','full'].map(a=>{
  const url='media/l5/'+id+'-'+a;
  return '<figure><figcaption><strong>'+names[a]+'</strong><span>'+labels[row[a][1]]+' · 交付 '+row[a][0]+'/2 件</span></figcaption><video controls playsinline muted preload="metadata" aria-label="'+id+names[a]+'回放" poster="'+url+'.webp" src="'+url+'.mp4"></video></figure>';
 }).join('');
 $('#caption').textContent='布局 '+id+'　'+(caption[id]||'基线交付一件后反复检查第二件是否可抓。完整候选调用 GraspNextTarget，交付第二件。');
 videoList=Array.from(document.querySelectorAll('video'));
 play.textContent='同步播放';
 videoList.forEach(v=>['play','pause','ended'].forEach(k=>v.addEventListener(k,()=>{play.textContent=videoList.some(x=>!x.paused)?'全部暂停':'同步播放'})));
}
$('#piles').innerHTML=highlights.map(id=>'<button data-example="'+id+'">'+id.slice(0,2)+' 件</button>').join('');
$('#piles').onclick=e=>{if(e.target.dataset.example)replay(e.target.dataset.example)};
play.onclick=async()=>{
 if(videoList.some(x=>!x.paused)){videoList.forEach(v=>v.pause());return}
 const t=videoList.some(v=>v.ended)?0:Math.min(...videoList.map(v=>v.currentTime));
 videoList.forEach(v=>v.currentTime=t);
 try{await Promise.all(videoList.map(v=>v.play()))}catch{videoList.forEach(v=>v.pause());play.textContent='重试播放'}
};
replay('64-09');
const risks={'24-11':'重抓时 19 号目标件越界','40-05':'重抓时 826 号旁件越界','48-09':'抓取时 3 号旁件越界','80-09':'31 号旁件随目标进入目标框'};
$('#risks').innerHTML=Object.entries(risks).map(([id,msg])=>'<div><strong>'+id+'</strong><span>'+msg+'</span><button data-jump="'+id+'">'+(highlights.includes(id)?'查看回放':'查看记录')+'</button></div>').join('');
const tier=$('#tier'),filter=$('#filter');
tier.innerHTML='<option value="">全部档位</option>'+tiers.map(n=>'<option value="'+n+'">'+n+' 件</option>').join('');
filter.value='all';tier.value='';let p=0;
function fill(){
 const rows=study.items.filter(x=>(!tier.value||x.n==tier.value)&&({all:true,win:changed(x)===1,lose:changed(x)===-1,risk:x.id in risks,loop:x.full[1].endsWith('_LOOP'),used:x.full[2]>0})[filter.value]);
 const pages=Math.max(1,Math.ceil(rows.length/16));
 $('#total').textContent=rows.length+' 个布局';
 $('#pair-body').innerHTML=rows.slice(p*16,p*16+16).map(r=>'<tr><th>'+r.id+'</th>'+arms.map(a=>'<td class="'+(r[a][1]==='SUCCESS'?'ok':['OUTSIDE_WORKCELL','WRONG_DELIVERY'].includes(r[a][1])?'fail':'')+'">'+labels[r[a][1]]+' · '+r[a][0]+'/2</td>').join('')+'<td>'+r.full[2]+'</td></tr>').join('')||'<tr><td colspan="6">这个筛选条件下没有记录</td></tr>';
 $('#pos').textContent=(p+1)+' / '+pages;
 $('#prev').disabled=p===0;$('#next').disabled=p+1>=pages;
}
filter.onchange=tier.onchange=()=>{p=0;fill()};
$('#prev').onclick=()=>{p--;fill()};$('#next').onclick=()=>{p++;fill()};
$('#risks').onclick=e=>{
 const id=e.target.dataset.jump;if(!id)return;
 if(highlights.includes(id)){replay(id);$('#replay').scrollIntoView()}else{tier.value=id.slice(0,2);filter.value='risk';p=0;fill();$('#all').scrollIntoView()}
};
fill();
