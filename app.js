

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
const nav=[['home','复习首页'],['note','知识梳理'],['page','中英对照'],['quiz','模拟口试'],['word','术语闪卡']];
const topics=['保护原则与结构鉴定','传统木结构','砌体结构','钢筋混凝土','历史铁与钢结构','历史建筑迁移','建筑饰面与水刷石','易错点核对','看现象，找原因'],english=['Conservation & assessment','Traditional timber structures','Masonry structures','Reinforced concrete','Historic iron and steel','Building relocation','Architectural finishes','Reading the original slides','From symptoms to evidence'],symbols=['Landmark','Trees','BrickWall','Building2','Factory','Truck','Paintbrush','CircleAlert','ScanLine'],groups=[...new Set(Q.map(x=>x.t))],first=[1,6,13,22,27,34,38],short=['保护与鉴定流程','传统木构抗震','砌体两种破坏','灰缝弯拉试验','纵横墙连接','楼板与支承墙','钢筋锈蚀机理','铁与钢的鉴别','整体迁移传力','同济校门看图'];
const byKey=Object.fromEntries(P.map(x=>[x.key,x])),byQ=Object.fromEntries(Q.map(x=>[x.num,x])),planIds=[[1,14,23,38],[1,8,14,17,18,19,23,27,34,38],[2,8,19,34,3,23,15,33,39,21,26,41]],plans=['四题快速热身','十题覆盖七个专题','三组综合模拟'],descs=['每题先说 45 秒，再用 20 秒回答追问。最后重讲最卡的两题。','优先完成 10 题，重点复述 Q17–19 的连接与试验问题。','先用 15 分钟读笔记，再练课件发问。按传力、证据、方案权衡三组完成 12 题，最后回看原页。'];
const cards=[vocab[1],vocab[2],vocab[0]],cardnames=['专业术语','缩写与读音','应答句型','口答示范'],keyName='rehab.study.2',lastPageKey='rehab.study.last-page';
let st={lang:'both',done:[],saved:[],known:[],plan:0,q:'Q01',page:null,note:0,word:'0-0',mode:'all',limit:45},temp=false;
try{const data=localStorage.getItem(keyName);if(data)Object.assign(st,JSON.parse(data));else st.saved=JSON.parse(localStorage.getItem('heritage.oral.v1')||'[]').filter(x=>byQ[x])}catch{temp=true}
let toastID,clock=null,rest=st.limit,deadline=0,scrolls={},route='',course=0,pageQuery='',wordDir=false;
function save(){try{localStorage.setItem(keyName,JSON.stringify(st))}catch{temp=true}}
// Keep original PDF numbers in links and progress. Some pages were merged.
const mergedPages = {
  '01-048': '01-047', '01-073': '01-075', '02-046': '02-045',
  '09-011': '09-064', '09-015': '09-016', '09-065': '09-064',
  '10-002': '10-086', '10-033': '10-032', '10-034': '10-032'
};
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
  ? link('继续复习', 'BookOpen', 'page/' + previous.key, 'btn primary resume-reading')
  : link('浏览中英对照', 'BookOpen', 'page');
const readingPosition = previous
  ? '<p class="resume-location">上次阅读　' + esc(N[previous.i]) + ' · 第 ' + previous.j + ' 页</p>'
  : '';
const quizAction = link(st.done.length ? '继续模拟口试' : '开始模拟口试', 'Mic', 'quiz',
  previous ? 'btn' : 'btn primary');
