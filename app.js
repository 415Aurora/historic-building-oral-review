

function reindexPages() {
  for (let index = searchable.length - 1; index >= 0; index--) {
    if (searchable[index][0].startsWith('page/')) searchable.splice(index, 1);
  }
  for (const page of P) {
    searchable.push(['page/' + page.key, page.key, page.title,
      [N[page.i], page.zh, page.extra, ...page.en].join(' ')]);
  }
}

function slideImage(page) {
  return '<figure class="slide-preview"><button type="button" aria-label="放大课件原图" onclick="zoom(\'' +
    page.key + '\')"><img src="' + esc(page.img) + '" alt="' + esc(page.title) +
    '" loading="lazy" decoding="async"><span class="slide-caption">' +
    icon('Maximize2') + '点图放大</span></button></figure>';
}

function questionImage(key) {
  const page = byKey[key];
  return '<button class="prompt" type="button" aria-label="放大题图" onclick="zoom(\'' + key +
    '\')"><img src="' + esc(page.img) + '" alt="' + esc(page.title) +
    '" loading="lazy" decoding="async"></button>';
}

const $=id=>document.getElementById(id), main=$('main'), dlg=$('dialog'), icon=k=>'<svg class="icon" aria-hidden="true"><use href="#ic'+k+'"/></svg>',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),two=n=>String(n).padStart(2,'0'),option=(v,t,sel)=>'<option value="'+v+'" '+(sel==v?'selected':'')+'>'+esc(t)+'</option>';
const nav=[['home','复习首页'],['focus','重点'],['note','知识梳理'],['page','中英对照'],['quiz','模拟口试'],['word','词汇表达']];

const topics=notes, groups=topics, topicIds=topics.map((_,i)=>i);
const english=['Conservation principles','Masonry repair and strengthening','Steel and concrete','Protective retrofitting in China','Traditional Chinese timber structures','Timber assessment and strengthening','Building relocation','Urban renewal','Digital tools and digital twins','Conservation of architectural finishes'];
const symbols=['ScrollText','BrickWall','Factory','Landmark','Trees','ScanLine','Truck','Building2','Layers','Paintbrush'];
const allQuestions=[...Q,...basics,...applied];
const isApplied=x=>x?.num.startsWith('R');
const pictureCases=applied.filter(x=>x.kind.includes('看图'));
const casesByChapter=topics.map(t=>applied.filter(x=>x.t===t));
const byKey=Object.fromEntries(P.map(x=>[x.key,x])),byQ=Object.fromEntries(allQuestions.map(x=>[x.num,x]));
const countPoints=list=>new Set(list.map(q=>q.code)).size;
const chapter=i=>(i+1)+'　'+topics[i];
const cards=[vocab[1],vocab[2],vocab[0]],cardnames=['专业术语','缩写与读音','常用表达','口答示范'],keyName='rehab.study.2',lastPageKey='rehab.study.last-page';
let st={lang:'both',done:[],saved:[],known:[],plan:0,q:'Q01',page:null,note:0,word:'0-0',mode:'all',limit:45},temp=false;
try{const data=localStorage.getItem(keyName);if(data)Object.assign(st,JSON.parse(data));else st.saved=JSON.parse(localStorage.getItem('heritage.oral.v1')||'[]').filter(x=>byQ[x])}catch{temp=true}
let toastID,clock=null,rest=st.limit,deadline=0,scrolls={},route='',course=0,pageQuery='',wordDir=false;
function save(){try{localStorage.setItem(keyName,JSON.stringify(st))}catch{temp=true}}

// Match previous study records by subject before reusing question numbers.
const mergedPages={'10-002':'10-086','02-046':'02-045','09-011':'13-010','09-065':'13-010'};
if(!st.syllabus){
  const questions={1:4,3:20,5:35,6:29,8:27,11:34,12:32,13:6,14:9,15:8,16:8,17:13,18:14,19:15,20:12,23:17,24:18,28:21,32:22,34:42,35:41,38:60,40:58,41:59,42:59,43:1,44:5,45:3,46:45,47:54,48:52,49:52,50:26,51:24};
  const termIds=[[0,1,2,3,4,5,6,8,10,12,13,17,18,19,20,21,23,24,25,29,30,31,33,34,35,36,37,38,39,40,41,42,43],[0,1,3,4,5,6,8,9]];
  const question=id=>Q[questions[Number(id.slice(1))]-1]?.num;
  function wordKey(id){
    const [g,i]=id.split('-').map(Number);
    const j=termIds[g]?termIds[g].indexOf(i):i;
    return cards[g]?.[j] ? g+'-'+j : null;
  }
  const remap=(arr,fn)=>[...new Set(arr.map(fn).filter(Boolean))];
  st.saved=remap(st.saved,id=>{
    if(id.startsWith('Q'))return question(id);
    if(id.startsWith('W')){const w=wordKey(id.slice(1));return w&&'W'+w}
    return byKey[id]?id:mergedPages[id];
  });
  st.done=remap(st.done,question);
  st.known=remap(st.known,wordKey);
  st.q=question(st.q)||'Q01';
  st.word=wordKey(st.word)||'0-0';
  st.note=[0,4,1,2,2,6,9,0,0,0,7,3][st.note]??0;
  for(const field of ['ratings','cursors']){
    const entries=Object.entries(st[field]||{}).map(([k,v])=>field==='ratings'?[question(k),v]:[k,question(v)]);
    st[field]=Object.fromEntries(entries.filter(([k,v])=>k&&v));
  }
  st.mode='all';st.syllabus=1;save();
}
function resolvePage(key) {
  if (!/^\d{2}-\d{3}$/.test(key)) return null;
  if (byKey[key]) return byKey[key];
  if (mergedPages[key]) return byKey[mergedPages[key]];
  const deck = P.filter(page => page.i === Number(key.slice(0, 2)));
  return deck.find(page => page.key > key) || deck.at(-1) || null;
}
st.saved = [...new Set(st.saved.map(id => mergedPages[id] || id))]
  .filter(id => !/^\d{2}-\d{3}$/.test(id) || byKey[id]);
function lastCoursePage() {
  try {
    const key = localStorage.getItem(lastPageKey);
    const page = resolvePage(key);
    if (page) return page;
  } catch {
    temp = true;
  }
  return resolvePage(st.page);
}

function rememberCoursePage(page) {
  st.page = page.key;
  try {
    localStorage.setItem(lastPageKey, page.key);
  } catch {
    temp = true;
  }
}

