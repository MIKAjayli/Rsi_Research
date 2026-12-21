'use strict';
const pilot=window.FROZEN;
const vRows=Object.values(pilot.cases);
const scored=vRows.filter(c=>c.scored);
const passed=scored.filter(c=>c.success).length;
const loops=scored.filter(c=>c.loop).length;


const vKey=c=>c.n+'-'+c.level;
const vLink=c=>'#/frozen/'+c.level+'/'+c.n;
const vRate=rows=>rows.length?rows.filter(c=>c.success).length+' / '+rows.length:'—';
const vSum=(rows,k)=>rows.reduce((s,c)=>s+c.usage[k],0);
const previous=scored.map(c=>window.ATLAS.cases[vKey(c)]);
const hasAction=c=>c.actions.length>0;
const vHero=scored.filter(hasAction).sort((a,b)=>b.delivered-a.delivered || Number(b.success)-Number(a.success) || b.steps-a.steps)[0];
let archiveReel=false;

function vNote(c){
  if(c.status==='PENDING')return '本轮尚未启动。可查看相同指令的历史录像。';
  if(!c.steps && c.stopType==='api_pause')return '已解析指令，用量暂停前未执行决策。环视只展示初始堆叠。';
  if(c.status==='API_SPEND_PAUSE')return '已保留暂停前的 '+c.steps+' 步决策和 '+c.actions.length+' 次动作，未计分。';
  if(c.loop && !c.actions.length && c.loop.tool==='check_graspable' && c.timeline[c.timeline.length-1].code==='FEASIBLE')
    return '两次检查都返回可抓取，但模型未进入抓取执行。';
  if(c.loop && c.timeline[c.timeline.length-1].code==='UNBOUND_TARGET' && c.timeline[c.timeline.length-1].corridor){
    const z=c.timeline[c.timeline.length-1].corridor;
    return `夹指通道分析建议暂存 ${z.blocker}，移障分支重复调用时未能绑定操作对象。`;
  }
  if(c.loop && c.timeline[c.timeline.length-1].tool==='query_inventory' && c.delivered)
    return `已交付 ${c.delivered} 件。第 ${c.loop.first_step}、${c.loop.repeat_step} 步重复查询库存，未继续取件。`;
  if(c.loop){
    const last=c.timeline[c.timeline.length-1];
    const detail={UNBOUND_TARGET:'技能未绑定目标',FEASIBLE:'可抓取性检查通过',GRIPPER_BLOCKED:'夹指通道受阻'};
    const l=detail[last.code]||last.code;
    return `第 ${c.loop.first_step}、${c.loop.repeat_step} 步重复 ${last.skill||last.tool}，两次均返回 ${l}。`;
  }
  return c.reason+'。';
}

function summaryTable(archive=false){
  const db=archive?cases:pilot.cases;
  const columns=archive?tiers.map(t=>t.objects):pilot.counts;
  const indices=archive?levels.map(l=>l.level):pilot.levels;
  const valid=c=>archive?c.auditOk:c.scored;
  const one=c=>{
    const stat=valid(c);
    const status=c.success?'成功':c.loop?'循环':c.stopType==='physical_stop'?'物理终止':c.stopType==='model_stop'?'主动停止':c.stopLabel;
    const [color]=state(c);
    const number=stat?`<span>${c.delivered}/${c.required}</span>`:'';
    const link=archive?href(c.level,c.n):vLink(c);
    const tip=`L${c.level} · ${c.n} 件 · ${c.stopLabel} · ${levels[c.level-1].instruction}`;
    return `<td><a class="${color}" href="${link}" aria-label="${tip}" title="${tip}">${status}${number}</a></td>`;
  };
  const all=Object.values(db).filter(valid);
  const line=indices.map(l=>{
    const row=columns.map(n=>db[n+'-'+l]);
    return `<tr><th scope="row" title="${levels[l-1].instruction}"><b>L${l}</b> <span>${names[l-1]}</span></th>${row.map(one).join('')}<td>${vRate(row.filter(valid))}</td></tr>`;
  }).join('');
  return `<div class="paper-scroll" tabindex="0" role="region" aria-label="任务结果，可横向滚动">
    <table class="three archive" aria-label="${archive?'历史原版':'冻结版 V1'}任务结果">
    <thead><tr><th scope="col">语言难度</th>${columns.map(n=>`<th scope="col">${n} 件</th>`).join('')}<th scope="col">成功 / 计分</th></tr></thead>
    <tbody>${line}</tbody>
    <tfoot><tr><th scope="row">成功 / 计分</th>${columns.map(n=>`<td>${vRate(all.filter(c=>c.n===n))}</td>`).join('')}<td>${vRate(all)}</td></tr></tfoot>
    </table></div>
    <div class="table-caption"><span>格内数字为正确交付件数 / 要求件数。${archive?'每格独立运行一次。':'循环、物理终止均保留在分母中。'}点击单元格查看详情。</span>
    <a href="${archive?'#/matrix':'#/boundary'}">${archive?'历史矩阵':'本轮明细'}与 CSV ${icon('right',15)}</a></div>`;
}