const homeActions = previous ? readingAction + quizAction : quizAction + readingAction;
let topicList=groups.map((g,i)=>{let set=Q.filter(x=>x.t===g),done=set.filter(x=>st.done.includes(x.num)).length;
return row('note/'+i,'<div class="ico t'+i+'">'+icon(symbols[i])+'</div>',topics[i],english[i],'<span class="meta">'+(done?done+'/'+set.length+' 已练':set.length+' 道题')+'</span>')}).join('');
main.innerHTML='<section class="hero">'+$('drawing').innerHTML+'<div class="intro"><div class="eyebrow">英文口试复习　/　ORAL EXAM</div><h1 class="display">历史建筑修复与加固</h1><p class="subtitle">Rehabilitation and Strengthening of Historic Buildings</p><div class="row actions">'+homeActions+'</div>'+readingPosition+'</div></section>'+
'<div class="homegrid"><div>'+titleRow('专题复习','<small>7 个专题　·　42 道口试题</small>')+'<div class="panel">'+topicList+'</div><div class="row space">'+link('看现象，找原因','ScanLine','note/8')+link('核对课件易错点','CircleAlert','note/7')+'</div></div>'+
'<div>'+titleRow('考前速练','', 'Clock3')+'<div id="plan" class="panel quick"></div><div class="panel quick progress">'+titleRow('我的进度',link('收藏 '+st.saved.length,'Bookmark','saved','lite'))+progress('已练口试题',st.done.length,42)+progress('已掌握术语',st.known.filter(k=>k.startsWith('0-')).length,cards[0].length)+'<div class="links space">'+link('复习术语','Layers','word','lite')+link('查看课件发问','CircleHelp','quiz/asked','lite')+'</div></div></div></div><div class="foot"><span>历史建筑修复课程复习</span><span>10 份课件　/　' + P.length + ' 页　/　42 道主问题与追问</span></div>';plan(st.plan)}
function progress(t,n,total){return '<div class="row"><span class="grow">'+t+'</span><b>'+n+' <small>/ '+total+'</small></b></div><div class="track"><i style="width:'+100*n/total+'%"></i></div>'}
function plan(i){st.plan=i;save();let l=planIds[i],mode='p'+i;
$('plan').innerHTML='<div class="seg">'+[10,30,90].map((n,j)=>btn(n+' 分钟','','plan('+j+')',i===j?'on':'')).join('')+'</div><h3>'+plans[i]+'</h3><p>'+descs[i]+'</p><div class="space">'+l.slice(0,4).map(n=>qlink(Q[n-1],mode,short[planIds[1].indexOf(n)]||Q[n-1].z)).join('')+'</div>'+link('开始练习 · '+l.length+' 题','Play','quiz/'+mode,'btn primary')}
function note(i){
st.note=i;save();let [body,ref]=notes[[1,2,3,4,5,6,7,8,0][i]],list=topics.map((n,j)=>[j,n,symbols[j],'note/'+j]);
let items=Q.filter(x=>x.t===groups[i]);let menu=side(list,i);
let next=(i+1)%9;
main.innerHTML=head('知识梳理','从结构机制、检测证据到修复方案。点页码查看原图。',btn('搜索知识点','Search','findAll(\'note\')'))+'<div class="split">'+menu+'<article class="panel section"><div class="row"><div class="grow"><div class="kicker">'+english[i]+'</div><h2>'+topics[i]+'</h2></div>'+(i<7?link('练习本专题','Mic','quiz/t'+i,'btn primary'):'')+'</div><div class="reading">'+body+'</div>'+(ref.length?'<div class="divider"><h3>课件定位</h3></div>'+refs(ref):'')+(items.length?'<div class="divider"><h3>试着用英文回答</h3></div>'+items.map(x=>qlink(x,'t'+i,x.q)).join(''):'')+'<div class="foot">'+link('回首页','LayoutGrid','home','lite')+link(topics[next]+' →','','note/'+next,'btn')+'</div></article></div>'}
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
  const topicIndex = [0, 1, 1, 2, 2, 2, 2, 3, 4, 5, 6][page.i];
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
      pageOrigin.startsWith('quiz') ? '返回口试题' : '返回知识点',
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
    '</div>' + questions.map(question => qlink(question)).join('') + '</article>' +
    '<div class="foot">' + btn('上一页', 'ArrowLeft', 'stepPage(-1)') +
    '<span class="grow"></span>' +
    btn('下一页', 'ArrowRight', 'stepPage(1)', 'btn primary') +
    '</div>';
}