function toast(m){clearTimeout(toastID);$('msg').textContent=m;toastID=setTimeout(()=>$('msg').textContent='',2600)}
function halt(){clearInterval(clock);clock=null;if('speechSynthesis'in window)speechSynthesis.cancel()}
function speak(s){try{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s);u.lang='en-US';let v=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('en'));if(v)u.voice=v;u.rate=.91;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))toast('朗读不可用，请检查浏览器英文语音。')};speechSynthesis.speak(u)}catch{toast('此浏览器不支持朗读。')}}
const btn=(txt,ic,act,style='btn')=>'<button class="'+style+'" onclick="'+act+'">'+(ic?icon(ic):'')+txt+'</button>',link=(txt,ic,to,style='btn')=>'<a class="'+style+'" href="#'+to+'">'+(ic?icon(ic):'')+txt+'</a>',square=(ic,txt,act,active=false)=>'<button aria-label="'+txt+'" title="'+txt+'" class="square '+(active?'active':'')+'" onclick="'+act+'">'+icon(ic)+'</button>';
function toggle(list,id){let i=list.indexOf(id);if(i<0)list.push(id);else list.splice(i,1);save();return i<0}
function mark(id,el){const on=toggle(st.saved,id);el.classList.toggle('active',on);el.setAttribute('aria-pressed',on);toast((on?'已收藏':'已取消收藏')+(temp?' · 仅本次有效':''));if(route==='saved')saved();else if(route==='quiz'&&st.mode==='saved'&&!on)quiz('saved')}
const bookmark=id=>'<button class="square '+(st.saved.includes(id)?'active':'')+'" aria-pressed="'+st.saved.includes(id)+'" aria-label="收藏" title="收藏" onclick="mark(\''+id+'\',this)">'+icon('Bookmark')+'</button>';
const head=(title,sub,right='')=>'<div class="row title"><div class="grow"><h1>'+title+'</h1><p>'+sub+'</p></div>'+right+'</div>';
const empty=(message,go='')=>'<div class="panel empty">'+icon('FolderOpen')+'<p>'+message+'</p>'+go+'</div>';
const titleRow=(t,r='',ic='')=>'<div class="bar"><h2>'+(ic?icon(ic):'')+t+'</h2>'+r+'</div>';
function side(list,active){return '<aside class="panel side">'+list.map(([id,txt,ic,to])=>'<a href="#'+to+'" class="option '+(id===active?'active':'')+'">'+icon(ic)+txt+'</a>').join('')+'</aside><select class="menuMobile" aria-label="切换章节" onchange="location.hash=this.value">'+list.map(([id,t,ic,to])=>option(to,t,list.find(x=>x[0]===active)?.[3])).join('')+'</select>'}
function row(href,ic,name,sub='',meta=''){return '<a class="item" href="#'+href+'">'+ic+'<div class="grow"><strong>'+esc(name)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>'+meta+icon('ChevronRight')+'</a>'}
function tiny(to,no,title){return '<a class="line" href="#'+to+'"><b>'+no+'</b><span class="grow">'+esc(title)+'</span>'+icon('ChevronRight')+'</a>'}
const qlink=(x,mode='all',name=x.z)=>tiny('quiz/'+mode+'/'+x.num,x.num,name);
const refs=ls=>'<div class="links">'+ls.map(k=>link(N[byKey[k].i]+' p.'+byKey[k].j,'','page/'+k,'ref')).join('')+'</div>';
function goto(t){if(location.hash==='#'+t)render();else location.hash=t}
function home(){
const previous = lastCoursePage();
const readingAction = previous
  ? link('继续复习', 'BookOpen', 'page/' + previous.key, 'btn resume-reading')
  : link('浏览中英对照', 'BookOpen', 'page');
const readingPosition = previous
  ? '<p class="resume-location">上次阅读　' + esc(N[previous.i]) + ' · 第 ' + previous.j + ' 页</p>'
  : '';
const focusAction = link('考前重点复习', 'Clock3', 'focus', 'btn primary');
const homeActions = focusAction + readingAction;
let topicList=groups.map((g,group)=>{let i=topicIds[group],set=Q.filter(x=>x.t===g),done=set.filter(x=>st.done.includes(x.num)).length;
return row('note/'+i,'<div class="ico t'+i+'">'+icon(symbols[i])+'</div>',chapter(i),english[i],'<span class="meta">'+(done?done+'/'+set.length+' 已练':set.length+' 道题')+'</span>')}).join('');
main.innerHTML='<section class="hero">'+$('drawing').innerHTML+'<div class="intro"><div class="eyebrow">英文口试复习　/　ORAL EXAM</div><h1 class="display">历史建筑修复与加固</h1><p class="subtitle">Rehabilitation and Strengthening of Historic Buildings</p><div class="row actions">'+homeActions+'</div>'+readingPosition+'</div></section>'+

`<div class="shortcuts">${Object.keys(tiers).map(t=>link(t+' '+tiers[t]+' · '+countPoints(focusList(t)),'','focus/'+t,'tier tier-'+t)).join('')}${link('待加强 · '+focusList('weak').length,'','focus/weak','tier')}</div>`+
`<div class="practice-starts">
  <a class="basic-start" href="#quiz/basic">${icon('Mic')}<span class="grow"><b>基础口试 · ${basics.length} 题</b><small>每章 3 题 · 已练 ${basics.filter(x=>st.done.includes(x.num)).length} 题</small></span>${icon('ChevronRight')}</a>
  <div class="case-entry">
    <a class="basic-start" href="#quiz/apply">${icon('Building2')}<span class="grow"><b>修复与加固应用 · ${applied.length} 题</b><small>判断病因、选择方法 · 已练 ${applied.filter(x=>st.done.includes(x.num)).length} 题</small></span>${icon('ChevronRight')}</a>
    ${link('看图专练 · '+pictureCases.length+' 题','ScanLine','quiz/photos','photo-practice')}
  </div>
</div>`+
'<div class="homegrid"><div>'+titleRow('按章复习','<small>'+countPoints(Q)+' 个知识点　·　'+Q.length+' 道分级题</small>')+'<div class="panel">'+topicList+'</div></div>'+
'<div>'+titleRow('考前重点','', 'Clock3')+'<div id="plan" class="panel quick"></div><div class="panel quick progress">'+titleRow('我的进度',link('收藏 '+st.saved.length,'Bookmark','saved','lite'))+progress('已练口试题',st.done.length,allQuestions.length)+progress('已掌握术语',st.known.filter(k=>k.startsWith('0-')).length,cards[0].length)+progress('已掌握表达',st.known.filter(k=>k.startsWith('2-')).length,cards[2].length)+'<div class="links space">'+link('专业词汇','Layers','word/0-0','lite')+link('速练 10 句','Volume2',startWords(2,'quick'),'lite')+link('查看课件发问','CircleHelp','quiz/asked','lite')+'</div></div></div></div><div class="foot"><span>历史建筑修复课程复习</span><span>' + (N.length-1) + ' 份课件　/　' + P.length + ' 页　/　' + allQuestions.length + ' 道主问题与追问</span></div>';plan(st.plan)}
function progress(t,n,total){return '<div class="row"><span class="grow">'+t+'</span><b>'+n+' <small>/ '+total+'</small></b></div><div class="track"><i style="width:'+100*n/total+'%"></i></div>'}
// Focus ratings are self-assessments, independent of completed quizzes.
const ranked = [...Q].sort((a,b) => a.focus.rank - b.focus.rank);

const tiers={A:'必会',B:'理解',C:'了解'};
const focusPlans={
  10:['10 分钟','两道课堂看图题、三道砌体报告题。每题约 2 分钟，先口答再看提示。'],
  30:['30 分钟','覆盖 17 个 A 级知识点，共 19 题。每题约 90 秒，最后重讲一道难题。'],
  90:['90 分钟','先 A 后 B，共 49 题。每题约 90 秒，留 16 分钟重练难点。'],
  A:['A 必会','17 个知识点，2.6 拆成三道报告题。练习用英文独立回答并举例。'],
  B:['B 理解','理解原因和方法差异，练习应对追问。'],
  C:['C 了解','记住概念和关键词即可。'],
  weak: ['待加强', '只练自己标记的难点。能独立说出后，它会移出这组。']
};
st.ratings ??= {};
st.cursors ??= {};
function focusList(mode) {
  if (mode === 'weak') return ranked.filter(x => st.ratings[x.num] === 'weak');
  if (mode === '10') return ranked.slice(0,5);
  if (mode === '90') return ranked.filter(x => x.focus.level !== 'C');
  return ranked.filter(x => x.focus.level === (mode === '30' ? 'A' : mode));
}
const badge = x => `<span class="tier tier-${x.focus.level}">${x.focus.level} ${tiers[x.focus.level]}</span>`;
const focusLink = (mode,x) => 'focus/'+mode+'/'+x.num;
const focusStatus = x => ({weak:'待加强',ready:'能脱稿'})[st.ratings[x.num]] || '';
function focusRow(x,mode,active=false) {
  return `<a class="point-row${active?' current':''}" href="#${focusLink(mode,x)}" ${active?'aria-current="step"':''}>
    ${badge(x)}<span class="grow">${x.code}　${esc(x.focus.name)}</span>
    <small>${focusStatus(x)}</small>${icon('ChevronRight')}</a>`;
}
function focusTimeTabs(mode,home=false) {
  return '<div class="seg">'+['10','30','90'].map((t,j)=>home
    ? btn(focusPlans[t][0],'','plan('+j+')',t===mode?'on':'')
    : link(focusPlans[t][0],'','focus/'+t,t===mode?'on':'off')).join('')+'</div>';
}
function plan(i) {
  st.plan=i;save();
  const mode=['10','30','90'][i], list=focusList(mode);
  const known=list.filter(x=>st.ratings[x.num]==='ready').length;
  $('plan').innerHTML=focusTimeTabs(mode,true)+
    `<h3>${list.length} 题 · 能脱稿 ${known}</h3><p>${focusPlans[mode][1]}</p>`+
    link('进入重点复习','Play','focus/'+mode,'btn primary')+
    link('直接模拟口试','Mic','quiz/f'+mode,'btn');
}
function focusTabs(mode) {
  const weak=focusList('weak').length;
  return `<div class="focus-top">
    <div class="bar"><h1>考前重点</h1>
    ${link('待加强 '+weak,'RotateCcw','focus/weak',mode==='weak'?'btn primary':'btn')}</div>
    <div class="focus-tabs">${focusTimeTabs(mode)}<div class="seg">
    ${Object.keys(tiers).map(t=>link(focusPlans[t][0],'','focus/'+t,mode===t?'on':'off')).join('')}</div></div>
    <p class="focus-tip">${focusPlans[mode][1]}</p></div>`;
}
function ratePoint(status) {
  const mode=main.querySelector('.focus-wrap').dataset.mode, list=focusList(mode), id=st.cursors[mode];
  const index=list.findIndex(x=>x.num===id);
  if(index<0)return;
  st.ratings[id]=status;
  if(status==='weak') st.cursors.weak=id;
  const rest=[...list.slice(index+1),...list.slice(0,index)];
  const next=mode==='weak'
    ? list[index+1] || null
    : rest.find(x=>!st.ratings[x.num]);
  st.cursors[mode]=next?.num || 'end';
  save();
  history.replaceState(null,'','#focus/'+mode+'/'+st.cursors[mode]);
  render();
}
function focusReview(request,id) {
  const mode=[request,st.focusMode].find(m=>Object.hasOwn(focusPlans,m)) || '10';
  if (['10','30','90'].includes(mode)) st.plan=['10','30','90'].indexOf(mode);
  const list=focusList(mode);
  const ready=list.filter(x=>st.ratings[x.num]==='ready').length;
  const weak=list.filter(x=>st.ratings[x.num]==='weak').length;
  const pending=list.filter(x=>!st.ratings[x.num]);
  if (mode !== 'weak') st.focusMode=mode;
  const savedKey=st.cursors[mode];
  const key=id || (pending.length && st.ratings[savedKey] ? null : savedKey);
  const end=key==='end' && !pending.length && (mode!=='weak' || id==='end');
  const x=end ? null : list.find(q=>q.num===key) || pending[0] || list.find(q=>st.ratings[q.num]==='weak') || list[0];
  st.cursors[mode]=x?.num || 'end';
  save();
  const content=x ? focusCard(x,mode,list) : focusSummary(mode,list,ready,weak);
  const progressText=mode==='weak' ? `还有 ${weak} 个待加强` : `能脱稿 ${ready}　待加强 ${weak}　未自测 ${pending.length}`;
  const directory=`<aside class="panel pad focus-index">
    <div class="bar"><h3>${focusPlans[mode][0]} · ${list.length} 题</h3></div>
    <small>${progressText}</small>
    ${list.length && mode!=='weak'?'<div class="track"><i style="width:'+100*ready/list.length+'%"></i></div>':''}
    ${list.map(q=>focusRow(q,mode,q===x)).join('')}
  </aside>`;
  main.innerHTML=`<div class="focus-wrap" data-mode="${mode}">${focusTabs(mode)}
    <div class="focus-layout">${content}${directory}</div>
    <details class="focus-guide"><summary>分级依据与练习方法 · 复习建议</summary>

    <p>按十章复习稿确定优先级。A 要能独立口答，B 要能解释追问，C 只需认识概念。分级仅供安排时间。</p>
    <p>先读题，试着用英语说出机制和一条证据。自评会自动前进，所有时间档共用掌握记录。计时口试的已练记录单独保存。</p></details></div>`;
}
function currentFocusRoute() {
  const mode=main.querySelector('.focus-wrap').dataset.mode;
  return 'focus/'+mode+'/'+st.cursors[mode];
}
function focusSummary(mode,list,ready,weak) {
  const retry=list.find(x=>st.ratings[x.num]==='weak');
  const nextMode=mode==='weak'?'10':mode==='10'?'30':mode==='30'||mode==='A'?'B':mode==='C'?'A':'C';
  return `<section class="panel section">
    <h2>${list.length?'本轮自测完成':'暂时没有待加强的知识点'}</h2>
    <p class="space">${list.length?'能脱稿说出 '+ready+' 个，待加强 '+weak+' 个。':'练习时点「待加强」，就能在这里集中复习。'}</p>
    <div class="row space">
      ${retry?link('重练难点','RotateCcw',focusLink('weak',retry),'btn primary'):''}
      ${list.length?link('从头回看','BookOpen',focusLink(mode,list[0])):''}
      ${link('进入 '+focusPlans[nextMode][0],'ChevronRight','focus/'+nextMode,retry?'btn':'btn primary')}
    </div></section>`;
}
function speakLine(button){
  speak(button.querySelector('[lang="en"]').textContent);
}
function practiceLine([en,zh],kind){
  return `<button type="button" class="practice-line ${kind}" onclick="speakLine(this)" aria-label="朗读 ${esc(en)}　${esc(zh)}">
    ${icon('Volume2')}<span lang="en">${esc(en)}</span><span lang="zh-CN">${esc(zh)}</span>
  </button>`;
}
function languageAid(x,follow=false){
  const {terms,lead}=x.language;
  const lines=follow ? practiceLine(x.language.follow,'sentence') :
    terms.map(pair=>practiceLine(pair,'term')).join('')+
    '<div class="phrase-label">常用表达</div>'+practiceLine(lead,'sentence');
  return `<section class="language-aid${follow?' follow-aid':''}">
    <button type="button" class="aid-toggle" aria-expanded="${!st.hideLanguage}" onclick="toggleLanguage()">
      <strong>${follow?'追问表达':'重点词汇'+(st.hideLanguage?'与常用表达':'')}</strong>
      <span>${st.hideLanguage?'展开':'收起'}</span>${icon('ChevronRight')}
    </button>
    <div class="aid-content" ${st.hideLanguage?'hidden':''}>${lines}</div>
  </section>`;
}
function toggleLanguage(){
  st.hideLanguage=!st.hideLanguage;
  save();
  for(const aid of main.querySelectorAll('.language-aid')){
    const button=aid.querySelector('.aid-toggle');
    button.setAttribute('aria-expanded',String(!st.hideLanguage));
    button.querySelector('span').textContent=st.hideLanguage?'展开':'收起';
    if(!aid.classList.contains('follow-aid')){
      button.querySelector('strong').textContent=st.hideLanguage?'重点词汇与常用表达':'重点词汇';
    }
    aid.querySelector('.aid-content').hidden=st.hideLanguage;
  }
}

// The translated sentences follow the same boundaries as the spoken English.
function splitSpeech(text){
  return text.replace(/([.?!]) (?=[A-Z])/g,'$1\n').split('\n');
}
function pairedText(x,key,from=0,to=undefined){
  const en=splitSpeech(x[key]),zh=x.zh[key];
  const question=key==='q', tag=question?'span':'div';
  return en.map((s,i)=>`<${tag} class="speech-pair" data-part="${key}">
    <span class="speech-en" lang="en">${esc(s)}</span>
    <span class="speech-zh" lang="zh-CN">${esc(zh[i])}</span>
  </${tag}>`).slice(from,to).join('');
}
function translationSwitch(){
  return `<button type="button" class="translation-switch" aria-pressed="${!!st.noTranslation}" onclick="toggleTranslation()">${st.noTranslation?'显示译文':'隐藏译文'}</button>`;
}
function toggleTranslation(){
  st.noTranslation=!st.noTranslation;save();
  const button=main.querySelector('.translation-switch');
  button.setAttribute('aria-pressed',String(!!st.noTranslation));
  button.textContent=st.noTranslation?'显示译文':'隐藏译文';
  main.classList.toggle('hide-translation',!!st.noTranslation);
}
function listenTo(x,key,label){
  return btn(label,'Volume2',"speak(byQ['"+x.num+"']."+key+")",'lite');
}
function followUp(x){
  return `<details class="follow-question"><summary>考官追问</summary>
    ${pairedText(x,'u')}
    ${listenTo(x,'u','听追问')}${languageAid(x,true)}
    <details class="follow-response"><summary>追问参考回答</summary>
      ${pairedText(x,'v')}${listenTo(x,'v','听回答')}
    </details>
  </details>`;
}
function fullAnswer(x){
  return `<details class="model-response"><summary>示范答案</summary>
    ${pairedText(x,'a')}${listenTo(x,'a','听主答')}${comparison(x)}
  </details>`;
}
function focusAnswer(x){
  const length=splitSpeech(x.focus.en).length;
  return `<div class="point-answer"><div class="bar"><b>口试短答</b>${listenTo(x,'focus.en','听短答')}</div>
    ${pairedText(x,'a',0,length)}
    ${x.a===x.focus.en?'':`<details class="extend-answer"><summary>继续看完整回答</summary>
    ${pairedText(x,'a',length)}${listenTo(x,'a','听完整回答')}</details>`}
  </div>`;
}

function focusCard(x,mode,list) {
  const p=x.focus,i=list.indexOf(x);
  const turn=(step,ic,label)=>list[i+step]
    ?link(icon(ic)+'<span>'+label+'</span>','',focusLink(mode,list[i+step]),'lite')
    :'<span></span>';

  return `<article class="panel section quiz focus-card">
    <div class="row">${badge(x)}<small>${x.num} · ${x.t} · ${x.kind==='自拟'?'模拟题':x.kind}</small>
    <span class="point-pos">${i+1} / ${list.length}</span></div>
    <h2>${x.code}　${esc(p.name)}</h2>
    <div class="row speech-options">${listenTo(x,'q','听题')}${translationSwitch()}</div>
    <div class="point-question">${pairedText(x,'q')}</div>
    ${/看图/.test(x.kind)?questionImage(x.refs[0]):''}
    ${languageAid(x)}
    ${focusAnswer(x)}${comparison(x)}${followUp(x)}
    <div class="point-eval">${btn('待加强','RotateCcw',"ratePoint('weak')")}
      ${btn('能脱稿说','CircleCheck',"ratePoint('ready')",'btn primary')}</div>
    <div class="point-turn">${turn(-1,'ChevronLeft','上一个')}<small>${focusStatus(x)||'自评后自动前进'}</small>${turn(1,'ChevronRight','下一个')}</div>
    <details><summary>回看课件与计时练习</summary>${refs(x.refs)}
    <div class="row space">${link('章节笔记','BookOpen','note/'+topicIds[groups.indexOf(x.t)],'lite')}
    ${link('限时口试','Mic','quiz/all/'+x.num,'lite')}</div></details>
  </article>`;
}

function comparison(x){
  return x.table ? `<table class="pairs"><tbody>${x.table.map(([z,e])=>`<tr><th scope="row">${esc(z)}</th><td lang="en">${esc(e)}</td></tr>`).join('')}</tbody></table>`:'';
}
function note(i){
  st.note=i;save();
  const list=Q.filter(q=>q.t===topics[i]);
  const menu=side(topicIds.map(j=>[j,chapter(j),symbols[j],'note/'+j]),i);
  const points=list.map(x=>`<section class="concept">
    <div class="row">${badge(x)}<h3 class="grow">${x.code}　${esc(x.z)}</h3>${bookmark(x.num)}</div>
    ${x.table?comparison(x):`<p>${esc(x.h)}</p><p lang="en" class="en">${esc(x.focus.en)}</p>`}
    ${x.num==='Q60'?pairedText(x,'q'):''}
    <div class="row">${link('口答练习','Mic','quiz/t'+i+'/'+x.num,'lite')}
    ${link('自测','CircleCheck',focusLink(x.focus.level,x),'lite')}
    <details class="sources"><summary>课件原图 · ${x.refs.length}</summary>${refs(x.refs)}</details></div>
  </section>`).join('');
  const next=(i+1)%topics.length;
  main.innerHTML=head('知识梳理','按复习稿编号排列，点开课件原图可查看中英对照。',btn('搜索知识点','Search',"findAll('note')"))+
  `<div class="split">${menu}<article class="panel section"><div class="kicker">CHAPTER ${i+1}　/　${english[i]}</div>
  <h2>${topics[i]}</h2><div class="row space"><small class="grow">${countPoints(list)} 个知识点 · ${list.length} 道题</small>
  ${link('基础 3 题','Mic','quiz/b'+i,'lite')}${link('应用 '+casesByChapter[i].length+' 题','Building2','quiz/r'+i,'lite')}${link('本章词汇','Layers',startWords(0,String(i+1)),'lite')}${link('练习本章','Play','quiz/t'+i,'btn primary')}</div>${points}
  <div class="foot">${link('下一章 · '+topics[next],'ChevronRight','note/'+next,'lite')}</div></article></div>`;
}
function reader(key) {
  const page = byKey[key] || P[0];
  if ((course && course !== page.i) || !matchPage(page, pageQuery)) {
    course = page.i;
    pageQuery = '';
  }
  main.innerHTML = head(
    '中英逐页对照',
    '精选 ' + P.length + ' 页，保留原 PDF 页码。点图放大。',
    '<div class="row">' + languages() + bookmark(page.key) + '</div>'
  ) +
    '<div class="row"><select class="grow" aria-label="选择课件" id="course">' +
    N.map((title, index) => option(index, index ? two(index) + '　' + title : '全部课件', course)).join('') +
    '</select><input id="query" type="search" class="input grow" placeholder="关键词或页码，如 灰缝、bond、04-008" aria-label="搜索课件" value="' +
    esc(pageQuery) + '">' + btn('重置', '', 'clearFilter()') +
    '</div><div id="pagebar" class="space"></div><div id="pagebody"></div>';
  $('course').onchange = event => {
    course = Number(event.target.value);
    pageQuery = '';
    $('query').value = '';
    filterPages(true);
  };
  $('query').oninput = event => {
    pageQuery = event.target.value;
    filterPages(false);
  };
  $('query').onkeydown = event => {
    if (event.key === 'Enter') openChoice();
  };
  filterPages(false, true, page.key);
}
const matchPage=(p,q)=>!q||[p.key,p.title,p.zh,...p.en,p.extra].join(' ').toLowerCase().includes(q.trim().toLowerCase());
let results=[],pageOrigin='';
function setLang(t){st.lang=t;save();$('pagebody').dataset.lang=t;document.querySelectorAll('[data-choice]').forEach(b=>b.classList.toggle('on',b.dataset.choice===t))}
function languages(){return '<div class="seg lang">'+[['both','中英对照'],['en','英文'],['zh','中文']].map(([id,txt])=>'<button data-choice="'+id+'" class="'+(id===st.lang?'on':'')+'" onclick="setLang(this.dataset.choice)">'+txt+'</button>').join('')+'</div>'}

function clearFilter(){course=0;pageQuery='';$('query').value='';$('course').value='0';filterPages(false,true)}
function openChoice(){if(results.length)goto('page/'+$('choice').value)}
function filterPages(immediate,keep=false,preferredKey=st.page){
results=P.filter(x=>(!course||x.i===course)&&matchPage(x,pageQuery));
let idx=keep?results.findIndex(x=>x.key===preferredKey):0;
if(!results.length){document.querySelector('.title .square').hidden=true;$('pagebar').innerHTML='';$('pagebody').innerHTML=empty('没有匹配的课件页。试试更短的关键词。',btn('显示所有页','','clearFilter()'));return}
idx=Math.max(0,idx);let x=results[idx];if(immediate&&st.page!==x.key){goto('page/'+x.key);return}
$('pagebar').innerHTML='<div class="row">'+square('ChevronLeft','上一页','stepPage(-1)')+'<select id="choice" aria-label="选择页面" class="grow" onchange="openChoice()">'+results.map(r=>option(r.key,r.key+'　'+r.title,x.key)).join('')+'</select>'+square('ChevronRight','下一页','stepPage(1)')+'<small>'+(idx+1)+' / '+results.length+'</small></div>';
if(!keep&&pageQuery.trim()){
$('pagebody').innerHTML='<div class="panel space">'+results.map(r=>row('page/'+r.key,'<span class="tag soft">'+r.key+'</span>',r.title,(r.zh||r.extra).slice(0,72))).join('')+'</div>';document.querySelector('.title .square').hidden=true;return}
showPage(x)}
function stepPage(n){let pos=$('choice').selectedIndex+n;if(pos>=0&&pos<results.length)goto('page/'+results[pos].key);else toast(n===1?'已到最后一页':'已到第一页')}
const zoomLevels = [1, 1.5, 2, 3, 4];

function zoom(key) {
  const page = byKey[key];
  if (!page?.img) return;
  const caption = esc(page.key + '　' + page.title);
  dlg.className = 'zoom slide-dialog';
  dlg.innerHTML = '<div class="slide-toolbar"><b class="slide-title">' + caption + '</b>' +
    '<div class="row slide-tools">' +
    '<button type="button" class="square" id="zoom-out" aria-label="缩小">' + icon('Minus') + '</button>' +
    '<button type="button" class="btn" id="zoom-reset">适合屏幕</button>' +
    '<button type="button" class="square" id="zoom-in" aria-label="放大">' + icon('Plus') + '</button>' +
    square('X', '关闭原图', 'dlg.close()') + '</div></div>' +
    '<div id="slide-viewport" class="slide-viewport" tabindex="0" aria-label="课件原图，可滚动查看">' +
    '<button id="slide-target" type="button" aria-label="放大图片">' +
    '<img id="slide-full" src="' + esc(page.img) + '" alt="' + esc(page.title) + '"></button></div>';

  let level = 0;
  const viewport = $('slide-viewport');
  const target = $('slide-target');
  const picture = $('slide-full');
  const zoomIn = $('zoom-in');
  const zoomOut = $('zoom-out');
  const reset = $('zoom-reset');

  function displayZoom(centerX = 0.5, centerY = 0.5) {
    zoomOut.disabled = level === 0;
    zoomIn.disabled = level === zoomLevels.length - 1;
    reset.textContent = level === 0 ? '适合屏幕' : Math.round(100 * zoomLevels[level]) + '%';
    reset.title = '恢复适合屏幕';
    target.setAttribute('aria-label', level === 0 ? '放大图片' : '恢复适合屏幕');
    target.classList.toggle('zoomed', level > 0);
    if (!picture.naturalWidth) return;
    const imageRatio = picture.naturalWidth / picture.naturalHeight;
    const fitWidth = Math.min(viewport.clientWidth, viewport.clientHeight * imageRatio, picture.naturalWidth);
    target.style.width = Math.floor(fitWidth * zoomLevels[level]) + 'px';
    if (level === 0) {
      viewport.scrollTo(0, 0);
      return;
    }
    viewport.scrollTo(
      target.offsetWidth * centerX - viewport.clientWidth / 2,
      target.offsetHeight * centerY - viewport.clientHeight / 2
    );
  }

  function changeLevel(nextLevel) {
    const currentX = (viewport.scrollLeft + viewport.clientWidth / 2) / Math.max(target.offsetWidth, viewport.clientWidth);
    const currentY = (viewport.scrollTop + viewport.clientHeight / 2) / Math.max(target.offsetHeight, viewport.clientHeight);
    level = nextLevel;
    displayZoom(currentX, currentY);
  }

  zoomIn.onclick = () => changeLevel(level + 1);
  zoomOut.onclick = () => changeLevel(level - 1);
  reset.onclick = () => changeLevel(0);
  target.onclick = event => {
    if (level > 0) {
      changeLevel(0);
      return;
    }
    const box = target.getBoundingClientRect();
    const x = event.detail ? (event.clientX - box.left) / box.width : 0.5;
    const y = event.detail ? (event.clientY - box.top) / box.height : 0.5;
    level = 2;
    displayZoom(x, y);
  };
  picture.onload = () => displayZoom();
  picture.onerror = () => {
    target.disabled = true;
    viewport.insertAdjacentHTML('beforeend', '<p class="empty">图片暂时无法加载，可以关闭后重试。</p>');
  };
  dlg.showModal();
  displayZoom();
  const observer = new ResizeObserver(() => displayZoom());
  observer.observe(viewport);
  dlg.addEventListener('close', () => observer.disconnect(), {once: true});
}
function showPage(page) {
  rememberCoursePage(page);
  const questions = Q.filter(question => question.refs.includes(page.key));
  const topicIndex = topics.indexOf(questions[0].t);
  const studyNote = page.extra
    ? '<p class="en">' + esc(page.extra) + '</p>'
    : '';
  const englishText = page.en.map(block =>
    '<p class="en">' + esc(block).replaceAll(' • ', '<br>• ') + '</p>'
  ).join('');
  const chinese = '<section class="chinese bilingual-column" lang="zh-CN">' +
    '<h3>中文复习笔记</h3><p class="zh">' + esc(page.zh) + '</p></section>';
  const english = '<section class="english bilingual-column" lang="en">' +
    '<div class="row"><h3 class="grow">English</h3>' +
    btn('朗读', 'Volume2', 'readPageEnglish()', 'lite') + '</div>' +
    studyNote + englishText + '</section>';
  const previousContext = pageOrigin
    ? '<div class="space">' + link(
      pageOrigin.startsWith('focus') ? '返回重点复习' : pageOrigin.startsWith('quiz') ? '返回口试题' : '返回知识点',
      'ArrowLeft', pageOrigin, 'lite'
    ) + '</div>'
    : '';
  document.querySelector('.title .square').outerHTML = bookmark(page.key);
  $('pagebody').dataset.lang = st.lang;
  $('pagebody').innerHTML = previousContext +
    '<article class="panel pad text bilingual-article">' +
    '<div class="row bilingual-heading"><div class="grow"><div class="kicker">' + esc(N[page.i]) +
    '　/　原课件第 ' + page.j + ' 页</div><h2>' +
    esc(page.title) + '</h2></div></div>' + slideImage(page) +
    '<div class="bilingual-content">' + chinese + english + '</div>' +
    '<div class="divider">' + link('关联笔记 · ' + topics[topicIndex], 'BookOpen', 'note/' + topicIndex, 'lite') +
    '</div>' + questions.sort((a,b)=>a.focus.rank-b.focus.rank).map(question => focusRow(question,question.focus.level)).join('') + '</article>' +
    '<div class="foot">' + btn('上一页', 'ArrowLeft', 'stepPage(-1)') +
    '<span class="grow"></span>' +
    btn('下一页', 'ArrowRight', 'stepPage(1)', 'btn primary') +
    '</div>';
}

function readPageEnglish() {
  const page = byKey[st.page];
  speak([page.extra, ...page.en].filter(Boolean).join(' '));
}
const modes={all:'全部 '+allQuestions.length+' 题',basic:'基础 30 题',apply:'应用 '+applied.length+' 题',photos:'看图专练 '+pictureCases.length+' 题',core:'分级 60 题',fA:'A 必会',fB:'B 理解',fC:'C 了解',f10:'重点 · 10 分钟',f30:'重点 · 30 分钟',f90:'重点 · 90 分钟',asked:'课件发问',saved:'我的收藏',...Object.fromEntries(groups.map((g,i)=>['t'+i,'分级 · '+chapter(i)])),...Object.fromEntries(groups.map((g,i)=>['b'+i,'基础 · '+chapter(i)])),...Object.fromEntries(groups.map((g,i)=>['r'+i,'应用 · '+chapter(i)]))};
function quizList(mode){
if(mode.startsWith('f'))return focusList(mode.slice(1));
if(mode==='all')return allQuestions;
if(mode==='core')return Q;
if(mode==='basic')return basics;
if(mode==='apply')return applied;
if(mode==='photos')return pictureCases;
if(/^r\d+$/.test(mode))return casesByChapter[Number(mode.slice(1))];
if(mode.startsWith('b'))return basics.filter(x=>mode==='b'+groups.indexOf(x.t));
if(mode==='saved')return allQuestions.filter(x=>st.saved.includes(x.num));
return Q.filter(x=>mode==='asked'&&/课|原题/.test(x.kind)||mode==='t'+groups.indexOf(x.t))}
let activeQ,queue=[],qindex=0;
function quiz(mode,num){mode=Object.hasOwn(modes,mode)?mode:'all';queue=quizList(mode);qindex=Math.max(0,queue.findIndex(x=>x.num===num));let x=activeQ=queue[qindex];st.mode=mode;
if(x)st.q=x.num;save();
const title=mode==='photos'?'看图专练':isApplied(x)?'修复与加固应用':x?.related?'基础口试':'模拟口试';
const tip=isApplied(x)?'先说你的判断，再解释原因。':x?.related?'用一两句英语回答，再举例。':'先开口回答，再看示范与追问。';
let top=head(title,tip,btn('随机抽题','Shuffle','mixQ()'));
let filter='<div class="row quiz-picker"><select aria-label="选择题组" onchange="goto(\'quiz/\'+this.value)">'+Object.entries(modes).map(([k,t])=>option(k,t,mode)).join('')+'</select>'+(x?'<select aria-label="选择英文题" class="grow" onchange="goto(\'quiz/\'+st.mode+\'/\'+this.value)">'+queue.map(y=>option(y.num,y.code+'　'+y.z+' · '+y.q,x.num)).join('')+'</select>':'')+'</div>';
if(!x){main.innerHTML=top+filter+'<div class="space">'+empty('还没有收藏的题目。点题目右上角的书签即可收藏。',link('浏览全部题目','List','quiz/all'))+'</div>';return}
let index=topicIds[groups.indexOf(x.t)];rest=st.limit;
const related=byQ[x.related];
main.innerHTML=top+filter+`<section class="panel section quiz space">
  <div class="row"><span class="tag">${x.code}　${x.t}</span>
    ${related?'':link(badge(x),'',focusLink(x.focus.level,x),'tier-link')}
    <small>${x.kind}</small></div>
  <div class="row speech-options">${listenTo(x,'q','听题')}${translationSwitch()}<span class="grow"></span>${bookmark(x.num)}</div>
  <h2 class="question">${pairedText(x,'q')}</h2>
  ${/看图/.test(x.kind)?questionImage(x.refs[0]):''}${languageAid(x)}`+
'<div class="row"><span id="clock" class="timer"></span><select aria-label="设定时间" onchange="st.limit=+this.value;save();resetClock()">'+[20,30,45,60,90].map(n=>option(n,n+' 秒',st.limit)).join('')+'</select>'+btn('开始计时','Play','timer()','btn primary start')+square('RotateCcw','重置计时','resetClock()')+'<small id="timeTip"></small></div><div class="track"><i id="gauge"></i></div><div class="space">'+
  (related?'':'<details><summary>答题要点</summary><div class="hint"><b>'+esc(x.z)+'</b><p>'+esc(x.h)+'</p></div></details>')+
  fullAnswer(x)+followUp(x)+
  `<small>自拟示范答案，供口试练习使用。</small></div>
  <div class="foot">${btn('上一题','ChevronLeft','nextQ(-1)')}<small>${qindex+1} / ${queue.length}</small><span class="grow"></span><span id="donebutton"></span>${btn('下一题','ChevronRight','nextQ(1)','btn primary')}</div></section>
  <div class="panel pad space">${titleRow(related?'关联复习':'回看依据',link('章节笔记','BookOpen','note/'+index,'lite'))}
  ${related?link('关联分级题 · '+related.z,'ChevronRight','quiz/core/'+related.num,'lite'):''}${refs(x.refs)}</div>`;
paintClock();donebutton()}
function donebutton(){$('donebutton').innerHTML=btn(st.done.includes(st.q)?'已练习':'标记已练','CircleCheck','toggle(st.done,st.q);donebutton()',st.done.includes(st.q)?'btn good':'btn')}
function nextQ(n){goto('quiz/'+st.mode+'/'+queue[(qindex+n+queue.length)%queue.length].num)}
function mixQ(){if(queue.length<2){toast('此题组没有其他题目');return}nextQ(1+Math.floor(Math.random()*(queue.length-1)))}
function paintClock(){$('clock').textContent=rest+'s';$('gauge').style.width=100*rest/st.limit+'%';$('timeTip').textContent=rest?'':'时间到，试着用一句话收尾。';document.querySelector('.start').innerHTML=icon(clock?'Pause':'Play')+(clock?'暂停':rest===st.limit?'开始计时':rest?'继续':'再来一次')}
function resetClock(){clearInterval(clock);clock=null;rest=st.limit;paintClock()}
function timer(){if(clock){clearInterval(clock);clock=null}else{if(!rest)rest=st.limit;deadline=Date.now()+rest*1000;clock=setInterval(()=>{rest=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!rest){clearInterval(clock);clock=null}paintClock()},125)}paintClock()}
const situations=['开场与组织','看图与描述','解释机理','比较与建议','证据与局限','澄清与追问'];
const quickPhrases=[11,2,20,21,22,33,1,28,6,15];
const wordRoute=(g,i,filter='')=>'word/'+g+'-'+i+(filter?'/'+filter:'');
const cardKey=(g,i)=>g+'-'+i;
let wordData,wordOrder=[],wordFilter='';
function wordSet(g,filter){
  if(g===2&&filter==='quick')return quickPhrases;
  return cards[g].map((_,i)=>i).filter(i=>!filter||String(cards[g][i][4])===filter);
}
function startWords(g,filter=''){
  return wordRoute(g,wordSet(g,filter)[0],filter);
}
function word(id,filter=''){
  if(!/^[0-3]-\d+$/.test(id))return goto('word/0-0');
  const [g,i]=id.split('-').map(Number);
  if(g!==3&&!cards[g][i])return goto('word/0-0');
  const heading=head('词汇与表达','先自己说一遍，再翻面听英文。',btn('查找','Search',"findAll('word')"));
  const tabs='<div class="seg word-tabs">'+[0,2,1,3].map(j=>link(cardnames[j],'','word/'+j+'-0',g===j?'on':'off')).join('')+'</div>';
  st.word=id;
  if(g===3){
    st.wordFilter='';save();
    main.innerHTML=heading+tabs+'<div class="reading panel section space">'+more[0]+'<h2>8 分钟自测</h2>'+more[1]+'</div>';
    return;
  }
  const labels=g===0?topics:g===2?situations:[];
  const options=[['','全部'+cardnames[g]]];
  if(g===2)options.push(['quick','考前速练 10 句']);
  labels.forEach((name,j)=>options.push([String(j+1),g===0?chapter(j):name]));
  wordFilter=options.some(([k])=>k===filter)&&wordSet(g,filter).includes(i)?filter:'';
  st.wordFilter=wordFilter;save();
  wordOrder=wordSet(g,wordFilter);
  const pos=wordOrder.indexOf(i),size=wordOrder.length;
  wordData=cards[g][i];
  const [zh,en,example,translation,group,num]=wordData, q=byQ[num];
  const label=labels[group-1]||'缩写与读音';
  const known=wordOrder.filter(j=>st.known.includes(cardKey(g,j))).length;
  const selector=labels.length?`<select aria-label="${g===0?'按章节选词':'按口试场景选句'}" onchange="goto(this.value)">${options.map(([k,t])=>option(startWords(g,k),t+(k==='quick'?'':' · '+wordSet(g,k).length),startWords(g,wordFilter))).join('')}</select>`:'';
  const picker=`<select aria-label="跳到指定闪卡" onchange="goto(this.value)">${wordOrder.map((j,n)=>option(wordRoute(g,j,wordFilter),(n+1)+'. '+cards[g][j][wordDir?1:0],wordRoute(g,i,wordFilter))).join('')}</select>`;
  const answer=`<div id="reverse" hidden>
    <div class="en accent">${esc(wordDir?zh:en)}</div>
    <div class="word-example"><p lang="${g===1?'zh-CN':'en'}">${esc(example)}</p>${translation?'<p>'+esc(translation)+'</p>':''}</div>
    <div class="row middle">${btn(g===2?'听句型':'听英文','Volume2','sayWord()','lite')}
    ${translation?btn('听例句','Volume2','sayWord(true)','lite'):''}
    ${btn('收起','EyeOff','flip()','lite')}</div>
    ${link(q.code+'　'+esc(q.z)+' · 练口答','Mic','quiz/all/'+num,'lite related-quiz')}
  </div>`;
  main.innerHTML=heading+tabs+`<div class="word-picker">${selector}${picker}</div>
    <article class="panel cardbox word-card">
      <div class="row"><span class="tag">${pos+1} / ${size}</span><small class="grow">${esc(label)}</small>
      ${btn('换方向','RefreshCw','wordDir=!wordDir;word(st.word,wordFilter)','lite')}${bookmark('W'+id)}</div>
      <div class="flash"><h2>${esc(wordDir?en:zh)}</h2>
      <div id="flip">${btn('查看答案','Eye','flip()','btn primary')}</div>${answer}</div>
      <div class="row middle word-controls">
      ${btn('上一张','ChevronLeft','stepWord(-1)')}
      ${btn('随机','Shuffle','stepWord(1+Math.floor(Math.random()*(wordOrder.length-1)))')}
      ${btn(st.known.includes(id)?'已掌握':'标记掌握','Check','markWord(this)',st.known.includes(id)?'btn good':'btn')}
      ${btn('下一张','ChevronRight','stepWord(1)','btn primary')}</div>
    </article>
    <div id="word-progress" class="space">${progress('本组已掌握',known,size)}</div>
    <details class="panel pad space word-index"><summary>浏览本组全部内容 · ${size}</summary>
    ${wordOrder.map(j=>{
      const [a,b,c,d]=cards[g][j];
      return `<a href="#${wordRoute(g,j,wordFilter)}"><strong>${esc(a)}</strong><span class="accent">${esc(b)}</span><span>${esc(c)}</span>${d?'<small>'+esc(d)+'</small>':''}</a>`;
    }).join('')}</details>`;
}
function markWord(el){
  const on=toggle(st.known,st.word);
  el.classList.toggle('good',on);
  el.innerHTML=icon('Check')+(on?'已掌握':'标记掌握');
  const g=Number(st.word[0]);
  $('word-progress').innerHTML=progress('本组已掌握',wordOrder.filter(j=>st.known.includes(cardKey(g,j))).length,wordOrder.length);
}
function flip(){$('flip').hidden=!$('flip').hidden;$('reverse').hidden=!$('flip').hidden}
function stepWord(n){
  const [g,i]=st.word.split('-').map(Number);
  const next=(wordOrder.indexOf(i)+n+wordOrder.length)%wordOrder.length;
  goto(wordRoute(g,wordOrder[next],wordFilter));
}
function sayWord(example=false){
  const [z,en,ex]=wordData;
  if(example)return speak(ex);
  const text=st.word[0]==='1'&&/^[a-z]/.test(z)?z:en;
  speak(text.replaceAll('…',', ').replaceAll(' / ','. ').replace(/[, ]+$/,''));
}
const searchable=[];