function mountResults(){
  const box=$('#results');
  const select=archive=>{
    $$('.switch button',box).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(archive))));
    $('.paper-body',box).innerHTML=summaryTable(archive);
    $('.edition',box).textContent=archive?'历史原版 · 64 组':'冻结版 V1 · '+scored.length+' 组计分，整条成功率 '+pct(passed/scored.length);
  };
  $$('.switch button',box).forEach((b,i)=>b.onclick=()=>select(i===1));
  select(false);
}
function pairsSummary(){
  const cell=(label,fn)=>`<div><span>${label}</span><strong>${fn(previous)} <i>→</i> ${fn(scored)}</strong></div>`;
  return `<h2>同一批指令的前后表现</h2>
    <p>只比较本轮已计分的 ${scored.length} 个组合。左为历史原版，右为冻结版 V1。指令、初始零件位姿与颜色一致，工具、接触处理和并行工位有变化。</p>
    <div class="v-pairs">${cell('整条成功',vRate)}${cell('正确交付',rows=>count(rows,'delivered')+'/'+count(rows,'required'))}${cell('决策循环',rows=>rows.filter(c=>c.loop).length)}${cell('总 Token',rows=>format(vSum(rows,'total_tokens')))}</div>
    <p>每格采用一次完整回合，首批暂停的记录另计用量。结果只能描述这些组合，无法单独归因于模型、工具或抓取优化。</p>`;
}
function loopStats(){
  const repeated=scored.filter(c=>c.loop);
  const queries=repeated.filter(c=>c.loop.tool==='query_inventory');
  const feasible=repeated.filter(c=>c.timeline[c.timeline.length-1].code==='FEASIBLE' && c.loop.tool==='check_graspable');
  const terminal=(text,n,key)=>`<button type="button" data-filter="${key}"><strong>${n} / ${loops}</strong>${text} ${icon('arrow',14)}</button>`;
  return `<h2>决策循环发生在哪里</h2>
    <div class="loop-grid">
      ${terminal('重复查询库存',queries.length,'inventory')}
      ${terminal('重复检查且规划可行',feasible.length,'feasible')}
      ${terminal('循环前已有交付',repeated.filter(c=>c.delivered).length,'after')}
      ${terminal('未执行动作就循环',repeated.filter(c=>!hasAction(c)).length,'before')}
    </div>
    <p class="cost-note">分母为全部循环回合。前两项按触发终止的操作统计，后两项按任务进展统计，类别会重叠。点击任一项可筛选对应记录。</p>`;
}
function boundaryPage(){
  document.title='DeepSeek 决策边界 · RSI Research';
  page.innerHTML=`<section class="matrix v-page">${crumbs('冻结版 V1')}
    <div class="matrix-title"><h1>DeepSeek 决策边界</h1><button class="export">${icon('download',16)}导出本轮 CSV</button></div>
    <p>冻结版 V1 采用可见真值与跟踪 ID、精简工具、接触重规划、主动移障和只读抓取经验。任务内不限步数，检测到相同状态与操作的循环时终止。按原始任务与场景组合计分，循环终止保留在分母中。</p>
    <div class="brief"><div><strong>${vRate(scored)}</strong>整条成功 / 计分</div><div><strong>${count(scored,'delivered')} / ${count(scored,'required')}</strong>计分组正确交付</div><div><strong>${format(pilot.usage.total_tokens)}</strong>计分组 Token</div><div><strong>${pct(pilot.usage.hit_rate)}</strong>输入缓存命中</div></div>
    <p class="cost-note">共 ${pilot.usage.responses} 次响应，未命中输入 ${format(pilot.usage.cache_miss_tokens)} Token。本次补跑未设 Token 限额。包含首批中途暂停的 ${pilot.archived} 次尝试，V1 累计 ${format(pilot.gross.total_tokens)} Token。</p>
    <h2>从移障到交付</h2>
    <div class="evidence">
      <a href="#/frozen/3/40"><small>40 件 · L3</small><h3>换视角后取出指定实例</h3><p>接触保护拒绝一次抓取，之后又有一次提起失败。换视角并移走其他挡件后，在第 17 步交付初始位置最靠左的白色 15 号件。</p></a>
      <a href="#/frozen/5/72"><small>72 件 · L5</small><h3>第二件重抓成功</h3><p>交付 T24 后，第二件 T26 首次提起失败。下一步调用 RetryTarget 成功交付，完成两件同型号取件。</p></a>
      <a href="#/frozen/8/80"><small>80 件 · L8</small><h3>移开四件后取出第一件</h3><p>第 21 步交付蓝色 16 号件。在第二阶段遇到夹指路径受阻，第 32 步触发决策循环。</p></a>
    </div>
    ${loopStats()}
    <h2>典型卡点</h2>
    <div class="evidence">
      <a href="#/frozen/1/56"><small>56 件 · L1</small><h3>检查通过后没有抓取</h3><p>第 2、3 步都返回 FEASIBLE，模型连续检查同一个状态，没有发出执行动作。</p></a>
      <a href="#/frozen/6/24"><small>24 件 · L6</small><h3>移障技能未能绑定对象</h3><p>已移开 T07 和 T12。通道分析建议暂存 T08，组合技能只接受直接遮挡件。第 10、11 步均未绑定移障对象。</p></a>
      <a href="#/frozen/8/24"><small>24 件 · L8</small><h3>第三件取出前反复查询</h3><p>前两件按序交付。一次提起失败后，机械臂成功移开另一件障碍物，随后夹指仍受阻，模型转入库存查询循环。</p></a>
    </div>
    <div class="list-controls"><h2>逐组记录 <small id="shown-count"></small></h2>
      <div>
        <select aria-label="按堆叠数量筛选" id="v-density"><option value="">全部堆叠</option>${pilot.counts.map(n=>`<option value="${n}">${n} 件</option>`).join('')}</select>
        <select aria-label="按指令筛选" id="v-level"><option value="">全部指令</option>${pilot.levels.map(l=>`<option value="${l}">L${l} · ${names[l-1]}</option>`).join('')}</select>
        <select aria-label="按结果筛选" id="v-outcome"><option value="">全部结果</option>
          <option value="won">整条成功</option><option value="some">部分交付</option>
          <option value="loop">决策循环</option><option value="physical">物理终止</option>
          <option value="inventory">重复查询库存</option><option value="feasible">重复检查可行</option>
          <option value="after">交付后循环</option><option value="before">无动作循环</option>
          <option value="still">未执行动作</option><option value="blocked">通道建议未绑定</option>
        </select><button id="reset-v">重置</button>
      </div></div>
    <div class="v-list">${vRows.map(c=>`<article>
      <div><b>${c.n} 件　L${c.level}</b>${result(c)}</div>
      <div><h3>${levels[c.level-1].instruction}</h3><p>${vNote(c)}</p></div>
      <div>${c.steps?`交付 ${c.delivered}/${c.required} · ${c.steps} 步 · ${c.actions.length} 次动作`:'未执行决策'}<p>${c.usage.responses?format(c.usage.total_tokens)+' Token':'—'}</p></div>
      <div><a href="${vLink(c)}">${c.available?(hasAction(c)?'动作回放':'场景环视'):'任务说明'} ${icon('arrow',14)}</a><a href="${href(c.level,c.n)}">历史原版</a></div>
    </article>`).join('')}</div>
    <p hidden id="none-matched">没有符合筛选条件的回合。</p>${pairsSummary()}
    <a href="#/matrix" class="paired">打开历史 64 组矩阵 ${icon('right',16)}</a></section>`;
  const controls=$$('.list-controls select');
  const records=$$('.v-list article');
  const filters={
    inventory:c=>c.loop?.tool==='query_inventory',feasible:c=>c.loop?.tool==='check_graspable'&&c.timeline[c.timeline.length-1].code==='FEASIBLE',
    after:c=>c.loop&&c.delivered>0,before:c=>c.loop&&!hasAction(c),
    won:c=>c.success,some:c=>c.delivered>0&&!c.success,loop:c=>c.loop,
    physical:c=>c.stopType==='physical_stop',still:c=>!hasAction(c),
    blocked:c=>c.timeline.some(t=>t.corridor&&t.code==='UNBOUND_TARGET')
  };
  function applyFilters(){
    const [n,l,outcome]=controls.map(el=>el.value);
    const rows=vRows.filter((c,i)=>{
      const visible=(!n||c.n===+n)&&(!l||c.level===+l)&&(!outcome||filters[outcome](c));
      records[i].hidden=!visible;
      return visible;
    });
    $('#shown-count').textContent=rows.length+' / '+vRows.length;
    $('#none-matched').hidden=!!rows.length;
  }
  controls.forEach(el=>el.onchange=applyFilters);
  $$('[data-filter]').forEach(button=>button.onclick=()=>{
    controls.forEach(el=>el.value='');
    controls[2].value=button.dataset.filter;
    applyFilters();
    $('.list-controls').scrollIntoView({block:'start'});
  });
  $('#reset-v').onclick=()=>{controls.forEach(el=>el.value='');applyFilters();};
  applyFilters();
  $('.export').onclick=()=>download(vRows,true);
}