function readPageEnglish() {
  const page = byKey[st.page];
  speak([page.extra, ...page.en].filter(Boolean).join(' '));
}
const modes={all:'全部 42 题',asked:'课件发问',saved:'我的收藏',p0:'速练 · 10 分钟',p1:'速练 · 30 分钟',p2:'速练 · 90 分钟',...Object.fromEntries(groups.map((g,i)=>['t'+i,topics[i]]))};
function quizList(mode){
if(mode.startsWith('p'))return planIds[+mode[1]].map(n=>Q[n-1]);
return Q.filter(x=>mode==='all'||mode==='asked'&&/课|原题/.test(x.kind)||mode==='saved'&&st.saved.includes(x.num)||mode==='t'+groups.indexOf(x.t))}
let activeQ,queue=[],qindex=0;
function quiz(mode,num){mode=modes[mode]?mode:'all';queue=quizList(mode);qindex=Math.max(0,queue.findIndex(x=>x.num===num));let x=activeQ=queue[qindex];st.mode=mode;
if(x)st.q=x.num;save();let top=head('模拟口试','先用英文作答，再看提示与示范。追问建议用 20 秒回答。',btn('随机抽题','Shuffle','mixQ()'));
let filter='<div class="row"><select aria-label="选择题组" onchange="goto(\'quiz/\'+this.value)">'+Object.entries(modes).map(([k,t])=>option(k,t,mode)).join('')+'</select>'+(x?'<select aria-label="选择英文题" class="grow" onchange="goto(\'quiz/\'+st.mode+\'/\'+this.value)">'+queue.map(y=>option(y.num,y.num+'　'+y.q,x.num)).join('')+'</select>':'')+'</div>';
if(!x){main.innerHTML=top+filter+'<div class="space">'+empty('还没有收藏的题目。点题目右上角的书签即可收藏。',link('浏览全部题目','List','quiz/all'))+'</div>';return}
let index=groups.indexOf(x.t);rest=st.limit;
main.innerHTML=top+filter+'<section class="panel section quiz space"><div class="row"><span class="tag">'+x.num+'　'+x.t+'</span><small>'+x.kind+'</small><span class="grow"></span>'+btn('听题','Volume2','speak(activeQ.q)','lite')+bookmark(x.num)+'</div><h2 lang="en" class="question">'+esc(x.q)+'</h2>'+(/看图/.test(x.kind)?questionImage(x.refs[0]):'')+
'<div class="row"><span id="clock" class="timer"></span><select aria-label="设定时间" onchange="st.limit=+this.value;save();resetClock()">'+[20,30,45,60,90].map(n=>option(n,n+' 秒',st.limit)).join('')+'</select>'+btn('开始计时','Play','timer()','btn primary start')+square('RotateCcw','重置计时','resetClock()')+'<small id="timeTip"></small></div><div class="track"><i id="gauge"></i></div><div class="space">'+
'<details><summary>中文题意与提示</summary><div class="hint"><b>'+x.z+'</b><p>'+x.h+'</p></div></details>'+
'<details><summary>考官追问</summary><p lang="en" class="en">'+esc(x.u)+'</p>'+btn('朗读追问','Volume2','speak(activeQ.u)','lite')+'</details>'+
'<details><summary>英文示范与追问参考</summary><div class="hint"><div class="row"><b class="grow">Sample answer</b>'+btn('听主答','Volume2','speak(activeQ.a)','lite')+'</div><p class="en" lang="en">'+esc(x.a)+'</p><b>'+esc(x.u)+'</b><p class="en" lang="en">'+esc(x.v)+'</p><small>练习用示范，非教师标准答案。自查有没有讲出机制、证据和局限。</small></div></details></div>'+
'<div class="foot">'+btn('上一题','ChevronLeft','nextQ(-1)')+'<small>'+(qindex+1)+' / '+queue.length+'</small><span class="grow"></span><span id="donebutton"></span>'+btn('下一题','ChevronRight','nextQ(1)','btn primary')+'</div></section><div class="panel pad space">'+titleRow('回看依据',link('专题笔记','BookOpen','note/'+index,'lite'))+refs(x.refs)+'</div>';paintClock();donebutton()}
function donebutton(){$('donebutton').innerHTML=btn(st.done.includes(st.q)?'已练习':'标记已练','CircleCheck','toggle(st.done,st.q);donebutton()',st.done.includes(st.q)?'btn good':'btn')}
function nextQ(n){goto('quiz/'+st.mode+'/'+queue[(qindex+n+queue.length)%queue.length].num)}
function mixQ(){if(queue.length<2){toast('此题组没有其他题目');return}nextQ(1+Math.floor(Math.random()*(queue.length-1)))}
function paintClock(){$('clock').textContent=rest+'s';$('gauge').style.width=100*rest/st.limit+'%';$('timeTip').textContent=rest?'':'时间到，试着用一句话收尾。';document.querySelector('.start').innerHTML=icon(clock?'Pause':'Play')+(clock?'暂停':rest===st.limit?'开始计时':rest?'继续':'再来一次')}
function resetClock(){clearInterval(clock);clock=null;rest=st.limit;paintClock()}
function timer(){if(clock){clearInterval(clock);clock=null}else{if(!rest)rest=st.limit;deadline=Date.now()+rest*1000;clock=setInterval(()=>{rest=Math.max(0,Math.ceil((deadline-Date.now())/1000));if(!rest){clearInterval(clock);clock=null}paintClock()},125)}paintClock()}
let wordData,wordId;
function word(id){let [g,i]=id.split('-').map(Number);if(g!==3&&!cards[g]?.[i])return goto('word/0-0');st.word=id;save();
const headbar=head('术语闪卡','先尝试自己说出来，再翻面核对英文和例句。',btn('查找术语','Search','findAll(\'word\')'));
let sel='<div class="seg">'+cardnames.map((t,j)=>link(t,'','word/'+j+'-0',g===j?'on':'off')).join('')+'</div>';
if(g===3){main.innerHTML=headbar+sel+'<div class="reading panel section space">'+more[0]+'<h2>8 分钟自测</h2>'+more[1]+'</div>';return}
const set=cards[g];wordData=set[i];wordId='W'+id;
let front=wordData[wordDir?1:0],back=wordData[wordDir?0:1];
main.innerHTML=headbar+sel+'<div class="panel cardbox space"><div class="row"><span class="tag">'+(i+1)+' / '+set.length+'</span><span class="grow"></span>'+btn('交换正反面','RefreshCw','wordDir=!wordDir;word(st.word)','lite')+bookmark(wordId)+'</div><div class="flash"><h2>'+esc(front)+'</h2><div id="flip">'+btn('查看答案','Eye','flip()','btn primary')+'</div><div id="reverse" hidden><div class="en accent">'+esc(back)+'</div><p class="space">'+esc(wordData[2])+'</p><div class="row middle space">'+btn('听英文','Volume2','sayWord()','lite')+btn('收起答案','EyeOff','flip()','lite')+'</div></div></div><div class="row middle space">'+btn('上一张','ChevronLeft','stepWord(-1)')+btn('随机','Shuffle','stepWord(1+Math.floor(Math.random()*'+(set.length-1)+'))')+btn(st.known.includes(id)?'已掌握':'标记掌握','Check','toggle(st.known,st.word);word(st.word)',st.known.includes(id)?'btn good':'btn')+btn('下一张','ChevronRight','stepWord(1)','btn primary')+'</div></div><div class="space">'+progress('本组已掌握',st.known.filter(k=>k.startsWith(g+'-')).length,set.length)+'</div><details class="panel pad space"><summary>浏览本组全部内容</summary><div class="table"><table><tbody>'+set.map((r,j)=>'<tr><td>'+link(esc(r[0]),'','word/'+g+'-'+j,'accent')+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>').join('')+'</tbody></table></div></details>'}
function flip(){$('flip').hidden=!$('flip').hidden;$('reverse').hidden=!$('flip').hidden}
function stepWord(n){let [g,i]=st.word.split('-').map(Number),len=cards[g].length;goto('word/'+g+'-'+(i+n+len)%len)}
function sayWord(){const g=st.word[0];speak(g==='0'?wordData[1]+'. '+wordData[2]:g==='1'&&/[a-z]/.test(wordData[0])?wordData[0]:wordData[1])}
const searchable=[];
for(let i=0;i<topics.length;i++){let tmp=document.createElement('div');tmp.innerHTML=notes[[1,2,3,4,5,6,7,8,0][i]][0];searchable.push(['note/'+i,'知识点',topics[i],tmp.textContent])}
for(let x of Q)searchable.push(['quiz/all/'+x.num,x.num,x.q,[x.t,x.z,x.h,x.a,x.u,x.v].join(' ')]);
cards.forEach((a,g)=>a.forEach((r,i)=>searchable.push(['word/'+g+'-'+i,'闪卡',r[0]+' · '+r[1],r[2]])));
reindexPages();
function findAll(scope='all'){
dlg.className='';dlg.innerHTML='<div class="row pad">'+icon('Search')+'<input type="search" id="global" aria-label="搜索所有资料" placeholder="搜索中英文、题号或页码" class="input grow" oninput="updateSearch()">'+square('X','关闭','dlg.close()')+'</div><div class="row" style="padding:10px 16px"><select id="scope" aria-label="搜索范围" onchange="updateSearch()">'+[['all','全部资料'],['note','专题笔记'],['quiz','口试题'],['page','课件页'],['word','闪卡']].map(([k,t])=>option(k,t,scope)).join('')+'</select><small id="hits"></small></div><div class="results" id="matches"></div>';dlg.showModal();$('global').focus();updateSearch()}
function updateSearch(){let text=$('global').value.trim().toLowerCase(),type=$('scope').value;let arr=searchable.filter(a=>(type==='all'||a[0].startsWith(type+'/'))&&a.slice(1).join(' ').toLowerCase().includes(text));if(text)arr.sort((a,b)=>rank(b)-rank(a));function rank(a){return (a[1].toLowerCase()===text?5:0)+(a[2].toLowerCase().includes(text)?2:0)}
$('hits').textContent=arr.length+' 条结果';$('matches').innerHTML=arr.map(([to,id,t,sub])=>{let i=Math.max(0,sub.toLowerCase().indexOf(text)-16);return '<a class="item tight" href="#'+to+'" onclick="dlg.close()"><span class="tag soft">'+id+'</span><div class="grow"><strong>'+esc(t)+'</strong><small>'+esc(sub.slice(i,i+67))+'</small></div>'+icon('ChevronRight')+'</a>'}).join('')||empty('没有找到，试试更短的关键词。');$('matches').scrollTop=0}
function saved(){let qs=Q.filter(x=>st.saved.includes(x.num));main.innerHTML=head('我的收藏','收藏的课件、问题和闪卡保存在当前浏览器中。',qs.length?link('练习收藏题','Mic','quiz/saved','btn primary'):'')+(st.saved.length?'<div class="panel">'+st.saved.slice().reverse().map(id=>{
let x=byQ[id],p=byKey[id],card=cards[id[1]]?.[+id.slice(3)];
return '<div class="item tight">'+bookmark(id)+'<div class="grow">'+(x?qlink(x,'saved',x.q):p?tiny('page/'+id,id,N[p.i]+' · '+p.title):card?tiny('word/'+id.slice(1),'闪卡',card[0]+'　'+card[1]):'')+'</div></div>'}).join('')+'</div>':empty('还没有收藏。使用题目、课件或闪卡右上角的书签，留待考前复习。',link('开始口试练习','Mic','quiz','btn primary')))}
function render(){halt();if(dlg.open)dlg.close();let [tab,a,b]=location.hash.slice(1).split('/');tab=tab||'home';const previousRoute=route;if(tab==='page'&&previousRoute!=='page')pageOrigin=route==='quiz'?'quiz/'+st.mode+'/'+st.q:route==='note'?'note/'+st.note:'';route=tab;
$('nav').innerHTML=nav.map(([k,t])=>link(t,'',k,'navlink '+(k===tab?'active':''))).join('');document.querySelector('.tools .square').classList.toggle('active',tab==='saved');
if(tab==='note')note(topics[a]?+a:st.note);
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
else if(tab==='word')word(a||st.word);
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