topics.forEach((t,i)=>searchable.push(['note/'+i,'第 '+(i+1)+' 章',t,Q.filter(x=>x.t===t).map(x=>[x.code,x.z,x.h,x.focus.en,x.table?.flat().join(' ')].join(' ')).join(' ')]));
for(let x of allQuestions)searchable.push([(isApplied(x)?'quiz/apply/':x.related?'quiz/basic/':'quiz/all/')+x.num,x.num,x.q,[x.code,x.t,x.z,x.h,x.a,x.u,x.v,...Object.values(x.zh).flat(),x.table?.flat().join(' '),x.language.terms.flat().join(' '),...x.language.lead,...x.language.follow].join(' ')]);
cards.forEach((a,g)=>a.forEach((r,i)=>searchable.push(['word/'+g+'-'+i,'闪卡',r[0]+' · '+r[1],[r[2],r[3],g===2?situations[r[4]-1]:g===0?topics[r[4]-1]:''].join(' ')])));
reindexPages();
function findAll(scope='all'){
dlg.className='';dlg.innerHTML='<div class="row pad">'+icon('Search')+'<input type="search" id="global" aria-label="搜索所有资料" placeholder="搜索中英文、题号或页码" class="input grow" oninput="updateSearch()">'+square('X','关闭','dlg.close()')+'</div><div class="row" style="padding:10px 16px"><select id="scope" aria-label="搜索范围" onchange="updateSearch()">'+[['all','全部资料'],['note','章节笔记'],['quiz','口试题'],['page','课件页'],['word','闪卡']].map(([k,t])=>option(k,t,scope)).join('')+'</select><small id="hits"></small></div><div class="results" id="matches"></div>';dlg.showModal();$('global').focus();updateSearch()}
function updateSearch(){let text=$('global').value.trim().toLowerCase(),type=$('scope').value;let arr=searchable.filter(a=>(type==='all'||a[0].startsWith(type+'/'))&&a.slice(1).join(' ').toLowerCase().includes(text));if(text)arr.sort((a,b)=>rank(b)-rank(a));function rank(a){return (a[1].toLowerCase()===text?5:0)+(a[2].toLowerCase().includes(text)?2:0)}
$('hits').textContent=arr.length+' 条结果';$('matches').innerHTML=arr.map(([to,id,t,sub])=>{let i=Math.max(0,sub.toLowerCase().indexOf(text)-16);return '<a class="item tight" href="#'+to+'" onclick="dlg.close()"><span class="tag soft">'+id+'</span><div class="grow"><strong>'+esc(t)+'</strong><small>'+esc(sub.slice(i,i+67))+'</small></div>'+icon('ChevronRight')+'</a>'}).join('')||empty('没有找到，试试更短的关键词。');$('matches').scrollTop=0}
function saved(){let qs=allQuestions.filter(x=>st.saved.includes(x.num));main.innerHTML=head('我的收藏','收藏的课件、问题和闪卡保存在当前浏览器中。',qs.length?link('练习收藏题','Mic','quiz/saved','btn primary'):'')+(st.saved.length?'<div class="panel">'+st.saved.slice().reverse().map(id=>{
let x=byQ[id],p=byKey[id],card=cards[id[1]]?.[+id.slice(3)];
return '<div class="item tight">'+bookmark(id)+'<div class="grow">'+(x?qlink(x,'saved',x.q):p?tiny('page/'+id,id,N[p.i]+' · '+p.title):card?tiny('word/'+id.slice(1),'闪卡',card[0]+'　'+card[1]):'')+'</div></div>'}).join('')+'</div>':empty('还没有收藏。使用题目、课件或闪卡右上角的书签，留待考前复习。',link('开始口试练习','Mic','quiz','btn primary')))}
function render(){halt();main.classList.toggle('hide-translation',!!st.noTranslation);if(dlg.open)dlg.close();let [tab,a,b]=location.hash.slice(1).split('/');tab=tab||'home';const previousRoute=route;if(tab==='page'&&previousRoute!=='page')pageOrigin=route==='focus'?currentFocusRoute():route==='quiz'?'quiz/'+st.mode+'/'+st.q:route==='note'?'note/'+st.note:'';route=tab;
$('nav').innerHTML=nav.map(([k,t])=>link(t,'',k,'navlink '+(k===tab?'active':''))).join('');document.querySelector('.tools .square').classList.toggle('active',tab==='saved');
if(tab==='focus'){
  focusReview(a,b);
  const index=main.querySelector('.focus-index'), current=index.querySelector('.current');
  if (current && index.scrollHeight>index.clientHeight) {
    index.scrollTop=current.getBoundingClientRect().top-index.getBoundingClientRect().top-index.clientHeight/2;
  }
}
else if(tab==='note')note(topicIds.includes(Number(a))?Number(a):st.note);
else if(tab==='page'){
  const page = a ? resolvePage(a) : lastCoursePage();
  if (a && page && page.key !== a) history.replaceState(null, '', '#page/' + page.key);
  if (!a || previousRoute !== 'page') {
    course = page?.i || 0;
    pageQuery = '';
  }
  reader(page?.key);
}
else if(tab==='quiz')quiz(a||st.mode,a?b:st.q);
else if(tab==='word')word(a||st.word,a?b:st.wordFilter);
else if(tab==='saved')saved();
else home();
if(temp)main.insertAdjacentHTML('beforeend','<p class="hint">浏览器未提供本地存储，进度仅在本次打开期间有效。</p>');
window.scrollTo(0,0)}
window.addEventListener('hashchange',render);history.scrollRestoration='manual';
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dlg.open)findAll();return}if(dlg.open){if(e.key==='Enter'&&e.target.id==='global')$('matches').querySelector('a')?.click();return}if(e.target.closest('select, input, textarea, button, summary')||e.ctrlKey||e.altKey||e.metaKey)return;
let n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
if(n){if(route==='page'&&results.length)stepPage(n);if(route==='word'&&st.word[0]!=='3')stepWord(n);if(route==='quiz'&&queue.length)nextQ(n)}
if(e.code==='Space'&&route==='word'&&$('flip')){e.preventDefault();flip()}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});render();
