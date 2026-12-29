'use strict';
const {levels,tiers,cases,heroKey,models,usage} = window.ATLAS;
const diag=window.DIAGNOSTICS;
const compactCases=window.COMPACT || {};
const hero=cases[heroKey], trials=Object.values(cases);
const format=n=>Number(n).toLocaleString('en-US');
const count=(rows,field)=>rows.reduce((sum,x)=>sum+(x[field]||0),0);
const complete=trials.filter(c=>c.success).length;
const terms=trials.filter(c=>c.auditOk);
const noVideo=trials.filter(c=>!c.available).length;
const mediaOnly=trials.filter(c=>c.media==='orbit').length;
const $ = (selector, parent=document) => parent.querySelector(selector);
const $$ = (selector, parent=document) => [...parent.querySelectorAll(selector)];
const page = $('#content'), modal = $('#modal');
const names=['按型号取件','按颜色筛选','按初始位置选择','提取被压零件','同型号多件取出','双重遮挡下取件','先交付再移障','三阶段顺序取件'];
const tips=[
  '只限定型号，任意一件 19 号零件均可交付。',
  '同时核对型号和颜色，排除其他颜色的 16 号零件。',
  '以初次观察时的位置为准。即使移障后位置变化，也要保持目标身份。',
  '识别起初被压住的银色 14 号零件，移开遮挡物后再次核对身份。',
  '需要交付两件不同的 19 号零件，同一实例只计一次。',
  '橙色 13 号零件受两件物体遮挡。每次移障后都要重新检查可抓取空间。',
  '先完成黄色件的交付，再清理遮挡并取出橙色件，两次交付顺序固定。',
  '依次交付蓝色、银色和橙色目标。跨阶段持续跟踪起初被遮挡的实例。'
];
const icons={
  search:'<circle cx="10.6" cy="10.6" r="6.9"/><path d="m16 16 5 5"/>',
  right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  arrow:'<path d="m7 17 10-10M6 7h11v11"/>',
  left:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
  play:'<path d="M6 4.5v15L19 12z" fill="currentColor"/>',
  pause:'<path d="M6 4.8h3.5v14.4H6zm8.5 0H18v14.4h-3.5z" fill="currentColor"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
  shrink:'<path d="M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
  language:'<path d="M6 4h12q3 0 3 3v8q0 3-3 3h-8l-6 3v-4q-1-1-1-3V7q0-3 3-3Z"/><path d="M8 9h8m-8 4h5"/>',
  pile:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  film:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-4v12l-6-4"/>',
  check:'<path d="m4 12 5 5 11-11"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',
  wide:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 12h14m-3-3 3 3-3 3M8 9l-3 3 3 3"/>',
  back:'<path d="M20 12H4m7 7-7-7 7-7"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>'
};
function icon(key,sz=19) {
  return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
}
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const pct = val => (100*val).toFixed(1)+'%';
const time = sec => Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0');
const tag = (s,kind='')=>'<span class="tag '+kind+'">'+s+'</span>';
const href = (l,n,mode='task')=>'#/'+mode+'/'+l+'/'+n;
const intro = text => '<div class="eyebrow"><b></b>'+text+'</div>';
const totalMotion = Object.values(cases).filter(c=>c.actions.length).length;
const labels={api_pause:'suspended',
  decision_loop:'cycle',success:'done',model_stop:'stop',verified_absent:'stop',clarification:'ask',
  physical_stop:'out',api_error:'error',model_output_error:'error',invalid_program:'error',
  system_error:'error',audit_error:'error',parse_error:'error',no_receipt:'error',
  incomplete:'idle',pending:'idle'
};
const legendNames={cycle:'决策循环',done:'已完成',stop:'模型停止搜索',ask:'请求澄清',out:'物理终止',error:'异常或未核验',idle:'未结束'};
function state(c) {
  return [labels[c.stopType]||'idle',c.stopLabel];
}
function result(c) {
  const [key,label]=state(c);
  return '<span class="result '+key+'"><b></b>'+label+'</span>';
}
let mode='task', rate=1, expanded=false, homeY=0;
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function player(key,c,home=false) {
  const film=Boolean(c?.actions.length);
  const badge=film?'仿真轨迹回放':'场景环视 · 未执行动作';
  const caption=home?(archiveReel?'历史合辑':'冻结版 V1 动作选段'):names[c.level-1]+'，'+c.n+' 件，'+badge;
  return `<div class="player ${home?'hero-player':''}">
    <video playsinline muted ${home?'loop':''} preload="metadata" poster="media/${key}.webp" aria-label="${caption}" src="media/${key}.mp4"></video>
    ${home?`<a href="#/task/3/24" class="video-label">${icon('film',16)}<span>24 件 · 仿真片段</span>${icon('arrow',15)}</a>`:
      `<span class="video-label">${icon(film?'film':'pile',16)}${badge}</span>`}
    <button class="center-play" aria-label="播放视频" data-do="pause">${icon('play',28)}</button>
    <div class="movie-ui">
      <div class="bar">
        <button data-do="pause" class="toggle" aria-label="播放视频">${icon('play',18)}</button>
        <div class="step-caption"></div>
        <span class="clock">0:00</span>
        ${home?'':'<button data-do="speed" title="切换播放速度" aria-label="切换播放速度" class="speed">'+rate+'×</button>'}
        <button class="expand" data-do="expand" aria-label="全屏播放" title="全屏播放">${icon('expand',22)}</button>
      </div>
      <input type="range" aria-label="视频进度" value="0" min="0" max="1000" step="1">
    </div>
    <div class="play-error" hidden>视频加载失败。请检查网络或尝试直接打开。 <a href="media/${key}.mp4">直接打开视频</a></div>
  </div>`;
}
function initPlayer(c,home=false) {
  const box=$('.player'), v=$('video',box), seek=$('input',box);
  const steps=(c?.actions||[]).map((a,i)=>c.actions.slice(0,i).reduce((s,x)=>s+x.frames/30,0));
  const rows=$$('.chapter');
  let lastClip=-1;
  function updateReel(seconds){
    const {keys,shotSeconds}=archiveReel?window.REEL:window.V1_REEL;
    const idx=Math.min(keys.length-1,Math.floor(seconds/shotSeconds));
    if(idx===lastClip)return;
    lastClip=idx;
    const x=(archiveReel?cases:pilot.cases)[keys[idx]];
    const label=$('.video-label',box);
    label.href=archiveReel?href(x.level,x.n):vLink(x);
    label.title='查看本段任务 · '+levels[x.level-1].instruction;
    $('span',label).textContent=x.n+' 件 · '+(x.actions.length?'仿真片段':'场景环视');
    $('.step-caption',box).textContent='L'+x.level+'　'+names[x.level-1];
  }
  const update=()=>{
    if(!isFinite(v.duration))return;
    const fraction=v.currentTime/v.duration;
    seek.value=Math.round(fraction*1000);
    seek.style.setProperty('--fill',fraction*100+'%');
    $('.clock',box).textContent=time(v.currentTime)+' / '+time(v.duration);
    if(home)return updateReel(v.currentTime);
    const active=Math.max(0,steps.filter(s=>s<=v.currentTime+.001).length-1);
    const act=c.actions[active];
    const label=act?(active+1)+' / '+steps.length+'　'+act.name+' · '+act.object:'仅改变观察视角';
    $('.step-caption',box).textContent=label;
    rows.forEach((el,i)=>el.classList.toggle('active',i===active));
  };
  function play(){v.play().catch(()=>{if(v.isConnected)showState();});}
  function toggle(){if(v.paused)play();else v.pause();}
  function showState(){
    box.classList.toggle('paused',v.paused);
    const btn=$('.toggle',box);
    btn.innerHTML=icon(v.paused?'play':'pause',18);
    btn.title=v.paused?'播放':'暂停';
    btn.setAttribute('aria-label',btn.title);
  }
  function full(){
    if(document.fullscreenElement)document.exitFullscreen();
    else if(box.requestFullscreen)box.requestFullscreen().catch(()=>{v.controls=true;});
    else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();
    else v.controls=true;
  }
  v.muted=true;
  v.playbackRate=home?1:rate;
  v.onloadedmetadata=v.ontimeupdate=v.onseeked=update;
  v.onpause=v.onplay=v.onended=showState;
  v.onclick=toggle;
  v.onerror=()=>{$('.play-error',box).hidden=false;};
  if(v.error)v.onerror();
  $$('[data-do="pause"]',box).forEach(btn=>btn.onclick=toggle);
  $('.expand',box).onclick=full;
  box.onfullscreenchange=()=>{
    const b=$('.expand',box), active=Boolean(document.fullscreenElement);
    b.title=active?'退出全屏':'全屏播放';
    b.setAttribute('aria-label',b.title);
    b.innerHTML=icon(active?'shrink':'expand',22);
  };
  if(!home){
    $('.speed',box).onclick=e=>{
      const options=[.5,1,1.5,2];
      rate=options[(options.indexOf(rate)+1)%options.length];
      v.playbackRate=rate;
      e.currentTarget.textContent=rate+'×';
    };
    rows.forEach((btn,i)=>btn.onclick=()=>{
      v.currentTime=steps[i];play();
      if(box.getBoundingClientRect().top<0)box.scrollIntoView({block:'center'});
    });
  }
  seek.oninput=()=>{if(v.duration)v.currentTime=Number(seek.value)/1000*v.duration; update();};
  if(home){
    updateReel(0);
    if(v.requestVideoFrameCallback){
      const frame=(_,m)=>{
        if(!v.isConnected)return;
        updateReel(m.mediaTime);
        v.requestVideoFrameCallback(frame);
      };
      v.requestVideoFrameCallback(frame);
    }
  }
  showState();update();
  if(!reduceMotion)play();
}
function home(){
  document.title='Harness RSI · 长程遮挡抓取研究';
  page.innerHTML=`<section class="research-update"><div class="research-update-grid"><div><div class="ey">最新复核 · E19–E123</div><h2>指定后件通路已复验，整单控制尚未晋级</h2><p>E116 与 E118 在预选首件分歧布局中分别得到 +58.00 和 +58.33 个百分点的指定通路净效应。E123 联合恢复在主层合规 57/64，串联对照 53/64；差值区间包含零，且比旧联合多一单滑移。跨型号检索 E120 也未改善首动交付。研究已暂停，全部结论仅限仿真。</p><p><a href="progress.html#replays">观看四段配对回放与查看完整结果 →</a></p></div><div><video controls playsinline preload="none" poster="replays/e118-choice.webp" aria-label="E118 前瞻首选与原余量首选的配对仿真回放"><source src="replays/e118-choice.mp4" type="video/mp4"></video><p class="video-note">E118 同布局双组回放 · 封存运动数据离线渲染 · 静音、约三倍速</p></div></div></section><div class="story"><div class="leadbox"><div><div class="ey">HARNESS RSI　 /　 长程遮挡抓取</div><h1>抓到第一件之后，<br>如何完成整单？</h1><p>机械臂要从杂乱料箱中连续取出两件同型号零件。第一抓可能挡住下一件，也可能为它腾出空间。我们检验了提前预测后续结果，能否让机器人完成更多订单。</p></div>
 <div class="plot"><div class="ey">E11　 /　 100 对新布局 · 整单通过率</div><div class="pair">前瞻排序 L <strong>42%</strong></div><div class="bar"><i style="width:42%"></i></div><div class="pair">固定策略 Q（试规划与失败记忆）<strong>43%</strong></div><div class="bar"><i style="width:43%;background:#b4cafa"></i></div><small>差值 −1 个百分点，95% 区间 −8 至 +5。<br>尚无证据表明前瞻排序能稳定提高整单通过率。</small></div></div>
 <h2>三项方法分别解决什么问题？</h2><div class="paths"><div class="path"><div class="ey">01　反事实失败归因</div><h3>第二件没抓到，错在哪一步？</h3><p>从同一布局重放，分别更换首件目标和交付后的移障顺序，区分前序选择与后续恢复的影响。</p><div class="proof"><strong>29 对同状态分支，成败均未改变</strong>只在一个开发布局观察到更换首件选择救回整单。</div><div class="links"><a href="experiments/e7-gpu-03/">E7 分支实验 ↗</a></div></div><div class="path"><div class="ey">02　前瞻式抓取规划</div><h3>先抓哪件，更有利于完成整单？</h3><p>用两种首选产生的后续结果训练评分器，再与只看当前可抓性的规则、固定策略和丢弃评分的对照比较。</p><div class="proof"><strong>优先选中被拒目标的次数从 8 降至 0</strong>仅在两个候选都可行时改选。32 对补测中，修正版与固定策略各完成 14 单。排序改善未带来明确整单收益。</div><div class="links"><a href="experiments/e8-gpu-03/">E8 排序消融 ↗</a><a href="experiments/e11-gpu-03/">E11 独立复验 ↗</a></div></div><div class="path"><div class="ey">03　风险感知技能演化</div><h3>失败经验能否变成更好的技能？</h3><p>让学生模型修改恢复时机与风险判断，对照独立修订和联合修订。再比较继承父版与每轮重新搜索。</p><div class="proof"><strong>3 轮提案，0 / 6 获接纳</strong>六次都提出相同参数。保留版本没有变化，尚不能证明持续进化。</div><div class="links"><a href="experiments/e9-gpu-03/">E9 解耦对照 ↗</a><a href="experiments/e10-gpu-03/">E10 演化曲线 ↗</a></div></div></div><p class="limit"><b>验证边界　</b>以上均为仿真结果。换用仿真 RGB-D 图像后，两种策略各完成 0/6 单，深度校正后各完成 1/6 单。真机尚未验证。</p></div><details class="history"><summary>实验档案 · 全部轮次、历史对照与数据下载</summary>
  <a href="experiments/e123-joint-recovery/" class="l5promo"><b>E123 · 风险检查与恢复联合对照</b><span>合规整单 · 96 个样本/组 · 未晋升</span></a>
  <a href="experiments/e120-cross-cad-retrieval/" class="l5promo"><b>E120 · 跨型号经验检索</b><span>合规整单 · 48 个样本/组 · 未晋升</span></a>
  <a href="experiments/e118-conditional-replication/" class="l5promo"><b>E118 · 指定后件通路独立复验</b><span>合规整单 · 46 个样本/组 · 仅限仿真</span></a>
  <a href="experiments/e116-conditional-access/" class="l5promo"><b>E116 · 指定后件通路首次确认</b><span>合规整单 · 50 个样本/组 · 仅限仿真</span></a>
  <a href="experiments/e18-gpu-06/" class="l5promo"><b>E18 · 重复规划与移障可行性</b><span>双目标合规整单 · 128 个样本/组 · 未晋升</span></a>
  <a href="experiments/e17-gpu-05/" class="l5promo"><b>E17 · 双目标取件的调用预算与目标重新绑定</b><span>固定程序合规整单 · 96 个样本/组 · 未晋升</span></a>
  <a href="experiments/e12-e16-gpu-04/" class="l5promo"><b>E12–E16 · 双目标取件的恢复、技能修订与独立盲测</b><span>配对仿真整单验收 · 256 个样本/组 · 未晋升</span></a>
  <a href="experiments/e8-gpu-03/" class="l5promo"><b>E8 · 前瞻式抓取规划的独立检验</b><span>配对仿真整单验收 · 20 个样本/组 · 未晋升</span></a>
  <a href="experiments/e10-gpu-03/" class="l5promo"><b>E10 · 多轮技能修订的继承与重启对照</b><span>配对仿真整单验收 · 16 个样本/组 · 未晋升</span></a>
  <a href="experiments/e7-gpu-03/" class="l5promo"><b>E7 · 首件选择与交付后恢复的分支实验</b><span>配对仿真整单验收 · 12 个样本/组 · 诊断实验</span></a>
  <a href="experiments/e11-gpu-03/" class="l5promo"><b>E11 · 独立复验、密度迁移与仿真视觉闭环</b><span>配对仿真整单验收 · 24 个样本/组 · 仅限仿真</span></a>
  <a href="experiments/e9-gpu-03/" class="l5promo"><b>E9 · 恢复技能与风险判断的独立和联合修订</b><span>配对仿真整单验收 · 16 个样本/组 · 未晋升</span></a>
  <a href="experiments/replica-gpu-02/" class="l5promo"><b>Replica 02 同型抓取的失败记忆与试规划复验</b><span>配对仿真整单安全完成 · 64 个样本/组 · 未晋升</span></a>
  <a href="experiments/confirm-gpu-02/" class="l5promo"><b>Confirm 02 复位重叠故障与四组完整计分</b><span>物理复位故障归档 · 64 个样本/组 · 诊断实验</span></a>
  <a href="experiments/route-gpu-02/" class="l5promo"><b>Route 02 同型号试规划与移障选择（已撤回性能结论）</b><span>物理复位故障归档 · 64 个样本/组 · 未晋升</span></a>
  <a href="experiments/vision-gpu-02/" class="l5promo"><b>Vision 02 深度校正与闭环交付</b><span>仿真图像与执行对照 · 6 个样本/组 · 未晋升</span></a>
  <a href="experiments/e6-gpu-01/" class="l5promo"><b>E6 仿真 RGB-D 感知与任务长度</b><span>配对仿真整单安全完成 · 6 个样本/组 · 未晋升</span></a>
  <a href="experiments/e5-gpu-01/" class="l5promo"><b>E5 自修订与教师建议</b><span>配对仿真整单安全完成 · 32 个样本/组 · 未晋升</span></a>
  <a href="experiments/e4-gpu-01/" class="l5promo"><b>E4 三代继承与失败候选拒绝</b><span>配对仿真整单安全完成 · 12 个样本/组 · 未晋升</span></a>
  <a href="experiments/e3-gpu-01/" class="l5promo"><b>E3 失败样本与近似正常对照</b><span>配对仿真整单安全完成 · 24 个样本/组 · 未晋升</span></a>
  <a href="experiments/e2-gpu-01/" class="l5promo"><b>E2 抓取技能与风险检查解耦</b><span>开发集整单安全完成 · 57 个样本/组 · 未晋升</span></a>
  <a href="experiments/e1-core-01/" class="l5promo"><b>E1 首件选择与后续恢复</b><span>57 个开发布局，AA、AB、BA、BB 分别安全完成 18、21、19、25 单。BA 与 BB 在同一布局越界。</span><strong>查看交叉对照 →</strong></a>
  <a href="recursive.html" class="l5promo"><b>L5 两轮递归验证 · 256 对</b><span>第二批完成 48 → 54 组。R2 仍有 1 次夹带越界，未通过验收。</span><strong>查看结果与 16 段回放 →</strong></a>
  <a href="safety.html" class="l5promo"><b>L5 安全修订 · 288 对验证</b><span>S1B 多完成 14 组，越界从 5 次降至 0 次，仍错交 2 件。</span><strong>查看结果与 6 段回放</strong></a>
  <a href="l5.html" class="l5promo"><b>L5 连续抓取 · 128 对验证</b><span>成功率从 7.8% 升至 37.5%。3 次越界、1 次错交，初版未通过验收。</span><strong>查看消融与回放</strong></a>
</details><section class="hero">
    <div class="lead">
      ${intro('早期任务回放　/　V1 · 64 组边界评测')}
      <h2>机械臂如何执行指令？</h2>
      <p>DeepSeek 根据语言指令调度 FR3 机械臂。观察它如何选择目标、移开遮挡物，以及遇到抓取失败时如何决策。</p>
      <div class="stats"><div><strong>${passed}/${scored.length}</strong>成功 / 计分</div><div><strong>${count(scored,'delivered')}/${count(scored,'required')}</strong>正确交付</div><div><strong>${loops}</strong>决策循环</div></div>
      <div class="lead-buttons">
        <a href="${vLink(vHero)}" class="primary">${icon('play',15)}观看 L${vHero.level} 回放</a>
        <a class="matrix-link" href="#/boundary">全部明细${icon('right',17)}</a>
      </div>
    </div>
    <div class="reel-slot"></div>
  </section>
  <section id="results">
    <div class="paper-head">
      <div><h2>决策边界测试</h2><p class="edition"></p></div>
      <div class="switch"><button>本轮 V1</button><button>历史原版</button></div>
    </div><div class="paper-body"></div>
  </section>
  <section id="gallery" aria-label="任务分类">
    <div class="gallery-top">
      <h2>V1 任务库</h2>
      <div class="switch">
        <button data-mode="task">${icon('language',17)}按语言难度</button>
        <button data-mode="pile">${icon('pile',17)}按堆叠数量</button>
      </div>
    </div>
    <div class="cards"></div>
  </section>`;
  $$('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;cards();});
  cards();mountResults();
  function swap(){
    const slot=$('.reel-slot');
    $('video',slot)?.pause();
    slot.innerHTML=player(archiveReel?'overview':'frozen/overview',archiveReel?hero:vHero,true)+
      `<div class="reel-sub"><span>${archiveReel?'历史原版 · 8 档堆叠':'冻结版 V1 · 8 档堆叠'}</span><button>${icon('film',15)}${archiveReel?'切回本轮':'历史合辑'}</button></div>`;
    $('.reel-sub button').onclick=()=>{archiveReel=!archiveReel;swap();};
    initPlayer(archiveReel?hero:vHero,true);
  }
  swap();
}
function cards(){
  $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));
  const byTask=mode==='task';
  $('.cards').innerHTML=levels.map((l,i)=>{
    const d=tiers[i],n=d.objects;
    const title=byTask?names[i]:n+' 件混合堆叠';
    const subtitle=byTask?l.instruction:'底面覆盖 '+pct(d.metrics.coverage)+'　·　最大 '+d.metrics.max_layers+' 层　·　完全遮挡 '+d.metrics.hidden+' 件';
    const cover=byTask?'frozen/level-'+l.level:'pile-'+n;
    return `<a class="card" href="${byTask?href(l.level,24,'frozen'):href(1,n,'frozen')}">
      <div class="thumb">
        <img src="media/${cover}.webp" width="1280" height="720" loading="${i<3?'eager':'lazy'}" alt="">
        <span class="thumb-label">${byTask?'L'+l.level:'D'+d.grade}</span>
        <span class="film-count">${icon('film',15)}8 ${byTask?'档堆叠':'级指令'}</span>
      </div>
      <div class="card-info"><h3>${title}${icon('arrow',21)}</h3><p>${subtitle}</p></div>
    </a>`;
  }).join('');
}
function crumbs(name){
  return `<div class="crumbs"><a href="#/">任务总览</a>${icon('next',14)}${name}</div>`;
}
function detail(c,byPile=false,variant=false){
  const l=c.level, n=c.n, task=levels[l-1], d=tiers.find(t=>t.objects===n);
  const trial=n+'-'+l;
  const fresh=variant==='frozen';
  const key=(fresh?'frozen/':variant?'compact/':'')+trial;
  const src=byPile?'pile':'task';
  const title=names[l-1];
  const list=fresh?levels.filter(t=>pilot.levels.includes(t.level)):byPile?tiers:levels;
  const selector=byPile?levels:tiers;
  const index=byPile?l-1:d.grade-1;
  const switchLink=i=>byPile?href(i+1,n,src):href(l,tiers[i].objects,src);
  const m=d.metrics;
  document.title=`L${l} ${title} · ${n} 件 | RSI Research`;
  page.innerHTML=`<div class="detail ${expanded?'theater':''}">
    <aside>
      <a href="#/" class="return">${icon('back',17)}全部任务</a>
      <div class="side-head">${byPile?'堆叠数量':'语言难度'}</div>
      ${list.map(x=>{
        const active=(byPile?x.objects===n:x.level===l);
        const link=fresh?href(x.level,n,'frozen'):byPile?href(l,x.objects,src):href(x.level,n,src);
        return `<a class="side-item" href="${link}" ${active?'aria-current="page"':''}>
          <b>${byPile?'D'+x.grade:'L'+x.level}</b>${byPile?x.objects+' 件混合堆叠':names[x.level-1]}</a>`;
      }).join('')}
      <div class="other-links">
        ${fresh?`<a class="side-item" href="#/boundary">${icon('grid')}本轮明细</a>`:hero?`<a class="side-item" href="${href(hero.level,hero.n)}">${icon('film')}精选回放</a>`:''}
        <a class="side-item" href="#/matrix">${icon('grid')}任务矩阵</a>
      </div>
    </aside>
    <section class="workspace">
      <div class="detail-top">
        ${crumbs(fresh?'<a href="#/boundary">冻结版 V1</a>':variant?'精简工具复测':byPile?'历史原版 · 按堆叠数量':'历史原版 · 按语言难度')}
        <button data-do="wide">${icon('wide',18)}${expanded?'显示目录':'宽屏模式'}</button>
      </div>
      <div class="headline"><h1>${title}</h1>${tag('语言难度 L'+l)}${tag('堆叠 D'+d.grade+' · '+n+' 件','neutral')}${result(c)}</div>
      <div class="instruction">${icon('language',21)}<span>语言指令</span><strong>${task.instruction}</strong>
        <button data-do="copy" aria-label="复制指令" title="复制指令">${icon('copy',18)}</button></div>
      ${fresh?`<div class="v-picker">
       <nav aria-label="本轮堆叠数量">${pilot.counts.map(i=>`<a href="${href(l,i,'frozen')}" ${i===n?'aria-current="page"':''}>${i} 件</a>`).join('')}</nav>
       <nav aria-label="本轮指令">${pilot.levels.map(i=>`<a href="${href(i,n,'frozen')}" ${i===l?'aria-current="page"':''}>L${i}</a>`).join('')}</nav>
       <a href="${href(l,n)}">历史原版 ${icon('arrow',15)}</a></div>
       <p class="v-observation">${vNote(c)}</p>`:variant?`<nav class="demo-note"><a href="#/compare">${icon('back',15)}返回迭代对比</a><a href="${href(l,n)}">查看同任务原版回放${icon('right',16)}</a></nav>`:`<nav class="picker" aria-label="${byPile?'语言难度':'堆叠数量'}">
          <span>${byPile?'语言难度':'堆叠数量'}</span>
          ${selector.map((x,i)=>`<a href="${switchLink(i)}" title="${byPile?x.instruction:'D'+x.grade+' · '+x.objects+' 件'}" ${i===index?'aria-current="page"':''}>${byPile?'L'+x.level:x.objects+' 件'}</a>`).join('')}
          <a class="flip" href="${href(l,n,byPile?'task':'pile')}" title="切换选择维度">${icon(byPile?'pile':'language',17)}换${byPile?'数量':'指令'}</a>
      </nav>`}
      ${c.available?`${player(key,c)}
        <div class="video-foot">
          <span>${c.model || '—'} <i></i> ${fresh?'冻结版 V1':variant?'精简工具':'原版工具'} <i></i> 720p</span>
          <a download="RSI-${key.replace(/\//g,'-')}.mp4" href="media/${key}.mp4">${icon('download',16)}下载视频</a>
        </div>`:`<div class="empty-video">${icon('info',24)}${c.reason}。没有可核验的回放。</div>`}
      ${!fresh&&pilot.cases[trial]?`<a class="paired" href="${vLink(c)}">本轮 V1 · ${pilot.cases[trial].stopLabel} ${icon('right',15)}</a>`:''}
      ${compactCases[trial]&&!variant?`<a class="paired" href="#/compact/${l}/${n}">${icon('activity',17)}查看精简工具复测回放 ${icon('right',15)}</a>`:''}
      <div class="brief" ${fresh&&!c.steps?'hidden':''}>
        <div><strong>${c.delivered} / ${c.required}</strong>交付件数</div>
        <div><strong>${c.steps}</strong>模型决策</div>
        <div><strong>${c.tools}</strong>原子工具调用</div>
        <div><strong>${c.actions.length}</strong>物理动作</div>
      </div>
      <div class="analysis">
        <div>
          <h2>任务难点</h2><p>${tips[l-1]}</p>
          <h2>${fresh&&!c.scored?'计分说明':'任务如何结束'}</h2><p>${c.reason}。</p>
          ${c.media==='orbit'?'<p>本轮未执行物理动作，环视片段只展示初始状态。</p>':''}
          ${c.delivered>0 && !c.success?`<p>停止前，已按要求交付 ${c.delivered} 件，仍有 ${c.required-c.delivered} 件未完成。</p>`:''}
        </div>
        <div>
          <h2>初始堆叠 <small>D${d.grade} ・ ${n} 件</small></h2>
          <dl class="metrics">
            <div><dt>底面覆盖率</dt><dd>${pct(m.coverage)}</dd></div>
            <div><dt>多层覆盖率</dt><dd>${pct(m.stacked_coverage)}</dd></div>
            <div><dt>最高堆叠</dt><dd>${m.peak_mm.toFixed(1)} mm</dd></div>
            <div><dt>顶视完全遮挡</dt><dd>${m.hidden} 件</dd></div>
          </dl>
        </div>
      </div>
      ${c.actions.length?`<div class="chapters"><h2>动作记录<small>点击跳转到对应片段</small></h2>
        ${c.actions.map((a,i)=>`<button class="chapter">
          ${icon('play',15)}<b>${time(c.actions.slice(0,i).reduce((s,x)=>s+x.frames/30,0))}</b>
          <span>${a.name}</span><span>${a.object} · ${a.track}</span><span>${a.code==='CONTACT_REJECTED'?'接触保护拒绝抓取':a.result}</span>
        </button>`).join('')}</div>`:''}
      ${timeline(c)}
      ${fresh?'<a class="paired" href="#/boundary">返回本轮明细</a>':variant?'<a class="paired" href="#/compare">返回四组复测对比</a>':`<nav class="pagination">
        ${index===0?'<a href="#/">'+icon('left',16)+'任务总览</a>':'<a href="'+switchLink(index-1)+'">'+icon('left',16)+'上一档 '+(byPile?'L'+index:tiers[index-1].objects+' 件')+'</a>'}
        <a href="#/matrix">${icon('grid',16)}任务矩阵</a>
        ${index===7?'':'<a href="'+switchLink(index+1)+'">下一档 '+(byPile?'L'+(index+2):tiers[index+1].objects+' 件')+icon('next',16)+'</a>'}
      </nav>`}
    </section></div>`;
  if(c.available)initPlayer(c);
  const log=$('.trace details');
  if(log&&c.loop)log.ontoggle=()=>{
    if(log.open){
      const list=$('.timeline',log);
      list.scrollTop=list.scrollHeight;
    }
  };
  $$('.jump').forEach(btn=>btn.onclick=()=>{
    const target=$$('.chapter')[Number(btn.dataset.action)-1];
    if(target)target.click();
  });
  $('[data-do="copy"]').onclick=async()=>{
    try{ await navigator.clipboard.writeText(task.instruction); }
    catch{
      const area=document.createElement('textarea');
      area.value=task.instruction;document.body.append(area);area.select();
      const ok=document.execCommand('copy');area.remove();
      if(!ok)return notify('请选中指令文字并复制');
    }
    notify('已复制语言指令');
  };
  $('[data-do="wide"]').onclick=e=>{
    expanded=!expanded;
    $('.detail').classList.toggle('theater',expanded);
    e.currentTarget.innerHTML=icon('wide',18)+(expanded?'显示目录':'宽屏模式');
  };
}
function timeline(c) {
  const u=c.usage;
  return `<section class="trace">
      <div class="trace-head"><h2>DeepSeek 决策记录</h2><span>${c.model||'未收到模型回执'}</span></div>
      <div class="trace-meta">
        <span>API 响应 <b>${format(u.responses)}</b></span>
        <span>输入 <b>${format(u.input_tokens)}</b> tokens</span>
        <span>输出 <b>${format(u.output_tokens)}</b> tokens</span>
        <span>输入缓存命中 <b>${u.hit_rate==null?'—':pct(u.hit_rate)}</b></span>
      </div>
      ${c.timeline.length?`<details>
        <summary>查看全部 ${c.timeline.length} 个决策步骤</summary>
        ${c.loop?`<div class="loop-legend">第 ${c.loop.first_step} 步与第 ${c.loop.repeat_step} 步的状态、操作、参数和有效回执一致。两步间隔 ${c.loop.period} 步。</div>`:''}
        <ol class="timeline">${c.timeline.map(r=>`<li class="${c.loop&&[c.loop.first_step,c.loop.repeat_step].includes(r.step)?'repeated':''}">
          <b>${String(r.step).padStart(2,'0')}</b>
          <div><strong>${r.skill||r.tool}</strong>
            ${r.corridor?`<small class="corridor">通道分析建议为 ${r.corridor.target} 暂存挡件 ${r.corridor.blocker} · 预计新增 ${r.corridor.unlocked} 个候选</small>`:''}
            ${r.primitives.length>1?`<small>${r.primitives.join(' → ')}</small>`:''}
          </div>
          <span class="code ${r.ok?'positive':''}">${r.code}</span>
          ${r.action?`<button class="jump" data-action="${r.action}" title="回放动作 ${r.action}">${icon('play',12)}动作 ${r.action}</button>`:''}
        </li>`).join('')}</ol>
      </details>`:'<p>没有可核验的工具调用记录。</p>'}
    </section>`;
}
const metricNames={score:'交付件数',steps:'决策步数',actions:'物理动作',tokens:'Token 用量'};
function matrix(){
  document.title='历史矩阵 · RSI Research';
  const groups=[...new Set(trials.map(c=>state(c)[0]))];
  page.innerHTML=`<section class="matrix">
    ${crumbs('任务矩阵')}
    <div class="matrix-title"><h1>历史原版 · 任务矩阵</h1><button class="export">${icon('download',16)}导出 CSV</button></div>
    <a class="paired" href="#/boundary">查看本轮 V1 测试 ${icon('right',15)}</a><p>固定同一堆叠布局，比较 8 条指令的执行表现。选择任意格查看原始指令、动作和决策记录。</p>
    <div class="brief">
      <div><strong>${complete} / ${trials.length}</strong>完成整条指令</div>
      <div><strong>${count(trials,'delivered')} / ${count(trials,'required')}</strong>正确交付件数</div>
      <div><strong>${format(count(trials,'steps'))}</strong>模型决策</div>
      <div><strong>${format(trials.reduce((s,c)=>s+c.actions.length,0))}</strong>物理动作</div>
    </div>
    <div class="table-tools">
      <div class="legend">${groups.map(kind=>'<span class="result '+kind+'"><b></b>'+legendNames[kind]+'</span>').join('')}</div>
      <div class="switch">${Object.entries(metricNames).map(([key,v])=>`<button data-metric="${key}">${v}</button>`).join('')}</div>
    </div>
    <div class="table-scroll"><table>
      <thead><tr><th>语言难度 / 堆叠数量</th>${tiers.map(d=>`<th scope="col"><a href="${href(1,d.objects,'pile')}"><small>D${d.grade}</small>${d.objects} 件</a></th>`).join('')}<th>完成</th></tr></thead>
      <tbody></tbody>
    </table></div>
    <div class="matrix-notes">
      <p class="meaning"></p>
      <p>每个组合执行一次，完成数按整条指令核验。当前 ${terms.length} 组完成回执核验，${trials.length-terms.length} 组未通过核验或运行异常。异常记录不代表模型主动放弃。</p>
      <p>决策循环表示同一状态下再次发出相同操作和参数，且有效回执相同。检测到物理执行后重新判断，次数本身不触发终止。</p>
      <p>历史原版调用 ${models.join(' / ')||'—'}，共收到 ${format(usage.responses)} 次响应，累计 ${format(usage.total_tokens)} tokens${usage.hit_rate==null?'':'，输入缓存命中率 '+pct(usage.hit_rate)}。</p>
    </div></section>`;
  $('.export').onclick=()=>download(trials,false);
  $$('[data-metric]').forEach(b=>b.onclick=()=>fillMatrix(b.dataset.metric));
  fillMatrix('score');
}
function fillMatrix(metric){
  $$('[data-metric]').forEach(b=>b.setAttribute('aria-pressed',String(metric===b.dataset.metric)));
  $('.meaning').textContent=({score:'格内为正确交付件数 / 指令要求件数。',steps:'每次通过校验的模型工具选择计为一步，不含初始指令解析。',actions:'仅统计进入物理执行的动作，包含移障和抓取重试。',tokens:'输入与输出 token 合计，含初始语言解析以及缓存命中的输入。'})[metric]+' 点击播放图标查看仿真动作，叠层图标表示场景环视。';
  $('tbody').innerHTML=levels.map(({level:l,instruction})=>`<tr>
    <th scope="row"><a href="${href(l,24)}" title="${instruction}"><b>L${l}</b> ${names[l-1]}</a></th>
    ${tiers.map(({objects:n})=>{
      const c=cases[n+'-'+l],[kind,label]=state(c);
      const tip='L'+l+' · '+n+' 件 · '+label+' · '+c.reason;
      const value=({score:c.delivered+' / '+c.required,steps:c.steps,actions:c.actions.length,tokens:format(c.usage.total_tokens)})[metric];
      return `<td><a href="${href(l,n)}" class="${kind}" aria-label="${tip}" title="${tip}">${icon(c.available?c.actions.length?'play':'pile':'info',14)}${!c.available&&metric!=='tokens'?'—':value}</a></td>`;
    }).join('')}<td class="sum">${trials.filter(x=>x.level===l&&x.success).length}/8</td></tr>`).join('')+
    `<tr class="sum"><th>完成整条指令</th>${tiers.map(t=>`<td>${trials.filter(c=>c.n===t.objects&&c.success).length}/8</td>`).join('')}<td>${complete}/64</td></tr>`;
}
function download(group,fresh){
  const rows=[['语言级别','件数','指令','模型回执','状态','停止原因','核验通过','整条完成','正确交付','要求交付','决策步数','原子调用','物理动作','输入tokens','输出tokens','缓存命中率','视频',...(fresh?['计分','总 Token','未命中输入','原版状态','原版正确交付','工位数','来源','错件','循环起点','循环终点','末步工具或技能','末步回执','上次失败','通道建议未绑定次数']:[])],
    ...group.map(c=>['L'+c.level,c.n,levels[c.level-1].instruction,c.model,c.status,c.reason,+c.auditOk,fresh&&!c.scored?'':+c.success,fresh&&!c.steps?'':c.delivered,c.required,c.steps,c.tools,c.actions.length,c.usage.input_tokens,c.usage.output_tokens,c.usage.hit_rate,c.available?new URL('media/'+(fresh?'frozen/':'')+c.n+'-'+c.level+'.mp4',location.href).href:'',...(fresh?[+c.scored,c.usage.total_tokens,c.usage.cache_miss_tokens,cases[vKey(c)].status,cases[vKey(c)].delivered,c.parallel,c.source,c.wrong,c.loop?.first_step,c.loop?.repeat_step,c.timeline[c.timeline.length-1]?.skill||c.timeline[c.timeline.length-1]?.tool,c.timeline[c.timeline.length-1]?.code,c.lastFailure,c.timeline.filter(t=>t.corridor&&t.code==='UNBOUND_TARGET').length]:[])])];
  const csv=rows.map(row=>row.map(v=>'"'+String(v??'').split('"').join('""')+'"').join(',')).join('\r\n');
  const b=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.href=b;a.download=fresh?'RSI-frozen-v1.csv':'RSI-deepseek-boundary.csv';a.click();
  setTimeout(()=>URL.revokeObjectURL(b),3000);
}
function notify(text){
  const t=$('.toast');t.textContent=text;
  clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.textContent='',2000);
}
function dialog(title,body){
  modal.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${title}</h2><button type="button" aria-label="关闭">${icon('close')}</button></div>${body}`;
  $('.dialog-head button').onclick=()=>modal.close();
  const v=$('video');
  const resume=v&&!v.paused;
  if(resume)v.pause();
  modal.onclose=()=>{if(resume&&v.isConnected)v.play().catch(()=>{});};
  modal.showModal();
}
function info(){
  dialog('数据说明',`<div class="prose">
    <h3>冻结版 V1 · 决策边界</h3>
    <p>矩阵共 ${vRows.length} 组，计分 ${scored.length} 组。固定技能库与 ${pilot.memory} 抓取经验快照，关闭经验写回和教师指导。采用精简工具、抓取反馈、通道移障建议及接触重规划。服务回执仅确认 deepseek-flash。</p>
    <p>计分组 ${pilot.usage.responses} 次响应合计 ${format(pilot.usage.total_tokens)} Token。保留首批 5 个完整结果，首批用量暂停的 3 组从初始场景重跑。续跑取消用量上限，计入全部响应累计 ${format(pilot.gross.total_tokens)} Token。</p>
    <h3>仿真与回放</h3>
    <p>机械臂为 Franka FR3，夹爪为 AG95。Isaac Lab 记录关节与零件位姿，使用项目 CAD 模型从第三人称视角重新渲染。回放视角独立于智能体的观测相机。</p>
    <p>DeepSeek 根据自然语言与结构化观测选择原子工具、组合技能或行为树。模型接口回执为 ${models.join(' / ')||'暂无'}。观测采用仿真可见物体的真值和跟踪编号，未开启 Mask R-CNN、SAM-6D 或图片外发。</p>
    <h3>不设回合次数预算</h3>
    <p>历史原版同一堆叠量的 8 组任务使用相同初始布局。每组独立运行一次，不设决策步数、物理动作、工具和恢复次数上限。模型可以自主停止搜索或请求澄清，环境仍核验交付、错件、越界及安全条件。单次模型响应和单棵行为树仍有协议与结构校验。</p>
    <p>64 组中有 ${totalMotion} 组记录了物理动作，${mediaOnly} 组只有初始场景环视，${noVideo} 组缺少可核验录像。视频按动作顺序拼接，省略等待模型响应的时间。停止搜索仅表示模型选择停止，不能证明目标不存在。</p>
    <h3>如何理解测试结果</h3>
    <p>完整交付所有指定实例，并通过顺序和身份核验才算任务成功。各格仅有一次记录，结果同时受到模型决策、工具、规划器和接触物理影响。点击任务矩阵可导出 CSV。</p>
    <p>“决策循环”由本地重复状态检测器判定。它比较调用前后场景、当前目标、已观测信息、操作、参数和有效回执。帧编号、日志长度等不作为场景变化。物理动作后会重新记录，避免把轮换抓姿当成原地重复。该规则可能提前结束原本有机会自我恢复的任务。</p>
    <h3>API 用量如何计算</h3>
    <p>正式 64 组共 ${format(diag.stages.formal)} Token，精简工具复测 ${format(diag.stages.compact)} Token。循环检测启用前的探测另有 ${format(diag.stages.probe)} Token，短程反馈探测另有 ${format(diag.stages.feedback_probe)} Token。</p>
    <p>历史阶段已保存的 ${format(diag.responses)} 次响应合计 ${format(diag.total)} Token，包括缓存命中、未命中输入及输出。被中断的请求可能未记入。费用以服务商账单为准。观看回放不会调用模型 API。</p>
    <h3>如何读懂堆叠指标</h3>
    <p>底面覆盖率是零件投影覆盖的框底面积占比，多层覆盖率为两件及以上零件投影重叠的面积占比。顶视完全遮挡表示单个零件从顶视相机看不到任何像素。</p>
    <p>视频为 1280 × 720，30 帧/秒。空格键控制播放，左右方向键跳转 3 秒，按 / 搜索任务。</p></div>`);
}
function search(){
  dialog('搜索任务',`<div class="lookup">${icon('search',20)}<input type="search" placeholder="输入任务、颜色、型号、L4 或 64 件" aria-label="关键词" autofocus></div><div class="matches"></div>`);
  const input=$('input',modal), list=$('.matches',modal);
  function refresh(){
    const query=input.value.toLowerCase().replace(/(\d)\s+(件|号)/g,'$1$2').trim().split(/\s+/);
    const hits=[];
    levels.forEach((x,i)=>{
      const base=(names[i]+x.instruction+x.focus+'l'+x.level).toLowerCase();
      if(query.every(q=>base.includes(q)))hits.push([x,24,false]);
      else tiers.filter(t=>query.every(q=>(base+' d'+t.grade+' '+t.objects+'件').includes(q))).forEach(t=>hits.push([x,t.objects,true]));
    });
    list.innerHTML=hits.map(([x,n,pile])=>`<a href="${href(x.level,n,'frozen')}"><b>L${x.level}</b><span>${names[x.level-1]}${pile?' · '+n+' 件':''}<small>${x.instruction}</small></span>${icon('next',17)}</a>`).join('')||'<p>没有匹配的任务，试试“遮挡”或“蓝色”。</p>';
  }
  input.oninput=refresh;
  input.onkeydown=e=>{if(e.key==='Enter')$('a',list)?.click();};
  list.onclick=e=>{if(e.target.closest('a'))modal.close();};
  refresh();input.focus();
}
modal.onclick=e=>{if(e.target===modal)modal.close();};
$('[data-do="info"]').onclick=info;
$('[data-do="search"]').onclick=search;
document.addEventListener('keydown',e=>{
  if(modal.open||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,textarea,select'))return;
  if(e.key==='/'){e.preventDefault();search();return;}
  const v=$('video');
  if(!v||e.target.closest('a')||e.target.closest('button:not(.toggle):not(.center-play)'))return;
  if(e.code==='Space'){e.preventDefault();$('.toggle').click();}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();v.currentTime=Math.max(0,Math.min(v.duration||0,v.currentTime+(e.key==='ArrowRight'?3:-3)));
  }
});
function route(){
  if(location.hash==='#content' && page.querySelector('h1')){page.focus();return;}
  if(modal.open)modal.close();
  const parts=location.hash.slice(1).split('/');
  const section=parts[1], c=cases[Number(parts[3])+'-'+Number(parts[2])];
  const isV1=section==='boundary'||section==='frozen';
  const isMatrix=section==='matrix';
  const comparing=section==='compare'||section==='compact';
  if($('.hero'))homeY=window.scrollY;
  const old=$('video');
  if(old){old.pause();old.removeAttribute('src');old.load();}
  $('#nav-home').toggleAttribute('data-current',!isMatrix&&!comparing&&!isV1);
  $('#nav-boundary').toggleAttribute('data-current',isV1);
  $('#nav-compare').toggleAttribute('data-current',comparing);
  $('#nav-matrix').toggleAttribute('data-current',isMatrix);
  let y=0;
  if(isV1&&c&&pilot.cases[vKey(c)])detail(pilot.cases[vKey(c)],false,'frozen');
  else if(isV1)boundaryPage();
  else if(isMatrix)matrix();
  else if(section==='compact'&&c&&compactCases[c.n+'-'+c.level])detail(compactCases[c.n+'-'+c.level],false,true);
  else if(comparing)compare();
  else if(section==='demo' && hero)detail(hero);
  else if(c&&['pile','task'].includes(section)){
    mode=section;
    detail(c,mode==='pile');
  }else{home();y=homeY;}
  window.scrollTo(0,y);
  page.focus({preventScroll:true});
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',route);
route();

function compare(){
  document.title='迭代对比 · RSI Research';
  const keys=Object.keys(compactCases);
  const old=keys.map(k=>cases[k]), fresh=keys.map(k=>compactCases[k]);
  const totals=(seq,key)=>seq.reduce((n,x)=>n+x.usage[key],0);
  const total=seq=>totals(seq,'total_tokens');
  const savings=total(old)?pct(1-total(fresh)/total(old)):'—';
  const stats=seq=>[
    format(total(seq)),format(totals(seq,'cache_miss_tokens')),
    format(totals(seq,'responses')),count(seq,'delivered')+' / '+count(seq,'required'),
    seq.filter(x=>x.success).length+' / '+seq.length
  ];
  const after=stats(fresh),before=stats(old);
  const pair=(c,retest)=>`<a class="sample" href="${href(c.level,c.n,retest?'compact':'task')}">
    <div class="test-pic"><img src="media/${retest?'compact/':''}${c.n}-${c.level}.webp" alt=""/>${icon('play',14)}</div>
    <div><strong>${retest?'精简工具':'原版工具'}</strong>${result(c)}
    <p>交付 ${c.delivered}/${c.required}　·　${c.steps} 步</p>
    <p>${format(c.usage.total_tokens)} tokens</p></div>${icon('arrow',18)}
  </a>`;
  page.innerHTML=`<section class="matrix compare">
    ${crumbs('迭代对比')}
    <h1>冻结版 V1 与历史原版</h1>${pairsSummary()}
    <a class="paired" href="#/boundary">本轮指令与配对回放 ${icon('right',16)}</a>
    <h2>历史实验 · 精简工具复测</h2>
    <p>从正式测试中选取 ${keys.length} 组，使用相同指令和初始堆叠重新仿真。精简版同时调整了工具列表、场景摘要和组合技能，复测结果独立于 64 组任务矩阵。</p>
    <div class="compare-intro">
    <div><span>同组总 Token 降幅</span><strong>${savings}</strong></div>
    <div class="paired-metrics">${['总 Token','未命中输入','API 响应','正确交付','任务完成'].map((label,i)=>`<div><span>${label}</span><del>${before[i]}</del><b>${after[i]}</b></div>`).join('')}</div>
    </div>
    <p class="explain">灰色为原版，深色为精简版。统计包含初次指令解析、工具选择以及缓存命中的输入。Token 降幅不能直接换算成费用降幅。</p>
    <h2>同任务回放</h2>
    <p>点击任一侧查看对应录像和工具时间线。橙色高亮标出循环中的两次重复操作。</p>
    ${keys.map(k=>{const x=cases[k];return `<div class="pair">
        <div class="pair-id">${tag('L'+x.level+' · '+x.n+' 件')}<h3>${names[x.level-1]}</h3><p>${levels[x.level-1].instruction}</p></div>
        ${pair(x,false)}${pair(compactCases[k],true)}
      </div>`}).join('')}
    <div class="analysis">
      <div><h2>为什么会反复查询</h2><p>原版会同时提供工具历史和历史查询入口。动作受阻后，模型可能重复查询同一份失败记录或可抓取性。精简版将最近操作与执行回执直接放入上下文，直接工具从 40 个减至 13 个。需要时仍可查询可见实例。复测中 3 组仍然循环，均为同视角重复调用 SurveyScene。</p></div>
      <div><h2>新增恢复技能</h2><p>RetryTarget 重新观察并核对身份后重抓。PickOrExpose 先尝试目标抓取规划，受阻时再移障。PushOrRemove 在拨动规划失败后尝试暂存。TryNextBlocker 可改试另一件直接遮挡物。</p></div>
    </div>
    <h2>决策卡住之前发生了什么</h2>
    <p>正式 64 组中，${diag.loops} 组以决策循环结束。其中 ${diag.past} 组此前已有规划、可抓取性检查或提起失败。以下三项使用不同的统计分母。</p>
    <div class="breakdown">${[
      ['规划或可抓取性检查未通过',diag.plan.count,diag.plan.denominator,'次检查与规划'],
      ['抓取后未能提起',diag.grip.failed,diag.grip.picks,'次物理抓取'],
      ['全过程最高上升不足 10 mm',diag.grip.under_10mm,diag.grip.failed,'次提起失败']
    ].map(([label,n,all,unit])=>`<div><p>${label}</p><strong>${n} / ${all}</strong>
        <span>${unit}</span><div class="meter"><i style="width:${100*n/all}%"></i></div></div>`).join('')}</div>
    <p>重算 ${diag.grip.retry_pairs} 次失败后的同件重抓，${diag.grip.repeated_candidate} 次与上次使用了相同的局部抓姿编号。物体可能已移动，相同编号无法证明机械臂轨迹相同。</p>
    <p>冻结版 V1 已启用观测有效性、局部抓姿编号、可行候选数和抬升高度反馈。历史原版和这四组精简工具复测均未使用这版反馈。</p>
    <p class="limit-note">每种配置每个组合仅运行一次，复测采用较少的并行工位。样本包含已知失败和成功案例，无法据此推断整体成功率变化，或将变化单独归因于某项改动。</p>
  </section>`;
}
