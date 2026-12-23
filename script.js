// Put confirmed portfolio information here. Null fields remain visibly pending.
window.PORTFOLIO_CONTENT={
  email:"lululu9428@gmail.com",
  cv:null,
  socials:[],
  projects:{
    'interactive-installation':{year:null,role:null,team:null,tools:null,overview:null,concept:null,video:null,poster:null,externalVideo:null,gallery:[],process:null,testing:null,outcome:null,reflection:null},
    'digital-experience':{year:null,role:null,team:null,tools:null,overview:null,concept:null,video:null,poster:null,externalVideo:null,gallery:[],process:null,testing:null,outcome:null,reflection:null},
    'spatial-study':{year:null,role:null,team:null,tools:null,overview:null,concept:null,gallery:[],process:null}
  }
};

Object.assign(window.PORTFOLIO_CONTENT.projects['spatial-study'],{"real":true,"title":"ACCOMODATE","summary":"淡色系與新古典線條，為一家四口構築自在的居所。","type":"室內製圖 / 空間設計","cover":"assets/accomodate/living-02.webp","tools":"CAD / SketchUp / V-Ray","gallery":[{"src":"assets/accomodate/living-02.webp","caption":"客廳 · 視角一"},{"src":"assets/accomodate/living-03.webp","caption":"客廳 · 視角二"},{"src":"assets/accomodate/master.webp","caption":"主臥"},{"src":"assets/accomodate/bedroom.webp","caption":"次臥"},{"src":"assets/accomodate/single.webp","caption":"單人間"},{"src":"assets/accomodate/balcony.webp","caption":"陽台"},{"src":"assets/accomodate/kitchen.webp","caption":"廚房"},{"src":"assets/accomodate/existing.webp","caption":"現況平面圖"},{"src":"assets/accomodate/plan.webp","caption":"平面配置圖"},{"src":"assets/accomodate/floor.webp","caption":"地板材質 · 淺木紋"},{"src":"assets/accomodate/marble.webp","caption":"大理石 · 白色石紋"},{"src":"assets/accomodate/balcony-material.webp","caption":"陽台材質"},{"src":"assets/accomodate/wall.webp","caption":"牆面材質"},{"src":"assets/accomodate/fabric.webp","caption":"布料 · 灰米色織物"}]});

window.PORTFOLIO_CONTENT.projects["hakka-cinema"]={"real": true, "title": "客映食光", "summary": "將客家文化、飲食與電影，轉化為跨世代共享的空間。", "type": "高三專題 / 空間設計", "period": "高中三年級", "cover": "assets/hakka-cinema/cover.webp"};

Object.assign(window.PORTFOLIO_CONTENT.projects['interactive-installation'],{real:true,title:'心有靈昔一點通',summary:'透過 MIDI 控制器，喚醒竹林、召喚神靈並與精靈共舞。',type:'互動投影 / 展出',period:'大一下',cover:'assets/spirit-wall/forest.webp'});

Object.assign(window.PORTFOLIO_CONTENT.projects['digital-experience'],{real:true,title:'緣分籤詩',summary:'以青花油紙傘連結提問、轉動與關係反思。',type:'手機網頁 / 互動介面',period:'大二',cover:'assets/fortune/umbrella-6.png'});

const categories=[{id:'space',name:'Space',zh:'空間設計',desc:'室內設計、立體建模與實體模型。從尺度、結構到人的行動。'},{id:'screen',name:'Screen',zh:'數位與媒體',desc:'數位介面、網站、動畫與影片。探索螢幕上的溝通與體驗。'},{id:'experience',name:'Experience',zh:'互動與展演',desc:'互動裝置、遊戲與展覽。關注參與者的行動，以及設計如何回應。'}];
let assetReady=true;
const codingStudies = [
  ['filter','夜景濾鏡','用左上角選單切換效果。試著比較灰階和黑白，看看車站燈光與遠山的輪廓還剩下多少。','影像處理與選單','我用 createSelect() 取得選項，每次都從原圖開始套用濾鏡。灰階保留亮暗層次，黑白則用亮度門檻把畫面分成兩色。這讓我看到，同一張照片可以靠明暗取捨改變視覺重心。',"if (selected == '黑白') {\n  filter(THRESHOLD);\n}"],
  ['clock','軌道時鐘','三條軌道各自代表時、分、秒。找出移動最快的光點，暫停後再繼續，觀察它如何回到現在的時間。','讀取時間與角度換算','我先用 JavaScript 的 Date 讀取時、分、秒，把毫秒加進秒數，再用 p5.js 的 map() 把 60 秒換成 360 度。透過 rotate() 旋轉座標，光點就能沿著軌道平滑前進。','let now = new Date();\nlet currentsec = now.getSeconds() +\n  now.getMilliseconds() / 1000;\nlet sAngle = map(currentsec, 0, 60, 0, 360);'],
  ['mole','打地鼠','點一下開始 15 秒挑戰。每點中一次，圓點就會變小、換色，並移到新的位置。','點擊範圍偵測','我在 mousePressed() 裡用 dist() 算出點擊位置和圓心的距離。距離小於半徑才得分。判定範圍跟著圓點縮小，玩家越接近高分，就越需要精準點擊。','let d = dist(mouseX, mouseY, circleX, circleY);\nif (d < circleSize / 2) {\n  score++;\n}'],
  ['smile','目光追蹤','在笑臉周圍移動游標或拖曳手指，靠近其中一隻眼睛，再按住畫面改變表情。','從距離到方向','打地鼠只需要知道游標離圓心多遠，這次還要知道它在哪個方向。我用 atan2() 算出角度，再用 cos() 和 sin() 移動眼睛裡的亮點。左右眼各自計算，視線才會一起落在游標上。','let angleL = atan2(mouseY - 180, mouseX - 170);\nlet moveL = LeftEye * 0.3;'],
  ['mic','聲音養蝶','點擊畫面並允許麥克風，對著幼蟲哼唱。試著停下來，再繼續發聲，看牠如何結繭、破繭成蝶。','聲音輸入與成長階段','我用 p5.AudioIn 接收聲音，透過 getLevel() 讀取音量，再用 lerp() 平滑瞬間的起伏。超過門檻才累積能量，安靜時則保留進度。到了 Resonance，我再把音高與發聲時間分成不同的控制條件。','rawVolume = meter.getLevel();\nvolume = lerp(volume, rawVolume, 0.2);']
];

function codingEvolution(kind) {
  const poster=kind==='poster';
  const [width,height]=poster?[1600,667]:[1884,397];
  const steps=poster?[
    [53,55,377,567,'V12','垂直堆疊','建築集中在同一條軸線，樓層增加後，輪廓仍像一座塔。'],
    [599,55,377,567,'V13','自由生長','讓單元往不同方向延伸，用橋和階梯串起分散的平台。'],
    [1154,68,358,539,'V14','海報構成','將標題拆到畫面上下，讓文字與建築一起決定構圖。']
  ]:[
    [32,42,584,330,'初期測試','深色與簡單結構','深色背景襯出建築輪廓，但單元之間的變化不夠明顯。'],
    [650,42,584,330,'成長測試','數量過多，塔樓過細','持續向上堆疊讓細節難以辨認。我限制單元數量，加入消退機制。'],
    [1267,42,584,330,'現行版本','讓聲音改變整體構圖','依音高切換生長方向，讓建築能向外擴張、向上延伸或局部變形。']
  ];
  return `<div class="cc-evolution${poster?' cc-posters':''}">${steps.map(([x,y,w,h,version,title,caption])=>`<figure>
    <svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${version} · ${title}"><image href="assets/creative-coding/${kind}-stages.png" width="${width}" height="${height}"/></svg>
    <figcaption><span>${version}</span><strong>${title}</strong>${caption}</figcaption>
  </figure>`).join('')}</div>`;
}

const projects=[{id:'creative-coding',category:'screen',title:'Architecture of Nowhere',type:'Creative Coding / p5.js',real:true,cover:'assets/creative-coding/poster.png',secondCover:'assets/creative-coding/cover-peach.png'},{id:'lion-dance', category:'experience', title:'Lion Dance', type:'智慧地墊 / 雙人互動', real:true, cover:'assets/lion-dance/game-41.jpg'},{id:'interweave',category:'screen',title:'織網 INTERWEAVE',type:'TouchDesigner / 穹頂影像',real:true,cover:'assets/genesis/cover.jpg'},{id:'spaceship',category:'screen',title:'SPACESHIP',summary:'以捲動展開太空探索，從行星科普延伸至探測任務。',type:'互動網頁 / 天文科普',period:'團隊作品',real:true,cover:'assets/spaceship/cover.jpg'},{id:'turning-tables',category:'experience',title:'翻身',summary:'以身體動作連動鹹魚翻身，從硬體裝置、UI 到展場測試的團隊專題。',type:'實體互動遊戲 / 科技運動',period:'大學二年級',real:true,cover:'assets/turning-tables/player-id-cover.png'},{id:'butterfly-particles',category:'screen',title:'Butterfly · AE 粒子特效',summary:'以蝴蝶、文字與粒子消散，練習短片中的動態表現。',type:'AE 粒子特效 / 短片',period:'大學一年級',real:true,cover:'assets/butter-particles/poster.jpg'},{id:'landing-analysis',category:'experience',title:'落點分析',summary:'以黑色幽默回看升學壓力，呈現我負責的封面、黑板與遊戲背景美術。',type:'遊戲 / 背景美術',period:'大學一年級',real:true,cover:'assets/landing-analysis/cover.jpg'},{id:'hakka-cinema',category:'space',large:true},{id:'interactive-installation',category:'experience',title:'互動裝置專題',summary:'預留觀眾操作、裝置回應與展出紀錄的位置。',type:'互動裝置 / 展演',large:true,media:true},{id:'digital-experience',category:'screen',title:'數位介面與媒體',summary:'預留介面設計、動態影像與操作展示的位置。',type:'數位介面 / 媒體',large:true,media:true},{id:'spatial-study',category:'space',title:'空間與模型研究',summary:'預留空間設計、模型照片與構造細節的位置。',type:'室內設計 / 模型',large:false}];

// Academic years follow the confirmed education timeline; no month is inferred.
const projectChronology={'interweave':[2026,'2026 · 大二下'],'creative-coding':[2026,'2026 · 大三上'],'lion-dance':[2026,'2026–2027 · 大三上'],'turning-tables':[2025,'2025–2026 · 大二'],'spaceship':[2025,'2025–2026 · 大二上'],'digital-experience':[2025,'2025–2026 · 大二'],'interactive-installation':[2024,'2024–2025 · 大一下'],'butterfly-particles':[2024,'2024–2025 · 大一'],'landing-analysis':[2024,'2024–2025 · 大一'],'hakka-cinema':[2023,'2023–2024 · 高三'],'spatial-study':[2022,'2022–2023 · 高二']};
projects.forEach(p=>{Object.assign(p,window.PORTFOLIO_CONTENT?.projects?.[p.id]||{});const date=projectChronology[p.id];if(date){p.sortYear=date[0];p.period=date[1];}});
projects.sort((a,b)=>(b.sortYear||0)-(a.sortYear||0));

const main=document.querySelector('main');
function art(category, extra=''){return assetReady?`<span class="sprite ${category} ${extra}"><img src="assets/spatial-atlas.png" alt="${categories.find(c=>c.id===category).zh}概念示意，非實際作品" loading="lazy" width="1254" height="1254"></span>`:`<span class="placeholder ${extra}"><strong>${categories.find(c=>c.id===category).name}</strong><small>概念素材準備中</small></span>`;}
function scene(id){
  return `<div class="scene" data-scene="${id}" data-active="space">
    <div class="scene-topline"><span>INTERACTIVE EXHIBIT / 0<span class="scene-index">1</span></span><button class="scene-control" aria-pressed="false">拆解空間 ＋</button></div>
    <div class="scene-stage">
      <div class="scene-floor" aria-hidden="true"></div>
      <div class="scene-orbit" aria-hidden="true"></div>
      ${categories.map((c,i)=>`<button class="scene-piece" data-cat="${c.id}" data-selected="${i===0}" aria-label="探索${c.zh}" aria-pressed="${i===0}" style="--order:${i}">${art(c.id)}<span class="object-label">0${i+1} / ${c.name}</span></button>`).join('')}
      <span class="scene-title" aria-hidden="true">Space</span>
    </div>
    <div class="scene-bottom"><label for="explode-${id}">組合</label><input id="explode-${id}" type="range" min="0" max="100" value="0" aria-label="空間拆解程度"><span>拆解</span><output for="explode-${id}">0%</output></div>
    <div class="scene-modes" role="group" aria-label="拆解排列方式"><button data-layout="corners" aria-pressed="true">向外散開 ↗︎</button><button data-layout="orbit" aria-pressed="false">環形展示 ◎</button><span>拖動滑桿 · 點選物件</span></div>
    <div class="scene-caption"><span>三種媒材，一個持續變動的空間。</span><a class="scene-direct" href="#/works?category=space">查看空間與物件作品 ↗︎</a></div>
  </div>`;
}

function card(p){if(p.real)return `<a class="work-card real-card" href="#/works/${p.id}" data-cursor="查看"><div class="cover real-cover"><img src="${p.cover}" alt="${esc(p.title)} 封面" loading="lazy">${p.secondCover?`<img src="${p.secondCover}" alt="" loading="lazy">`:""}</div><div class="work-meta"><span>${esc(p.type)}</span><span>${esc(p.period||"高中二年級")}</span></div><h3>${esc(p.title)}<span>↗︎</span></h3></a>`;return `<a class="work-card" href="#/works/${p.id}" data-cursor="查看"><div class="cover ${p.category}">${art(p.category)}<span class="badge">${p.media?'▷ 媒體版型':'圖集版型'} · 示例</span></div><div class="work-meta"><span>${p.type}</span><span>年份待補</span></div><h3>${p.title}<span>↗︎</span></h3><p>${p.summary}</p></a>`;}
function home(){return `<div class="wrap"><section class="hero"><div class="hero-copy"><div class="eyebrow">LULU ZHANG / INTERACTION DESIGN</div><h1>From Space<br>to <em>Experience.</em></h1><p>從展場裡的動作到螢幕上的回應，<br>我設計互動裝置與網頁介面。</p><div class="hero-actions"><a class="pill" href="#/?section=selected">看精選作品 <span>↓︎</span></a><a class="text-link" href="#/?section=explore">探索三個領域 ↗︎</a></div></div>${scene('hero')}</section><section class="section" id="selected"><div class="section-heading"><h2>Selected works.<small>精選作品 / 01—03</small></h2><a class="text-link" href="#/works">全部作品 ↗︎</a></div><div class="selected-grid">${['lion-dance','creative-coding','turning-tables'].map(id=>projects.find(p=>p.id===id)).map(card).join('')}</div></section><section class="section" id="explore"><div class="section-heading"><h2>One practice.<br>Three perspectives.<small>同一份探索，三種設計視角</small></h2></div><div class="explore-layout">${scene('explore')}<div><div class="category-list">${categories.map((c,i)=>`<button class="category-button" data-cat="${c.id}" aria-pressed="${i===0}"><span>0${i+1}</span><b>${c.name}</b><small>${c.zh}</small></button>`).join('')}</div><div class="category-description" aria-live="polite"><p>${categories[0].desc}</p><a class="text-link category-link" href="#/works?category=space">查看空間與物件作品 ↗︎</a></div></div></div></section><section class="section story"><div><div class="eyebrow">MY STARTING POINT</div><h2 class="story-title" style="margin-top:25px">It started with space.</h2></div><div class="story-copy"><p>高中就讀室內設計科，目前就讀互動設計系<br>這裡整理我在空間、媒體與互動設計中的創作</p><a class="text-link" href="#/about">認識我與我的設計背景 ↗︎</a></div></section><section class="section contact-banner"><h2>Let’s create<br>something meaningful.</h2><a class="pill" href="#/about?section=contact">關於我與聯絡 <span>↗︎</span></a></section></div>`;}
function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function safeURL(value){if(!value)return null;try{const u=new URL(value,location.origin);return ['https:','http:'].includes(u.protocol)?u.href:null;}catch{return null;}}
function works(){const chosen=routeURL().searchParams.get('category');const valid=categories.some(c=>c.id===chosen)?chosen:'all';const filtered=projects.filter(p=>valid==='all'||p.category===valid);return `<div class="wrap page-end"><section class="page-intro"><div class="eyebrow">PROJECT INDEX / NEWEST FIRST</div><h1>Works.</h1><p>空間、數位媒體與互動展演。<br>選擇一個領域，或從全部作品開始。</p></section><div class="filters" aria-label="作品分類">${[{id:'all',name:'All',zh:'全部'},...categories].map(c=>`<button data-filter="${c.id}" aria-pressed="${valid===c.id}">${c.name} / ${c.zh}</button>`).join('')}</div><p class="sample-note" aria-live="polite">${filtered.length} 件作品</p><div class="works-grid">${filtered.map(card).join('')}</div></div>`;}
function mediaBlock(p){const video=safeURL(p.video);return `<section class="detail-block"><h2>Media <small>／ 影像紀錄</small></h2>${video?`<video controls playsinline preload="none" ${safeURL(p.poster)?`poster="${esc(safeURL(p.poster))}"`:''} aria-label="${esc(p.title)}影像"><source src="${esc(video)}"></video><p class="media-error" hidden>影片暫時無法載入。${safeURL(p.externalVideo)?`<a class="text-link" href="${esc(safeURL(p.externalVideo))}" target="_blank" rel="noopener">開啟外部影片 ↗︎</a>`:'請稍後再試，或先閱讀以下作品說明。'}</p>`:`<div class="video-placeholder"><span aria-hidden="true">▷</span><p>操作影片待補</p><p>此處將呈現作品示範與現場紀錄；提供影片後，可直接播放及全螢幕觀看。</p></div>`}</section>`;}
function interweaveDetail(){
 const base='assets/genesis/';
 const steps=[
  ['touchdesigner','TouchDesigner','我們讓一個光點沿著螺旋移動，再把軌跡複製、旋轉，讓線條繞著同一個空心交疊成網。'],
  ['effects','After Effects','在線條之間疊上細小粒子，讓發亮的碎片與暗處的細線同時可見。網愈密，留給視線穿過的空隙就愈小。'],
  ['edit','Premiere Pro','我們把不同軟體輸出的片段放進同一條時間軸，調整光點散開、線條聚攏和網面收緊的節奏。']
 ];
 return `<article class="wrap page-end weave">
 <section class="page-intro">
 <a class="back-link" href="#/works?category=screen" data-back-works>←︎ 返回作品總覽</a>
 <div class="eyebrow">SCREEN / TOUCHDESIGNER</div>
 <h1>織網 <small>INTERWEAVE</small></h1>
 <p>一個念頭反覆出現，什麼時候開始變成焦慮？</p>
 <div class="project-tags"><span>2026 · 大二下</span><span>四人團隊創作</span><span>校內演講廳投影</span><span>C-LAB 穹頂劇場放映</span></div>
 </section>
 <section class="section weave-pair">
 <figure><video muted controls playsinline preload="none" width="1280" height="720" poster="${base}auditorium.jpg" src="${base}auditorium.mp4" aria-label="織網校內演講廳投影紀錄"></video><figcaption>校內演講廳　／　02:27　投影實錄</figcaption></figure>
 <div><div class="section-heading"><h2>一個念頭，<br>怎麼織成一張網？</h2></div>
 <p>黑暗裡亮起一個白點。它慢慢散開，拉出一條線，繞了一圈又回到原處。每多繞一次，畫面就多留下一道痕跡。</p>
 <p>我們用這些反覆經過的線條描繪焦慮。起初，沿著線走像是在找答案。等到線條排列成精密的網，才發現每條路都指向同一個黑色的中心。</p></div>
 </section>
 <section class="section">
 <div class="section-heading"><h2>當影像覆上穹頂<small>C-LAB / DOME TEST</small></h2></div>
 <p>在平面畫面裡，觀眾可以一眼看見整張網。到了 C-LAB 穹頂劇場，線條從視野邊緣向頭頂聚攏，原本在眼前的網，轉而把觀眾包在裡面。</p>
 <figure><video controls playsinline preload="none" width="1280" height="720" poster="${base}dome.jpg" src="${base}dome.mp4" aria-label="C-LAB 穹頂劇場放映實測"></video><figcaption>C-LAB 穹頂劇場　／　02:33　現場實測錄影</figcaption></figure>
 </section>
 <section class="section">
 <div class="section-heading"><h2>從光點到結網<small>製作過程 / 影像與聲音</small></h2></div>
 <div class="weave-steps">${steps.map(([img,name,copy])=>`<div><img loading="lazy" src="${base}${img}.png" alt="${name} 製作畫面"><h3>${name}</h3><p>${copy}</p></div>`).join('')}</div>
 <p class="weave-sound">配樂設計時，我們用 Suno AI 嘗試了幾個版本，將低頻呼吸聲、倒放的鋼琴與遠處的長音反覆交疊。聲音和線條一樣不斷回到起點，讓人感覺始終繞不出同一個念頭。</p>
 </section>
 <a class="text-link" href="#/works?category=screen">繼續探索數位與媒體作品 ↗︎</a>
 </article>`;
}
function detail(p){if(p.id==='interweave')return interweaveDetail();if(p.id==='creative-coding')return codingDetail();if(p.id==='lion-dance')return lionDetail();if(p.id==='spaceship')return planetDetail(p);if(p.id==='turning-tables')return flipDetail(p);if(p.id==='butterfly-particles')return butterDetail(p);if(p.id==='landing-analysis')return gameDetail(p);if(p.id==='digital-experience')return fortuneDetail(p);if(p.id==='interactive-installation')return spiritDetail(p);if(p.id==='hakka-cinema')return hakkaDetail(p);if(p.real)return residentialDetail(p);return `<div class="wrap page-end"><section class="page-intro"><a class="back-link" href="#/works" data-back-works>←︎ 返回作品總覽</a><div class="eyebrow">${p.category.toUpperCase()} / ${p.large?'CASE STUDY':'PROJECT'}</div><h1>${p.title}</h1><p>${p.summary}</p><p class="sample-note">作品版型示例 · 以下概念圖非實際作品</p></section><div class="detail-hero">${art(p.category)}</div><div class="detail-grid"><aside><dl class="facts"><dt>作品類型</dt><dd>${p.type}</dd><dt>年份</dt><dd>${esc(p.year||'待補')}</dd><dt>我的角色</dt><dd>${esc(p.role||'個人貢獻待補')}</dd><dt>合作與分工</dt><dd>${esc(p.team||'團隊資料待補')}</dd><dt>工具／媒材</dt><dd>${esc(p.tools||'待補')}</dd></dl></aside><div class="prose"><section class="detail-block"><h2>Overview ／ 作品概述</h2><p>${esc(p.overview||'待補：這件作品回應什麼問題、為誰設計，以及希望帶來什麼體驗。')}</p></section><section class="detail-block"><h2>Concept ／ 設計理念</h2><p>${esc(p.concept||'待補：核心概念、設計選擇與形成過程。這裡保留簡短文字，搭配作品細節說明。')}</p></section>${p.large?`<section class="detail-block"><h2>Interaction ／ 互動流程</h2><div class="flow"><div><small>01 / ACTION</small>觀眾做什麼？<br>參與動作待補</div><div><small>02 / RESPONSE</small>系統如何回應？<br>回饋方式待補</div><div><small>03 / EXPERIENCE</small>產生什麼體驗？<br>體驗目標待補</div></div><details style="margin-top:20px"><summary>技術補充</summary><p style="margin-top:15px">感測器、程式、系統架構或接線圖待補。</p></details></section>`:''}<section class="detail-block"><h2>Gallery ／ 作品圖集</h2><p class="sample-note">點擊可放大。示意圖用於檢查圖集操作。</p><div class="gallery-grid">${[0,1].map((n)=>`<button class="gallery-tile" data-gallery="${n}" data-project="${p.id}" aria-label="放大${p.title}圖集第 ${n+1} 張">${art(p.category)}<span class="badge">${n===0?'概念示意':'細節版位'} ＋</span></button>`).join('')}</div></section>${p.media?mediaBlock(p):''}${p.large?`<section class="detail-block"><h2>Try a response.<small> ／ 原型互動示例</small></h2><p class="demo-caption">以下為網站操作示例，並非作品的實際互動。按下啟動，再用按鈕或方向鍵改變回饋。</p><div class="demo" aria-live="polite"><span class="demo-feedback">等待啟動</span></div><div class="demo-controls"><button class="pill" data-demo-start>啟動示例</button><button class="pill" data-demo-shift disabled>切換回饋 →︎</button></div></section>`:''}${p.process?`<section class="detail-block"><h2>Process ／ 製作過程</h2><p>${esc(p.process)}</p></section>`:''}${p.testing?`<section class="detail-block"><h2>Testing ／ 測試與調整</h2><p>${esc(p.testing)}</p></section>`:''}${p.outcome?`<section class="detail-block"><h2>Outcome ／ 成果</h2><p>${esc(p.outcome)}</p></section>`:''}${p.reflection?`<section class="detail-block"><h2>Reflection ／ 反思</h2><p>${esc(p.reflection)}</p></section>`:''}<p class="sample-note">製作過程、測試、展出與反思區塊會在補入資料後顯示。</p></div></div><section class="section" style="margin-top:60px"><div class="section-heading"><h2>Keep exploring.<small>其他作品</small></h2><a href="#/works" class="text-link" data-back-works>返回作品 ↗︎</a></div><div class="works-grid">${projects.filter(x=>x.id!==p.id).slice(0,2).map(card).join('')}</div></section></div>`;}
function about(){return "<div class=\"wrap resume-page\" id=\"resume\">\n<section class=\"resume-hero\"><div><div class=\"eyebrow\">ABOUT / RÉSUMÉ</div><h1>張煒茹<span>Lulu ZHANG</span></h1><p class=\"resume-lead\">從空間出發，<br>設計人與畫面的互動。</p></div><div class=\"resume-intro\"><p>目前就讀國立臺北科技大學互動設計系三年級，高中接受室內設計訓練。創作從空間製圖、建模與模型製作，延伸至互動裝置、介面及動態影像。</p><p>我關心觀眾第一次接觸作品時，怎麼知道下一步該做什麼。在雙人舞獅裡，我和組員規劃每一步對應的地墊位置與畫面提示。在《翻身》裡，我製作實體按鈕，也設計螢幕上對應的操作介面。</p><div class=\"resume-contact\"><span>新北市 · Taiwan</span><a href=\"mailto:lululu9428@gmail.com\">lululu9428@gmail.com</a></div></div></section>\n<nav class=\"resume-nav\" aria-label=\"簡歷章節\"><a href=\"#/about?section=education\">學歷</a><a href=\"#/about?section=practice\">專案與能力</a><a href=\"#/about?section=tools\">工具經驗</a><a href=\"#/about?section=exhibitions\">展覽</a><a href=\"#/about?section=awards\">獎項與證照</a></nav>\n<section class=\"resume-section\" id=\"education\"><h2>Education.<small>學歷</small></h2><div class=\"resume-entries\"><article><span class=\"resume-date\">2024 — 至今</span><h3>國立臺北科技大學</h3><p>互動設計系 · 三年級在學 · 預計 2028 年畢業</p></article><article><span class=\"resume-date\">2021 — 2024</span><h3>臺北市立松山高級商業家事職業學校</h3><p>室內設計科</p></article></div></section>\n<section class=\"resume-section\" id=\"practice\"><h2>What I bring.<small>專案經驗與個人貢獻</small></h2><div class=\"resume-entries\"><article><span class=\"resume-date\">創意程式設計 / p5.js</span><h3>Architecture of Nowhere</h3><p>以建築單元生成動態海報，並將音高、拍手和持續發聲轉換為空間的生長與消退。</p><a class=\"text-link\" href=\"#/works/creative-coding\">操作生成式海報與聲音建築</a></article><article><span class=\"resume-date\">智慧地墊 / 互動企劃 / Trello</span><h3>Lion Dance</h3><p>提出新年主題，主導後期互動發想。與組員整理人物誌、地墊功能與服務流程，參與計分設計和模擬測試，並在 Trello 標記任務分工。</p><a class=\"text-link\" href=\"#/works/lion-dance\">查看雙人舞獅與實測紀錄</a></article><article><span class=\"resume-date\">實體裝置 / 遊戲介面 / 展覽</span><h3>翻身</h3><p>負責硬體裝置、現場按鈕與裝飾製作，以及遊戲 UI 與部分過場動畫；遊戲背景由我與另一位同學共同完成。透過實際展出，累積裝置與觀眾操作之間的實作經驗。</p><a class=\"text-link\" href=\"#/works/turning-tables\">查看作品與我的工作</a></article><article><span class=\"resume-date\">介面 / 網頁 / 協作</span><h3>緣分籤詩</h3><p>與同學 A 共同完成介面與網頁設計，將提問、轉傘與解籤串成手機體驗；網頁圖像皆由我們共同使用 GPT 生成並整合。</p><a class=\"text-link\" href=\"#/works/digital-experience\">查看手機網頁</a></article><article><span class=\"resume-date\">投影動畫 / 視覺素材</span><h3>心有靈昔一點通</h3><p>負責竹林、藤蔓與煙火結尾動畫，以及精靈、水元素素材，參與故事討論與影像剪輯，為團隊的 MIDI 投影互動提供視覺回饋。</p><a class=\"text-link\" href=\"#/works/interactive-installation\">查看互動作品</a></article><article><span class=\"resume-date\">空間建模 / 渲染 / 實體模型</span><h3>客映食光</h3><p>在團隊中參與企劃書製作、SketchUp 建模、Enscape 渲染與模型製作，將客家文化、餐飲與觀影需求整理為空間提案。部分渲染由 Vizcom 輔助潤飾。</p><a class=\"text-link\" href=\"#/works/hakka-cinema\">查看空間提案</a></article><article><span class=\"resume-date\">製圖 / 住宅空間表現</span><h3>ACCOMODATE</h3><p>以建案公司提供的既有平面圖為起點，轉繪 CAD 圖面，完成 SketchUp 建模與 V-Ray 渲染，練習圖面判讀與空間呈現。</p><a class=\"text-link\" href=\"#/works/spatial-study\">查看圖面與渲染</a></article></div></section>\n<section class=\"resume-section\" id=\"tools\"><h2>Tools in practice.<small>專案使用經驗</small></h2><div><p class=\"resume-tools-intro\">以實際製作內容，記錄曾使用的工具。</p><div class=\"resume-tools\"><article class=\"resume-tool\"><img src=\"assets/resume/icons/autocad.png\" alt=\"\" loading=\"lazy\" width=\"42\" height=\"42\"><div><h3>AutoCAD</h3><p>室內平面圖繪製</p></div></article><article class=\"resume-tool\"><img src=\"assets/resume/icons/sketchup.png\" alt=\"\" loading=\"lazy\" width=\"42\" height=\"42\"><div><h3>SketchUp</h3><p>空間建模與模型表現</p></div></article><article class=\"resume-tool\"><img src=\"assets/resume/icons/vray.png\" alt=\"\" loading=\"lazy\" width=\"42\" height=\"42\"><div><h3>V-Ray / Enscape</h3><p>材質、燈光設定與空間渲染</p></div></article><article class=\"resume-tool\"><img src=\"assets/resume/icons/rhino.jpg\" alt=\"\" loading=\"lazy\" width=\"42\" height=\"42\"><div><h3>Rhino</h3><p>建模與 3D 列印作品製作</p></div></article><article class=\"resume-tool\"><img src=\"assets/resume/icons/illustrator.jpg\" alt=\"\" loading=\"lazy\" width=\"42\" height=\"42\"><div><h3>Illustrator</h3><p>圖文編排與視覺素材製作</p></div></article><article class=\"resume-tool\"><img src=\"assets/resume/icons/photoshop.jpg\" alt=\"\" loading=\"lazy\" width=\"42\" height=\"42\"><div><h3>Photoshop</h3><p>影像調整與修圖</p></div></article><article class=\"resume-tool\"><img src=\"assets/resume/icons/indesign.png\" alt=\"\" loading=\"lazy\" width=\"42\" height=\"42\"><div><h3>InDesign</h3><p>作品集編排</p></div></article><article class=\"resume-tool\"><img src=\"assets/resume/icons/after-effects.png\" alt=\"\" width=\"42\" height=\"42\" loading=\"lazy\"><div><h3>After Effects</h3><p>動態影像與粒子特效製作</p></div></article></div></div></section>\n<section class=\"resume-section\" id=\"exhibitions\"><h2>In the exhibition.<small>作品展出經歷</small></h2><div class=\"resume-entries\"><article><span class=\"resume-date\">大二團隊專題 · 翻身</span><h3>從校內展到公開展場</h3><ul class=\"resume-exhibitions\"><li>校內展</li><li>迪卡儂展</li><li>兒童新樂園展</li><li>高雄放視大賞</li></ul><p>參與班級「七感解碼／ExEercise」系列展覽，以實體互動遊戲連結身體動作與螢幕回饋。</p></article><article><span class=\"resume-date\">大一團隊作品</span><h3>心有靈昔一點通</h3><p>投影互動作品展出，透過控制器探索不同場景及視覺反應。</p></article></div></section>\n<section class=\"resume-section\" id=\"awards\"><h2>Recognition.<small>精選獎項與證照</small></h2><div><div class=\"resume-awards\"><article><span>2022 · 團隊</span><h3>生活空間創意補給站競賽</h3><p>空間物件組 · 第一名</p></article><article><span>2022</span><h3>全國高中職校設計行銷創意競賽活動</h3><p>第二名</p></article><article><span>2022 · 團隊</span><h3>第六屆全國美客松創意設計競賽</h3><p>產品組 · 佳作</p></article></div><div class=\"resume-evidence\"><figure><img src=\"assets/resume/awards/space.jpg\" alt=\"生活空間創意補給站競賽｜第一名證明\" loading=\"lazy\"><figcaption>生活空間創意補給站競賽｜第一名</figcaption></figure><figure><img src=\"assets/resume/awards/marketing.jpg\" alt=\"設計行銷創意競賽｜第二名證明\" loading=\"lazy\"><figcaption>設計行銷創意競賽｜第二名</figcaption></figure><figure><img src=\"assets/resume/awards/maker.jpg\" alt=\"全國美客松｜產品組佳作證明\" loading=\"lazy\"><figcaption>全國美客松｜產品組佳作</figcaption></figure><figure><img src=\"assets/resume/awards/cad.png\" alt=\"建築製圖應用－電腦繪圖 丙級證明\" loading=\"lazy\"><figcaption>建築製圖應用－電腦繪圖 丙級</figcaption></figure><figure><img src=\"assets/resume/awards/prepress.png\" alt=\"印前製程－圖文組版 PC 丙級證明\" loading=\"lazy\"><figcaption>印前製程－圖文組版 PC 丙級</figcaption></figure></div><div class=\"resume-certificates\"><h3>專業證照</h3><p>2023　建築製圖應用－電腦繪圖 丙級</p><p>2022　印前製程－圖文組版 PC 丙級</p></div></div></section>\n<section class=\"resume-footer\" id=\"contact\"><span>電子郵件：</span><a class=\"text-link\" href=\"mailto:lululu9428@gmail.com\">lululu9428@gmail.com</a></section></div>\n";}
function notFound(){return `<div class="wrap page-end"><section class="page-intro"><div class="eyebrow">404 / NOT FOUND</div><h1>Not here.</h1><p>這個頁面不存在。可以從作品總覽繼續探索。</p></section><a class="pill" href="#/works">查看作品 ↗︎</a></div>`;}
function render(){const path=routeURL().pathname.replace(/\/$/,'')||'/';let title='From Space to Experience';const intro=path==='/intro'||(path==='/'&&!location.hash);document.body.classList.toggle('is-opening',intro);if(intro)main.innerHTML=opening();else if(path==='/')main.innerHTML=home();else if(path==='/works'){main.innerHTML=works();title='作品';}else if(path.startsWith('/works/')){const p=projects.find(p=>path==='/works/'+p.id);main.innerHTML=p?detail(p):notFound();title=p?.title||'找不到頁面';}else if(path==='/journey'||path.startsWith('/journey/')){main.innerHTML=about();title='關於與簡歷';}else if(path==='/about'){main.innerHTML=about();title='關於我';}else{main.innerHTML=notFound();title='找不到頁面';}document.title=`${title} — LULU ZHANG`;document.querySelectorAll('nav a').forEach(a=>{const active=new URL((a.getAttribute('href')||'#/').slice(1),'https://portfolio.local').pathname===path;if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});bind();bindPage();enhance();}
function bind(){document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>selectCategory(b.dataset.cat));}
function selectCategory(id){const c=categories.find(c=>c.id===id);document.querySelectorAll('.scene').forEach(s=>s.dataset.active=id);document.querySelectorAll('.scene-title').forEach(t=>t.textContent=c.name);document.querySelectorAll('.scene-direct').forEach(a=>{a.href='#/works?category='+id;a.textContent='查看'+c.zh+'作品 ↗︎';});document.querySelectorAll('[data-cat]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.cat===id);b.dataset.selected=b.dataset.cat===id;});const d=document.querySelector('.category-description');if(d)d.innerHTML=`<p>${c.desc}</p><a class="text-link" href="#/works?category=${id}">查看${c.zh}作品 ↗︎</a>`;}
document.querySelector('.menu-toggle').onclick=()=>{const open=document.querySelector('nav').classList.toggle('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded',open);};document.querySelector('.top-button').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
history.scrollRestoration='manual';
let pageKey=routeKey();
const positions=new Map();
let worksReturn=location.hash.includes('/works/interactive-installation')?'/works?category=experience':(/\/works\/(spatial-study|hakka-cinema)/.test(location.hash))?'/works?category=space':'/works';
function routeURL(){return new URL(location.hash.startsWith('#/')?location.hash.slice(1):'/', 'https://portfolio.local');}
function routeKey(){const u=routeURL();return u.pathname+u.search;}
function navigate(url,{pop=false,restore=false}={}){
  positions.set(pageKey,scrollY);
  if(!pop)history.pushState({},'', '#'+url.replace(/^#/,''));
  pageKey=routeKey();
  document.querySelector('nav').classList.remove('open');
  document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');
  document.querySelector('#cursor').style.display='none';
  render();
  requestAnimationFrame(()=>{
    const anchor=document.getElementById(routeURL().searchParams.get('section'));
    if(anchor)anchor.scrollIntoView({behavior:'instant'});
    else window.scrollTo({top:restore?(positions.get(pageKey)||0):0,behavior:'instant'});
    main.focus({preventScroll:true});
  });
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
  const href=a.getAttribute('href');
  if(a.classList.contains('skip')){e.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({behavior:'instant'});return;}
  if(!href?.startsWith('#/'))return;
  if(routeURL().pathname==='/works')worksReturn=routeKey();
  const restore=a.hasAttribute('data-back-works');
  e.preventDefault();navigate(restore?worksReturn:href.slice(1),{restore});
});
window.addEventListener('popstate',()=>navigate(routeKey(),{pop:true,restore:true}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('nav').classList.contains('open')){document.querySelector('nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');document.querySelector('.menu-toggle').focus();}});
let gallery=[],galleryIndex=0,galleryOrigin=null;
const lightbox=document.querySelector('#lightbox');
function paintGallery(){const item=gallery[galleryIndex];document.querySelector('#gallery-view').innerHTML=item.src?`<img class="gallery-image" src="${esc(item.src)}" alt="${esc(item.caption)}">`:art(item.category);document.querySelector('#gallery-caption').textContent=item.caption;document.querySelector('#gallery-counter').textContent=`${galleryIndex+1} / ${gallery.length}`;document.querySelector('#gallery-prev').disabled=gallery.length<2;document.querySelector('#gallery-next').disabled=gallery.length<2;}
function moveGallery(delta){galleryIndex=(galleryIndex+delta+gallery.length)%gallery.length;paintGallery();}
document.querySelector('#gallery-close').onclick=()=>lightbox.close();document.querySelector('#gallery-prev').onclick=()=>moveGallery(-1);document.querySelector('#gallery-next').onclick=()=>moveGallery(1);lightbox.addEventListener('close',()=>galleryOrigin?.focus());lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();moveGallery(1)}if(e.key==='ArrowLeft'){e.preventDefault();moveGallery(-1)}});let touchStart=null;lightbox.addEventListener('touchstart',e=>touchStart=e.changedTouches[0].clientX,{passive:true});lightbox.addEventListener('touchend',e=>{if(touchStart!==null){const dx=e.changedTouches[0].clientX-touchStart;if(Math.abs(dx)>50)moveGallery(dx<0?1:-1);touchStart=null;}},{passive:true});
function bindPage(){bindCoding();bindLionDemo();document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{const url=b.dataset.filter==='all'?'/works':'/works?category='+b.dataset.filter;const y=scrollY;navigate(url);requestAnimationFrame(()=>scrollTo(0,y));});document.querySelectorAll('[data-gallery]').forEach(b=>b.onclick=()=>{const p=projects.find(p=>p.id===b.dataset.project);gallery=p.gallery?.length?p.gallery.filter(g=>safeURL(g.src)).map(g=>({src:safeURL(g.src),caption:g.caption||p.title})):[{category:p.category,caption:'概念示意 · 非實際作品'},{category:p.category,caption:'細節版位 · 非實際作品'}];if(!gallery.length)return;galleryIndex=Number(b.dataset.gallery)%gallery.length;galleryOrigin=b;paintGallery();lightbox.showModal();});const start=document.querySelector('[data-demo-start]'),shift=document.querySelector('[data-demo-shift]');if(start&&shift){let step=0,active=false;const states=['Action →︎ Response','Observe →︎ Connect','Space →︎ Experience'];const update=()=>{document.querySelector('.demo-feedback').textContent=active?states[step]:'等待啟動';document.querySelector('.demo').classList.toggle('active',active);};start.onclick=()=>{active=!active;start.textContent=active?'停止示例':'啟動示例';shift.disabled=!active;update();};shift.onclick=()=>{step=(step+1)%states.length;update();};shift.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step=(step+(e.key==='ArrowRight'?1:2))%states.length;update();}};}document.querySelectorAll('video').forEach(v=>{v.addEventListener('error',()=>{const message=v.parentElement.querySelector('.media-error');if(message)message.hidden=false;});v.querySelector('source')?.addEventListener('error',()=>{const message=v.parentElement.querySelector('.media-error');if(message)message.hidden=false;});});}
const cursor=document.querySelector('#cursor');document.addEventListener('pointermove',e=>{const target=e.target.closest('[data-cursor]');if(e.pointerType==='mouse'&&target&&!matchMedia('(prefers-reduced-motion: reduce)').matches){cursor.style.display='flex';cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px';cursor.textContent=target.dataset.cursor;}else cursor.style.display='none';});document.addEventListener('pointerleave',()=>cursor.style.display='none');
document.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement){const holder=e.target.parentElement;holder.classList.add('main-image-failed');e.target.hidden=true;if(!holder.querySelector('.image-fallback')){const notice=document.createElement('span');notice.className='image-fallback';notice.textContent='圖片暫時無法載入';holder.append(notice);}}},true);
// All animation is optional; navigation and content never depend on it.
const reducedMedia=matchMedia('(prefers-reduced-motion: reduce)');
let userReduced=false;
try{userReduced=localStorage.getItem('lulu-reduced-motion')==='true';}catch{}
let motionCleanups=[];
let revealObserver=null;
let canvasFrame=0;
function isReduced(){return userReduced||reducedMedia.matches;}
function syncMotion(){
  document.body.classList.toggle('reduce-motion',isReduced());
}
reducedMedia.addEventListener('change',()=>{syncMotion();enhance();});
syncMotion();
function enhance(){
  motionCleanups.forEach(fn=>fn());motionCleanups=[];
  revealObserver?.disconnect();cancelAnimationFrame(canvasFrame);
  document.querySelectorAll('.scene').forEach(setupScene);
  document.querySelectorAll('.work-card').forEach(setupCard);
  const revealTargets=document.querySelectorAll('.section-heading,.work-card,.story,.journey-row,.detail-block,.about-layout');
  if(!isReduced()){
    revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('arrived');revealObserver.unobserve(entry.target);}
    }),{threshold:0.08});
    revealTargets.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',(i%2)*80+'ms');revealObserver.observe(el);});
  }else revealTargets.forEach(el=>el.classList.add('arrived'));
  document.querySelectorAll('.hero-copy h1,.page-intro h1').forEach(el=>el.classList.add('title-enter'));
  setupLightField();setupOpening();setupSiteCaptionAlignment();setupSpiritPage();
  updateReadingProgress();
}
function setupScene(scene){
  const slider=scene.querySelector('input');
  const button=scene.querySelector('.scene-control');
  const output=scene.querySelector('output');
  const stage=scene.querySelector('.scene-stage');
  let layout=scene.dataset.layout||'corners';
  const pieces=[...scene.querySelectorAll('.scene-piece')];
  const initial=[[-86,45],[100,65],[-75,-89]];
  const targets={corners:[[.23,.75],[.77,.75],[.5,.23]],orbit:[[.2,.64],[.8,.64],[.5,.2]]};
  function update(value){
    const v=Math.max(0,Math.min(100,Number(value)));
    slider.value=v;output.textContent=Math.round(v)+'%';
    scene.style.setProperty('--explode',v/100);
    const w=stage.clientWidth,h=stage.clientHeight,t=v/100;
    const unit=parseFloat(getComputedStyle(scene).getPropertyValue('--unit'))||1;
    pieces.forEach((piece,i)=>{
      const [tx,ty]=targets[layout][i];
      const x=initial[i][0]*unit*(1-t)+(tx-.5)*w*t;
      const y=initial[i][1]*unit*(1-t)+(ty-.49)*h*t;
      const finalSize=Math.min(w*.39,h*(layout==='orbit'?.34:.43));
      const scale=1+(finalSize/Math.max(1,piece.offsetWidth)-1)*t;
      piece.style.transform=`translate(-50%,-50%) translate3d(${x}px,${y}px,0) rotate(${[-7,5,-6][i]*t}deg) scale(${scale})`;
    });
    scene.classList.toggle('exploded',v>50);
    button.setAttribute('aria-pressed',v>50);
    button.textContent=v>50?'組合空間 −':'拆解空間 ＋';
  }
  slider.oninput=()=>update(slider.value);
  button.onclick=()=>update(Number(slider.value)>50?0:100);
  scene.querySelectorAll('[data-layout]').forEach(b=>b.onclick=()=>{
    layout=b.dataset.layout;scene.dataset.layout=layout;
    scene.querySelectorAll('[data-layout]').forEach(n=>n.setAttribute('aria-pressed',n===b));
    update(100);
  });
  scene.querySelectorAll('.scene-piece').forEach((piece,index)=>{
    piece.onfocus=()=>{selectCategory(piece.dataset.cat);document.querySelectorAll('.scene-index').forEach(n=>n.textContent=index+1);};
    piece.onclick=()=>{selectCategory(piece.dataset.cat);document.querySelectorAll('.scene-index').forEach(n=>n.textContent=index+1);};
  });
  stage.onpointermove=e=>{
    if(e.pointerType!=='mouse'||isReduced())return;
    const r=stage.getBoundingClientRect();
    stage.style.setProperty('--view-x',((e.clientX-r.left)/r.width-.5)*9+'deg');
    stage.style.setProperty('--view-y',-((e.clientY-r.top)/r.height-.5)*7+'deg');
  };
  stage.onpointerleave=()=>{stage.style.setProperty('--view-x','0deg');stage.style.setProperty('--view-y','0deg');};
  const ro=new ResizeObserver(()=>update(slider.value));ro.observe(stage);
  motionCleanups.push(()=>ro.disconnect());
  update(slider.value);
}
function setupCard(card){
  const cover=card.querySelector('.cover');
  card.onpointermove=e=>{
    if(e.pointerType!=='mouse'||isReduced())return;
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    cover.style.setProperty('--tilt-x',(0.5-y)*5+'deg');cover.style.setProperty('--tilt-y',(x-.5)*7+'deg');
    cover.style.setProperty('--shine-x',x*100+'%');cover.style.setProperty('--shine-y',y*100+'%');
  };
  card.onpointerleave=()=>{cover.style.setProperty('--tilt-x','0deg');cover.style.setProperty('--tilt-y','0deg');};
}
let readingFrame=0;
function updateReadingProgress(){
  const max=document.documentElement.scrollHeight-innerHeight;
  document.querySelector('.reading-progress').style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;
}
window.addEventListener('scroll',()=>{if(readingFrame)return;readingFrame=requestAnimationFrame(()=>{updateReadingProgress();readingFrame=0;});},{passive:true});
// A canvas interaction study: movement, touch and keyboard all influence a field.
function setupLightField(){
  const old=document.querySelector('.demo,.light-field');
  if(!old)return;
  const section=old.closest('section');
  section.querySelector('h2').innerHTML='A space that responds.<small> ／ 光場互動研究</small>';
  section.querySelector('.demo-caption').textContent='網站互動示例，非實際作品。啟動後移動游標、在畫面上拖動，或使用方向鍵；按下空白鍵可發出波紋。';
  section.querySelector('.demo-controls')?.remove();section.querySelector('.field-controls')?.remove();
  old.outerHTML=`<div class="light-field"><canvas tabindex="0" aria-label="互動光場。方向鍵移動光源，空白鍵產生波紋。"></canvas><div class="field-overlay"><span>MOVE / TOUCH / FEEL</span><strong>Every action<br><em>leaves a trace.</em></strong><button class="field-start">啟動光場 ↗︎</button></div><div class="field-readout" aria-hidden="true"><span>INPUT <b class="field-input">—</b></span><span>RESPONSE / RESONANCE</span></div></div><div class="field-controls"><label>回饋模式 <select class="field-mode"><option value="waves">流動波紋</option><option value="particles">微光星群</option><option value="orbit">環形共振</option></select></label><button class="pill field-pulse" disabled>產生波紋 ◎</button><button class="text-link field-stop" disabled>停止互動</button><span class="field-status" role="status">尚未啟動</span></div>`;
  const root=section.querySelector('.light-field'),canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d');
  const start=root.querySelector('.field-start'),pulse=section.querySelector('.field-pulse'),stop=section.querySelector('.field-stop');
  let mode='waves';
  const modeSelect=section.querySelector('.field-mode');
  modeSelect.onchange=()=>{mode=modeSelect.value;draw(performance.now());status.textContent='已切換：'+modeSelect.selectedOptions[0].textContent;};
  let active=false,w=0,h=0,px=.5,py=.5,lastTime=0,ripples=[],visible=true;
  const status=section.querySelector('.field-status');
  function resize(){const r=root.getBoundingClientRect();w=r.width;h=r.height;const d=Math.min(devicePixelRatio||1,2);canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw(performance.now());}
  function draw(time){
    ctx.clearRect(0,0,w,h);ctx.fillStyle='#39332F';ctx.fillRect(0,0,w,h);
    const t=isReduced()?0:time*.00035;
    const focusX=px*w,focusY=py*h;
    const glow=ctx.createRadialGradient(focusX,focusY,0,focusX,focusY,Math.max(w,h)*.65);
    glow.addColorStop(0,'rgba(185,173,160,.25)');glow.addColorStop(1,'rgba(57,51,47,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    if(mode==='waves')for(let col=0;col<25;col++){
      ctx.beginPath();
      for(let row=0;row<35;row++){
        const x=col*w/24,y=row*h/34,dx=x-focusX,dy=y-focusY,dist=Math.hypot(dx,dy);
        const energy=active?Math.exp(-dist/(w*.28)):0.12;
        let bend=Math.sin(row*.23+t+col*.15)*6;
        if(active)bend+=Math.sin(dist*.025-t*4)*energy*30;
        for(const wave of ripples){const radius=(time-wave.time)*.23;bend+=Math.exp(-Math.pow((dist-radius)/28,2))*18;}
        row?ctx.lineTo(x+bend,y):ctx.moveTo(x+bend,y);
      }
      ctx.strokeStyle=['#f3f0eaaa','#b9ada0aa','#e5ded5aa','#998675aa'][col%4];ctx.lineWidth=col%3===0?1.1:.7;ctx.stroke();
    }
    if(mode==='particles')for(let i=0;i<90;i++){
      const ax=((i*137.5)%997)/997*w,ay=((i*83.7)%593)/593*h;
      const distance=Math.hypot(ax-focusX,ay-focusY),pull=active?Math.exp(-distance/(w*.35))*.25:0;
      const x=ax+(focusX-ax)*pull+Math.sin(t*2+i)*5,y=ay+(focusY-ay)*pull+Math.cos(t*2+i)*5;
      ctx.beginPath();ctx.arc(x,y,2+i%4,0,Math.PI*2);ctx.fillStyle=['#f3f0ea','#b9ada0','#e5ded5','#998675'][i%4];ctx.fill();
      if(active&&distance<100){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(focusX,focusY);ctx.strokeStyle='#e5ded52b';ctx.stroke();}
    }
    if(mode==='orbit')for(let i=0;i<16;i++){
      ctx.beginPath();ctx.ellipse(focusX,focusY,15+i*15,10+i*9,Math.sin(t)*.5+i*.12,0,Math.PI*2);
      ctx.strokeStyle=['#f3f0ea99','#b9ada099','#e5ded599','#99867599'][i%4];ctx.lineWidth=1.5;ctx.stroke();
    }
    if(mode!=='waves')for(const wave of ripples){ctx.beginPath();ctx.arc(focusX,focusY,(time-wave.time)*.16,0,Math.PI*2);ctx.strokeStyle='#ffffff55';ctx.stroke();}
    if(active){ctx.beginPath();ctx.arc(focusX,focusY,5,0,Math.PI*2);ctx.fillStyle='#f3f0ea';ctx.fill();ctx.beginPath();ctx.arc(focusX,focusY,18,0,Math.PI*2);ctx.strokeStyle='#b9ada0';ctx.stroke();}
    ripples=ripples.filter(r=>time-r.time<2500);
  }
  function loop(time){if(active&&visible&&!document.hidden&&!isReduced()&&time-lastTime>25){draw(time);lastTime=time;}if(active&&!isReduced())canvasFrame=requestAnimationFrame(loop);}
  function startField(){active=true;root.classList.add('running');pulse.disabled=false;stop.disabled=false;status.textContent='已啟動 · 可拖動或使用方向鍵';canvas.focus({preventScroll:true});draw(performance.now());cancelAnimationFrame(canvasFrame);if(!isReduced())canvasFrame=requestAnimationFrame(loop);}
  function stopField(){active=false;root.classList.remove('running');pulse.disabled=true;stop.disabled=true;cancelAnimationFrame(canvasFrame);status.textContent='互動已停止';ripples=[];draw(performance.now());start.focus({preventScroll:true});}
  function emit(){if(!active)return;ripples.push({time:performance.now()});if(isReduced()){px=1-px;draw(performance.now());}status.textContent=isReduced()?'已更新靜態光場':'波紋已產生';}
  function move(e){if(!active)return;const r=canvas.getBoundingClientRect();px=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));py=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));root.querySelector('.field-input').textContent=e.pointerType==='touch'?'TOUCH':'POINTER';if(isReduced())draw(performance.now());}
  canvas.onpointerdown=e=>{if(!active)return;canvas.setPointerCapture(e.pointerId);move(e);emit();};
  canvas.onpointermove=move;
  canvas.onkeydown=e=>{if(!active)return;const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '];if(!keys.includes(e.key))return;e.preventDefault();if(e.key===' '){emit();return;}px=Math.max(.05,Math.min(.95,px+(e.key==='ArrowLeft'?-.06:e.key==='ArrowRight'?.06:0)));py=Math.max(.05,Math.min(.95,py+(e.key==='ArrowUp'?-.06:e.key==='ArrowDown'?.06:0)));root.querySelector('.field-input').textContent='KEYBOARD';if(isReduced())draw(performance.now());};
  start.onclick=startField;pulse.onclick=emit;stop.onclick=stopField;
  const ro=new ResizeObserver(resize);ro.observe(root);
  const io=new IntersectionObserver(entries=>visible=entries[0].isIntersecting);io.observe(root);
  motionCleanups.push(()=>{active=false;cancelAnimationFrame(canvasFrame);ro.disconnect();io.disconnect();});
}



function setupSiteCaptionAlignment(){
 const research=document.querySelector('.hakka-research');
 if(!research)return;
 const stack=research.querySelector('.hakka-site-stack');
 const concepts=research.querySelector('.hakka-concepts');
 const target=concepts?.querySelector(':scope > div:last-child figcaption');
 if(!stack||!target)return;
 let frame=0;
 const align=()=>{
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   if(!stack.isConnected)return;
   if(innerWidth<=600){stack.style.removeProperty('width');return;}
   const available=target.getBoundingClientRect().top-stack.getBoundingClientRect().top;
   const caption=stack.querySelector('figcaption').getBoundingClientRect().height;
   const gap=parseFloat(getComputedStyle(stack).rowGap)||0;
   const width=Math.max(100,Math.min(410,stack.parentElement.clientWidth,(available-caption-gap)*1.36/2));
   stack.style.width=width+'px';
  });
 };
 const observer=new ResizeObserver(align);
 observer.observe(concepts);observer.observe(research.querySelector('.hakka-copy'));
 research.querySelectorAll('img').forEach(img=>img.addEventListener('load',align));
 window.addEventListener('resize',align);document.fonts.ready.then(align);align();
 motionCleanups.push(()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('resize',align);research.querySelectorAll('img').forEach(img=>img.removeEventListener('load',align));});
}

function opening(){return `<section class="opening" aria-label="作品集開場"><div class="opening-sticky"><div class="opening-top"><span>LULU ZHANG / PORTFOLIO</span><span>SPACE →︎ EXPERIENCE</span></div><div class="opening-art" aria-hidden="true">${categories.map((c,i)=>`<div class="opening-object" style="--i:${i}">${art(c.id)}</div>`).join('')}<div class="opening-frame"></div></div><div class="opening-copy"><p class="eyebrow">A SHIFT IN PERSPECTIVE</p><h1><span class="opening-line">From Space</span><span class="opening-line">to <em>Experience.</em></span></h1><p>從空間出發，讓每一次互動成為新的視角。</p></div><div class="opening-arrival"><span>SPACE / SCREEN / EXPERIENCE</span><h2>換個視角，<br>看見更多可能。</h2><p>我的設計探索，從這裡開始。</p></div><div class="opening-bottom"><span class="opening-cue">向下捲動，展開空間 ↓︎</span><a class="pill opening-enter" href="#/">進入作品集 ↗︎</a><span class="opening-progress" aria-hidden="true">00 / 100</span></div></div></section>`;}
function setupOpening(){
  const root=document.querySelector('.opening');if(!root)return;
  const objects=[...root.querySelectorAll('.opening-object')];let frame=0;
  function draw(){frame=0;const span=Math.max(1,root.offsetHeight-innerHeight),t=Math.max(0,Math.min(1,-root.getBoundingClientRect().top/span));
    const compact=innerWidth<700, reduced=isReduced(),p=reduced?0:t;
    const spread=Math.min(innerWidth*(compact?.31:.34),470),height=innerHeight;
    const starts=[[-55,35],[85,65],[-65,-65]],ends=[[-1,1],[1,1],[0,-1]];
    objects.forEach((el,i)=>{const x=starts[i][0]*(1-p)+ends[i][0]*spread*p,y=starts[i][1]*(1-p)+ends[i][1]*height*.2*p-height*.12*p;el.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) rotate(${ends[i][0]*p*9}deg) scale(${.86-p*.16})`;});
    const copy=root.querySelector('.opening-copy');copy.style.transform=`translateY(${-p*height*.32}px) scale(${1-p*.12})`;copy.style.opacity=1-Math.max(0,p-.25)/.75;
    root.querySelectorAll('.opening-line').forEach((line,i)=>line.style.transform=`translateX(${(i?1:-1)*p*(compact?40:130)}px)`);
    const arrival=root.querySelector('.opening-arrival');arrival.style.transform=`translateY(${(1-p)*height*.35}px)`;arrival.style.opacity=reduced?0:Math.max(0,(p-.4)/.6);
    root.querySelector('.opening-frame').style.transform=`translateY(${-p*height*.15}px) rotate(${-12+p*24}deg) scale(${1+p*.7})`;
    root.style.setProperty('--opening-progress',t);root.querySelector('.opening-progress').textContent=String(Math.round(t*100)).padStart(2,'0')+' / 100';root.querySelector('.opening-cue').textContent=t>.9?'空間已展開 · 進入探索 ↗︎':'向下捲動，展開空間 ↓︎';
  }
  const update=()=>{if(!frame)frame=requestAnimationFrame(draw);};window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);draw();motionCleanups.push(()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);});
}




render();
requestAnimationFrame(()=>document.getElementById(routeURL().searchParams.get('section'))?.scrollIntoView());



function residentialDetail(p){
 const shot=(index,cls='')=>`<figure class="residential-shot ${cls}"><div class="static-image"><img src="${p.gallery[index].src}" alt="${esc(p.gallery[index].caption)}" loading="lazy"></div><figcaption>${esc(p.gallery[index].caption)}</figcaption></figure>`;
 return `<article class="wrap residential"><section class="page-intro"><a class="back-link" href="#/works?category=space" data-back-works>←︎ 返回作品總覽</a><div class="eyebrow">SPACE / RESIDENTIAL DESIGN</div><h1>ACCOMODATE</h1><div class="project-tags"><span>高中二年級 · 室內製圖</span><span>CAD / SketchUp / V-Ray</span></div></section><section class="residential-intro"><div><span class="eyebrow">01 / CONCEPT</span><h2>容納生活，<br>也容納自己。</h2></div><div><p>這件作品以建案公司提供的既有大樓平面圖為基礎，透過讀圖與改作，完成 CAD 重繪、SketchUp 建模及 V-Ray 渲染。原始建築配置來自建案圖面，我的製作重點是將平面資訊轉化為圖面與立體空間，並呈現室內材質與光線。</p><p>以一家四口的生活為情境，運用新古典線條與淡色系營造溫馨的居所，讓家成為能放鬆、與自己及家人和解的容身之地。</p></div></section><section class="section"><div class="section-heading"><h2>From plan to space.<small>參考圖面與 CAD 重繪</small></h2></div><figure class="residential-shot reference-plan"><div class="static-image"><img src="assets/accomodate/reference-plan.webp" alt="原始參考平面圖" loading="eager"></div><figcaption>原始參考平面圖 · 建案公司提供之圖面作為改作基礎</figcaption></figure><div class="residential-pair plans">${shot(7)}${shot(8)}</div></section><section class="section"><div class="section-heading"><h2>Living together.<small>公共空間 · 客廳、廚房與陽台</small></h2></div>${shot(0)}${shot(1)}<div class="residential-pair">${shot(6)}${shot(5)}</div></section><section class="section"><div class="section-heading"><h2>A room of one’s own.<small>私人空間 · 主臥、次臥與單人間</small></h2></div>${shot(2)}<div class="residential-pair">${shot(3)}${shot(4)}</div></section><section class="section"><div class="section-heading"><h2>A quiet material palette.<small>材質計畫</small></h2></div><p class="material-intro">淺木、白石與織物，營造柔和層次。</p><div class="material-grid">${p.gallery.slice(9).map((g,i)=>shot(i+9)).join('')}</div></section><section class="section contact-banner"><h2>繼續探索空間。</h2><a class="pill" href="#/works?category=space" data-back-works>返回作品總覽 ↗︎</a></section></article>`;
}

function hakkaDetail(p){
 const shot=(name,caption,cls='')=>`<figure class="residential-shot ${cls}"><div class="static-image"><img src="assets/hakka-cinema/${name}.webp" alt="${caption}" loading="lazy"></div><figcaption>${caption}</figcaption></figure>`;
 return `<article class="wrap residential hakka-project"><section class="page-intro"><a class="back-link" href="#/works?category=space" data-back-works>←︎ 返回作品總覽</a><div class="eyebrow">SPACE / GRADUATION PROJECT</div><h1>客映食光</h1><p>我參與企劃書、SketchUp 建模、Enscape 渲染與實體模型製作，將空間提案逐步轉成能被閱讀與觀看的成果。</p><div class="project-tags"><span>高中三年級 · 專題製作</span><span>團隊作品 · 空間設計</span><span>SketchUp / Enscape</span><span>生成式 AI 輔助：Vizcom</span></div></section>
 ${shot('cover','建築外觀 · 桐花曲面與竹構入口','hakka-cover')}
 <section class="section contribution-focus" aria-labelledby="hakka-my-work"><div class="eyebrow">MY CONTRIBUTION / 我的工作</div><h2 id="hakka-my-work">讓空間提案，<br>從文字走向立體。</h2><p class="contribution-lead">我的分工涵蓋企劃書製作、SketchUp 繪製、Enscape 空間渲染與模型製作。在團隊專題中，我參與從資料呈現到數位與實體表達的製作，累積以不同媒材說明同一個空間的能力。</p><div class="contribution-grid contribution-grid-four"><div><span class="eyebrow">01 / COMMUNICATION</span><h3>企劃書製作</h3><p>參與將團隊研究與設計內容整理成企劃書，讓基地背景、設計概念與成果有清楚的閱讀脈絡。</p><p class="ability-line">展現能力 · 資訊組織、提案表達</p></div><div><span class="eyebrow">02 / MODELING</span><h3>SketchUp 繪製</h3><p>參與三維模型繪製，以立體形式呈現空間配置與造型，銜接後續的渲染表現。</p><p class="ability-line">展現能力 · 三維建模、空間表達</p></div><div><span class="eyebrow">03 / VISUALIZATION</span><h3>Enscape 空間渲染</h3><p>參與空間渲染，讓模型中的材質、光線與空間氛圍能透過影像被理解。</p><p class="ability-line">展現能力 · 材質與光影表現、視覺呈現</p><a class="text-link" href="#/works/hakka-cinema?section=hakka-renders">查看渲染成果 ↓︎</a></div><div><span class="eyebrow">04 / MAKING</span><h3>實體模型製作</h3><p>參與實體模型製作，將數位空間轉成可近距離觀察的形體與細節，作為提案展示的一部分。</p><p class="ability-line">展現能力 · 實體製作、立體呈現</p><a class="text-link" href="#/works/hakka-cinema?section=hakka-models">查看模型成果 ↓︎</a></div></div><p class="contribution-caption">以下圖面、渲染與模型呈現團隊共同成果；我的參與聚焦上述四項製作。</p></section>
 <section class="residential-intro"><div><span class="eyebrow">01 / CONTEXT</span><h2>讓文化走進<br>日常的相聚。</h2></div><div><p>客映食光以客家土樓為出發點，結合客家飲食與電影文化，提出一座能用餐、休憩、觀影的複合空間。希望孩子、一般民眾、長者與旅客，都能在生活與娛樂中接近客家文化。</p><p>團隊透過文獻整理、基地探勘與訪談，從文化保存、世代交流及觀影需求發展設計，並以平面圖、空間渲染與實體模型呈現成果。</p><p class="hakka-ai-note">以 Enscape 完成空間渲染，部分渲染圖再使用 Vizcom 進行生成式 AI 潤飾。</p></div></section>
 <div class="hakka-research"><section class="section"><div class="section-heading"><h2>A place to gather.<small>基地與設計回應</small></h2></div><p class="hakka-copy">選址於桃園中壢、世界客家博覽會世界館東側空地。設計以餐飲、電影與休憩串連不同年齡的使用者，並規劃地下停車與影廳輪椅席位，回應到訪與使用需求。</p><div class="hakka-site-stack">${shot('site','基地環境 · 周邊空地','site-left')}${shot('site','基地環境 · 場館周邊','site-right')}</div></section>
 <section class="section"><div class="section-heading"><h2>From culture to form.<small>文化元素的概念轉換</small></h2></div><div class="hakka-concepts"><div>${shot('concept-flower','桐花 →︎ 花瓣曲面 →︎ 建築外殼')}<p>以花瓣形成起伏的屋頂，讓外觀帶有掀起帷幕的意象。</p></div><div>${shot('concept-bamboo','油紙傘骨架 →︎ 竹構 →︎ 入口立面')}<p>取用傘骨的結構節奏，轉化為入口的垂直線條。</p></div><div>${shot('concept-tulou','土樓 →︎ 圓形聚合 →︎ 室內空間')}<p>以圓形向心的配置，延伸土樓共同生活與交流的概念。</p></div></div></section>
 </div><section class="section"><div class="section-heading"><h2>Reading the plan.<small>彩色平面配置</small></h2></div><p class="hakka-copy">從地下停車、一樓餐飲，到二樓售票、休憩與影廳，以及三樓臥式影廳與小包廂，逐層展開公共交流與不同尺度的觀影空間。</p><div class="hakka-plan-grid">${shot('plans-lower','B1 / 1F · 地下停車與餐飲空間','hakka-plan plan-lower')}${shot('plans-upper','2F / 3F · 影廳、休憩與包廂配置','hakka-plan plan-upper')}</div></section>
 <section class="section" id="hakka-renders"><div class="section-heading"><h2>Inside the experience.<small>空間渲染</small></h2></div><div class="hakka-render-grid">${shot('render-5','1F · 大廳入口')}${shot('render-1','2F · 售票區')}${shot('render-2','2F · 展示與休憩區')}${shot('render-3','2F · 沙發休憩區')}</div><p class="hakka-copy">二樓以暗藍色呼應客家藍染，在售票、展示與休息空間之間延續一致的色彩。影廳保留輪椅觀影位置，讓不同使用者都能參與。</p><div class="hakka-render-grid cinema-grid">${shot('render-4','2F · 影廳與輪椅席位')}${shot('render-6','3F · 臥式影廳')}${shot('render-7','3F · 小包廂影院')}</div></section>
 <section class="section" id="hakka-models"><div class="section-heading"><h2>Built in miniature.<small>實體模型與展出</small></h2></div><div class="hakka-model-overview">${shot('model','實體模型 · 整體外觀')}${shot('exhibition','作品與展板 · 展出現場')}</div><div class="hakka-model-grid">${shot('model-1','模型細節 · 座椅與家具')}${shot('model-2','模型細節 · 曲線座席')}${shot('model-3','模型細節 · 室內配置')}${shot('model-5','模型細節 · 樓層與光線')}${shot('model-6','模型細節 · 入口空間')}${shot('model-7','模型細節 · 竹構立面')}</div><p class="hakka-copy">透過實體模型呈現建築曲面、內部配置與家具細節，並以展板搭配模型展示完整的空間提案。</p></section>
 <section class="section contact-banner"><h2>繼續探索空間。</h2><a class="pill" href="#/works/spatial-study">ACCOMODATE ↗︎</a><a class="text-link" href="#/works?category=space" data-back-works>返回作品總覽 ↗︎</a></section></article>`;
}

function spiritDetail(p){
 const photo=(name,caption)=>`<figure class="wall-photo"><img src="assets/spirit-wall/${name}.webp" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;
 const video=(name,title,desc)=>`<figure class="wall-video"><video controls playsinline preload="metadata" poster="assets/spirit-wall/${name}-poster.jpg" aria-label="${title}"><source src="assets/spirit-wall/${name}.mp4" type="video/mp4">你的瀏覽器不支援影片播放。</video><div class="wall-seek"><input type="range" min="0" max="100" step="0.1" value="0" aria-label="${title}：影片進度"><output>0:00</output></div><p class="wall-video-status" role="status" aria-live="polite"></p><figcaption><strong>${title}</strong><p>${desc}</p></figcaption></figure>`;
 return `<article class="wrap spirit-project"><section class="page-intro"><a class="back-link" href="#/works?category=experience" data-back-works>←︎ 返回互動作品</a><div class="eyebrow">EXPERIENCE / INTERACTIVE PROJECTION</div><h1>心有靈昔一點通</h1><p>我負責植物動畫、角色與符號繪製，以及煙火結尾，讓互動的回應有了可見的形象。</p><div class="project-tags"><span>大一下 · 團隊作品</span><span>互動投影 / 已展出</span><span>Unity / MIDI Controller</span></div></section>
 <figure class="wall-cover"><img src="assets/spirit-wall/forest.webp" alt="竹林甦醒場景，溪流、螢火蟲與小精靈" fetchpriority="high"><figcaption>竹林甦醒 · 團隊場景成果</figcaption></figure>
 <section class="section contribution-focus" aria-labelledby="wall-my-work"><div class="eyebrow">MY CONTRIBUTION / 我的工作</div><h2 id="wall-my-work">從繪製素材，<br>到讓場景動起來。</h2><p class="contribution-lead">在這件團隊作品中，我的工作橫跨動態製作、視覺繪製與影像收尾，也參與劇情討論。我將植物、角色與自然元素製作成視覺內容，與團隊的程式及互動整合共同構成觀眾看到的回應。</p><div class="contribution-grid"><div><span class="eyebrow">01 / ANIMATION</span><h3>竹林與藤蔓動畫</h3><p>我製作竹林搖動與藤蔓生長的動畫，讓環境變化成為互動過程的一部分。</p><p class="ability-line">展現能力 · 動態製作、環境敘事</p><a class="text-link" href="#/works/interactive-installation?section=wall-process">查看場景示範 ↓︎</a></div><div><span class="eyebrow">02 / ILLUSTRATION</span><h3>小精靈與水符繪製</h3><p>我繪製小精靈與水元素符號，將抽象的自然元素轉成可辨識的角色與圖像。</p><p class="ability-line">展現能力 · 角色繪製、視覺符號表達</p><a class="text-link" href="#/works/interactive-installation?section=wall-scenes">查看場景中的素材 ↓︎</a></div><div><span class="eyebrow">03 / MOVING IMAGE</span><h3>煙火動畫與後製剪輯</h3><p>我製作最後的煙火動畫，並參與後製剪輯，以角色與作品標題完成體驗的收尾。</p><p class="ability-line">展現能力 · 影像剪輯、動畫敘事與節奏</p><a class="text-link" href="#/works/interactive-installation?section=wall-ending">觀看我的煙火動畫 ↓︎</a></div></div></section>
 <section class="section wall-overview"><div><div class="eyebrow">PROJECT / 作品背景</div><h2>讓自然，<br>回應你的動作。</h2></div><div><p>以「萬物皆有靈，山川河水亦如是」為起點，作品邀請觀眾走進竹林、召喚神靈，再與精靈共舞。透過投影與 MIDI 控制器的滑軌、滾輪及按鈕，將手部操作轉化為光影、植物與角色的變化，重新感受人與自然的連結。</p><dl class="wall-facts"><div><dt>我的分工</dt><dd>劇情討論、竹林動畫、藤蔓動畫、小精靈與水符繪製、後製剪輯、煙火動畫。</dd></div><div><dt>團隊協作</dt><dd>同學 A：整合、景深鏡頭、拉霸機與音效；同學 B：主要美術與過場動畫；同學 C：美術、霧粒子、2D 光效與跳舞動畫；同學 D：程式撰寫。劇情由團隊共同討論。</dd></div></dl></div></section>
 <section class="section"><div class="section-heading"><h2>In the exhibition.<small>先看觀眾如何參與</small></h2></div>${video('exhibition','展出紀錄 · 1 分 14 秒','現場觀眾操作控制器、觀看投影的紀錄剪輯。')}<div class="wall-photo-grid">${photo('exhibition-a','觀眾操作 MIDI 控制器與投影互動')}${photo('exhibition-c','與靈共舞 · 展出現場')}</div></section>
 <section class="section" id="wall-scenes"><div class="section-heading"><h2>A journey in four acts.<small>從操作到回應的體驗流程</small></h2></div><p class="wall-note">選擇場景查看操作方式。前三幕為 Unity 原型示意，部分效果與展出版本不同。</p><div class="wall-stage-buttons" role="group" aria-label="互動場景"><button data-wall-stage="0" aria-pressed="true">01 竹林甦醒</button><button data-wall-stage="1" aria-pressed="false">02 召喚神靈</button><button data-wall-stage="2" aria-pressed="false">03 與靈共舞</button><button data-wall-stage="3" aria-pressed="false">04 煙火結尾</button></div><div class="wall-stage" aria-live="polite">${spiritStage(0)}</div></section>
 <section class="section" id="wall-process"><div class="section-heading"><h2>My work in motion.<small>從團隊場景，看見我的製作</small></h2></div><p class="wall-note">原型與竹林示範呈現團隊整合結果，可觀察我參與製作的植物動畫；煙火影片則是我製作的獨立結尾素材。</p><div class="wall-video-grid">${video('prototype','控制器原型 · 約 55 秒','團隊原型紀錄：呈現視覺內容如何與 MIDI 操作結合。')}${video('scene-a','竹林場景示範 · 約 47 秒','團隊整合示範：我負責其中的竹林動畫；霧與控制器整合由團隊協作完成。')}<div id="wall-ending">${video('ending','我的煙火動畫 · 約 9 秒','我的製作成果：以煙火、角色與標題完成作品收尾。')}</div></div></section>
 <section class="section"><div class="section-heading"><h2>Beyond the projection.<small>三折頁與明信片</small></h2></div><p class="wall-note">團隊以印刷品延伸角色與場景，讓觀眾將作品的記憶帶離展場。</p><div class="wall-photo-grid">${photo('brochure','三折頁 · 角色與作品識別')}${photo('print-display','現場印刷品展示')}</div><div class="wall-postcards">${photo('postcard-5','明信片 · 竹林甦醒')}${photo('postcard-3','明信片 · 召喚神靈')}${photo('postcard-1','明信片 · 與靈共舞')}</div></section>
 <section class="section contact-banner"><h2>繼續探索作品。</h2><a class="pill" href="#/works?category=experience" data-back-works>返回互動作品 ↗︎</a></section></article>`;
}
function spiritStage(index){
 const stages=[
 {image:'forest-active.webp',title:'竹林甦醒',action:'轉動滾輪、調整滑軌，探索竹林。',response:'滾輪轉到底時，隱藏的角色出現；調整滑軌可改變螢火蟲數量、霧的濃度與竹林搖動速度。',experience:'觀眾從細微環境變化開始，發現自己的動作能喚醒場域。'},
 {image:'altar-active.webp',title:'召喚神靈',action:'操作拉霸機，觸發不同元素組合。',response:'三個水元素讓兩側水紋動畫顯現；草元素讓藤蔓爬上樹枝；火元素點亮燭火，另有讓底部小精靈顯現的組合。',experience:'當所有條件觸發，體驗進入最後的祭典場景。'},
 {image:'festival-active.webp',title:'與靈共舞',action:'在祭典中切換小精靈的舞蹈。',response:'小精靈隨操作切換跳舞表現，與其他角色共同形成祭典氛圍。',experience:'從探索與召喚，轉向與自然一起慶祝。'},
 {image:'ending-poster.jpg',title:'煙火結尾',action:'完成祭典後，進入結尾動畫。',response:'煙火、角色與作品標準字在動畫中依序出現。',experience:'以一段煙火影片為整段互動旅程收尾。'}];
 const s=stages[index];return `<figure class="wall-stage-figure"><img src="assets/spirit-wall/${s.image}" alt="${s.title}效果示意"><figcaption>${index===3?"煙火結尾素材 · 標題顯現畫面":"Unity 原型 · 互動效果示意"}</figcaption></figure><div><span class="eyebrow">0${index+1} / SCENE</span><h3>${s.title}</h3><dl><dt>觀眾做什麼</dt><dd>${s.action}</dd><dt>場景如何回應</dt><dd>${s.response}</dd><dt>帶來的體驗</dt><dd>${s.experience}</dd></dl></div>`;
}
function setupSpiritPage(){
 setupWallVideos();
 const buttons=[...document.querySelectorAll('[data-wall-stage]')];
 buttons.forEach(button=>button.addEventListener('click',()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelector('.wall-stage').innerHTML=spiritStage(Number(button.dataset.wallStage));}));
}

function setupWallVideos(){
 document.querySelectorAll('.wall-video video').forEach(video=>{
  const box=video.parentElement,status=box.querySelector('.wall-video-status'),range=box.querySelector('.wall-seek input'),time=box.querySelector('.wall-seek output');
  const controller=new AbortController(),options={signal:controller.signal};
  const originalSource=video.querySelector('source').src;
  let ready=location.protocol==='file:',pending=false,objectURL=null,target=0,resume=false;
  const format=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
  const update=()=>{if(Number.isFinite(video.duration)){range.value=video.currentTime/video.duration*100;time.textContent=format(video.currentTime)+' / '+format(video.duration);}};
  const prepare=async(position,play)=>{
   target=position;resume=play;
   if(ready){video.currentTime=target;if(play)video.play().catch(()=>{});return;}
   if(pending)return;
   pending=true;video.pause();status.textContent='正在準備影片，完成後即可拖曳進度…';
   const source=originalSource;
   try{
    const response=await fetch(source,{signal:controller.signal});
    if(!response.ok)throw new Error('Video unavailable');
    const blob=await response.blob();
    if(controller.signal.aborted)return;
    objectURL=URL.createObjectURL(new Blob([blob],{type:'video/mp4'}));
    ready=true;
    video.addEventListener('loadedmetadata',()=>{
     if(controller.signal.aborted)return;
     video.currentTime=Math.min(target,video.duration||target);update();
     status.textContent='';if(resume)video.play().catch(()=>{status.textContent='影片已準備好，請按播放。';});
    },{once:true,signal:controller.signal});
    video.src=objectURL;video.load();
   }catch(error){
    if(controller.signal.aborted)return;
    ready=true;status.textContent='目前使用一般播放；若無法拖曳，請重新整理頁面後再試。';
    video.currentTime=target;if(resume)video.play().catch(()=>{});
   }finally{pending=false;}
  };
  video.addEventListener('play',()=>{if(!ready)prepare(video.currentTime,true);},options);
  range.addEventListener('input',()=>{const duration=video.duration;if(Number.isFinite(duration))prepare(Number(range.value)*duration/100,!video.paused);},options);
  video.addEventListener('timeupdate',update,options);video.addEventListener('loadedmetadata',update,options);update();
  motionCleanups.push(()=>{controller.abort();video.pause();if(objectURL){if(video.isConnected){video.src=originalSource;video.load();}URL.revokeObjectURL(objectURL);}});
 });
}

function fortuneDetail(p){return `<article class="wrap page-end fortune-project"><section class="page-intro"><a class="back-link" href="#/works?category=screen" data-back-works>←︎ 返回作品總覽</a><div class="eyebrow">SCREEN / MOBILE WEB EXPERIENCE</div><h1>緣分籤詩</h1><p>以傘問心，以紋善緣。<br>將油紙傘的轉動，化為一次關於關係的自我提問。</p><div class="project-tags"><span>大二 · 團隊作品</span><span>手機網頁 / 互動介面</span><span>圖像：GPT 生成</span></div></section><div class="fortune-cover"><img src="assets/fortune/umbrella-6.png" alt="並行：雙魚環繞的傘面設計"><div><span class="eyebrow">CULTURE × INTERACTION</span><h2>一把傘，<br>六種關係的風景。</h2><p>從傳統工藝的形與紋，走向手機上的提問、轉動與反思。</p></div></div><section class="section contribution-focus"><div class="eyebrow">MY CONTRIBUTION / 我的工作</div><h2>把文化意象，<br>變成可以操作的介面。</h2><p class="contribution-lead">我與同學 A 共同完成介面設計、網頁設計，以及使用 GPT 生成網頁圖像。我的參與連結了視覺呈現與網頁體驗，讓青花、油紙傘與籤詩在手機畫面中形成一致的操作情境。</p><div class="contribution-grid"><div><span class="eyebrow">01 / INTERFACE</span><h3>介面設計</h3><p>與同學 A 共同設計起始、提問、轉傘與結果頁，將文字輸入、關係選擇與結果閱讀串成連續流程。</p><p class="ability-line">展現能力 · 介面編排、操作流程設計</p></div><div><span class="eyebrow">02 / WEB DESIGN</span><h3>網頁設計</h3><p>與同學 A 共同製作手機網頁，讓轉傘求籤的概念成為可實際開啟、操作與閱讀的體驗。</p><p class="ability-line">展現能力 · 網頁設計、互動體驗呈現</p></div><div><span class="eyebrow">03 / AI VISUALS</span><h3>GPT 圖像生成</h3><p>網頁內所有圖片皆使用 GPT 生成，由我與同學 A 共同進行生圖，應用於傘面、背景與介面視覺。</p><p class="ability-line">展現能力 · AI 圖像應用、視覺整合</p></div></div><p class="contribution-caption">團隊分工：我與同學 A 共同負責上述設計與生圖；其餘組員負責概念整理、簡報等後製。</p></section><section class="section"><div class="section-heading"><h2>A moment to reflect.<small>讓問籤成為整理心情的片刻</small></h2></div><p class="fortune-copy">作品以油紙傘與陶瓷紋樣為起點，結合青花、山水與人際關係的提問。傘面的旋轉與停止，讓等待結果的時間成為沉澱心情的過程；籤詩提供溫柔的反思方向，邀請使用者重新看待一段關係。</p><div class="contribution-grid contribution-grid-four"><div><h3>油紙傘 · 聚合與守護</h3><p>以圓滿的傘面承接緣分意象，把傳統物件轉化成手指可以轉動的介面。</p></div><div><h3>瓷器紋樣 · 關係與轉折</h3><p>以花紋、裂痕與留白表達不同的關係狀態，讓抽象的心情有可以閱讀的視覺線索。</p></div></div></section><section class="section"><div class="section-heading"><h2>Why an umbrella?<small>從設計思考到互動選擇</small></h2></div><div class="fortune-thinking"><div><span class="eyebrow">01 / STARTING POINT</span><h3>為傳統工藝找新的容器</h3><p>團隊從「文化」進行發散思考，聚焦陶瓷與油紙傘。油紙傘的圓滿與守護，連結人與人的相遇；瓷器的釉色、冰裂紋則對應關係中的流動、時間與轉折。</p></div><div><span class="eyebrow">02 / PEOPLE & CONTEXT</span><h3>讓輕鬆的提問發生在日常</h3><p>以喜愛文創、拍照與心理測驗的青年為使用情境，想像朋友在文創園區、博物館或老街中開啟網頁，針對愛情、友情、家庭與人際關係提出問題。</p></div><div><span class="eyebrow">03 / INTERACTION</span><h3>把等待設計成沉澱的過程</h3><p>「定心問緣、旋轉起舞、裂痕定格、取得緣籤」構成設計流程。轉傘讓手部動作參與等待，停下後再閱讀結果，以文化意象引導情感反思。</p></div><div><span class="eyebrow">04 / PLATFORM</span><h3>打開瀏覽器就能參與</h3><p>選擇手機網頁，降低下載與安裝的門檻。透過觸控與裝置感應連結動作和傘面，並以瀏覽器本地儲存保留週記，讓同一裝置與瀏覽器中的紀錄能延續。</p></div></div></section><section class="section"><div class="section-heading"><h2>From question to meaning.<small>四個畫面，一段完整的操作</small></h2></div><div class="fortune-screens">${['開始體驗','寫下問題','轉動油紙傘','閱讀結果'].map((t,i)=>`<figure><div class="fortune-screen"><img src="assets/fortune/screen-${i+1}.jpg" alt="${t}介面" loading="lazy"></div><figcaption>0${i+1} / ${t}</figcaption></figure>`).join('')}</div><p class="fortune-copy">寫下心中的問題，選擇關係類型，再拖動油紙傘或晃動手機。轉動結束後閱讀籤詩，回顧自己的想法。歷史紀錄保存在同一裝置、同一瀏覽器中。</p></section><section class="section fortune-demo" id="fortune-demo"><div><div class="eyebrow">TRY THE WORK / 實際體驗</div><h2>Turn the umbrella.</h2><p>在手機比例的視窗中操作原作品。電腦可用滑鼠拖動油紙傘，手機可使用觸控。</p><p class="fortune-copy">晃動功能需裝置與瀏覽器支援；如需使用感應功能，可用手機直接開啟原網站。</p><button class="pill" data-fortune-start>載入互動作品 ↗︎</button><p class="fortune-mobile-link"><a class="text-link" href="https://yazimo0319.github.io/-/" target="_blank" rel="noopener">在手機開啟原網站 ↗︎</a></p></div><div class="fortune-phone" id="fortune-player"><img src="assets/fortune/screen-1.jpg" alt="緣分籤詩手機網頁預覽"><span class="fortune-preview-label">點選「載入互動作品」開始</span></div></section><section class="section"><div class="section-heading"><h2>Six ways to connect.<small>六種傘面，六種關係的提醒</small></h2></div><p class="fortune-copy">傘紋將抽象的關係狀態轉為可觀看的意象。每次轉動後，以一段簡短文字陪伴使用者理解當下的心情。以下圖像均由我與同學 A 使用 GPT 共同生成。</p><div class="fortune-umbrellas"><figure><img src="assets/fortune/umbrella-1.png" alt="共傘傘面圖樣" loading="lazy"><figcaption><span class="eyebrow">01</span><h3>共傘</h3><p>有人願意與你同行，關係溫暖，彼此支持。</p></figcaption></figure><figure><img src="assets/fortune/umbrella-2.png" alt="微裂傘面圖樣" loading="lazy"><figcaption><span class="eyebrow">02</span><h3>微裂</h3><p>關係中有細小裂痕，需要修補與理解。</p></figcaption></figure><figure><img src="assets/fortune/umbrella-3.png" alt="雨停傘面圖樣" loading="lazy"><figcaption><span class="eyebrow">03</span><h3>雨停</h3><p>低潮終會過去，是整理心情的時刻。</p></figcaption></figure><figure><img src="assets/fortune/umbrella-4.png" alt="回風傘面圖樣" loading="lazy"><figcaption><span class="eyebrow">04</span><h3>回風</h3><p>過去的人事物，可能再度吹回心中。</p></figcaption></figure><figure><img src="assets/fortune/umbrella-5.png" alt="留白傘面圖樣" loading="lazy"><figcaption><span class="eyebrow">05</span><h3>留白</h3><p>現在不必急著決定，給自己一些空白。</p></figcaption></figure><figure><img src="assets/fortune/umbrella-6.png" alt="並行傘面圖樣" loading="lazy"><figcaption><span class="eyebrow">06</span><h3>並行</h3><p>關係正在靠近，不必催促，真誠就好。</p></figcaption></figure></div></section><a class="text-link" href="#/works?category=screen">返回數位與媒體作品 ↗︎</a></article>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fortune-start]');if(!b)return;const host=document.getElementById('fortune-player');const frame=document.createElement('iframe');frame.src='https://yazimo0319.github.io/-/';frame.title='緣分籤詩手機網頁互動體驗';host.replaceChildren(frame);b.textContent='重新載入作品 ↻';});

function gameDetail(p){return `<article class="wrap page-end game-project">
<section class="page-intro"><a class="back-link" href="#/works?category=experience" data-back-works>←︎ 返回作品總覽</a><div class="eyebrow">EXPERIENCE / GAME ART</div><h1>落點分析</h1><p>把「落點」化為遊戲，<br>以黑色幽默回看追逐分數的教育環境。</p><div class="project-tags"><span>大一 · 團隊作品</span><span>遊戲 / 背景美術</span></div></section>
<figure class="game-cover"><img src="assets/landing-analysis/cover.jpg" alt="落點分析團隊封面：夕照中的建築與遊戲角色"><figcaption>團隊封面成果 · 我負責背景美術；角色及其他視覺元素為團隊共同成果。</figcaption></figure>
<section class="section contribution-focus"><div class="eyebrow">MY CONTRIBUTION / 我的工作</div><h2>Build the atmosphere.<small>從封面到遊戲場景的背景美術</small></h2><p class="contribution-lead">我負責封面的背景美術、遊戲開頭的黑板美術，以及遊戲中的背景。我的工作橫跨作品的第一印象、開場情境與遊玩畫面，透過建築、色彩與場景圖像，讓作品的視覺主題延續到不同畫面。</p><div class="contribution-grid"><div><span class="eyebrow">01 / COVER BACKGROUND</span><h3>封面背景</h3><p>繪製封面中的背景美術，以天空與建築建立場景，承接團隊角色與標題的視覺呈現。</p><p class="ability-line">展現能力 · 場景構圖、背景繪製</p></div><div><span class="eyebrow">02 / OPENING ART</span><h3>開場黑板</h3><p>製作遊戲開頭的黑板美術，透過粉筆字與手繪圖案，把校園與考試的主題帶入進入遊戲前的畫面。</p><p class="ability-line">展現能力 · 主題轉譯、畫面編排</p></div><div><span class="eyebrow">03 / ENVIRONMENT ART</span><h3>遊戲背景</h3><p>繪製建築立面、天空與地面等背景素材，提供遊戲場景所需的視覺內容。</p><p class="ability-line">展現能力 · 場景素材製作、視覺一致性</p></div></div><p class="contribution-caption">我負責封面、黑板與遊戲背景美術，組員負責遊戲程式與整合。</p></section>
<section class="section game-overview"><div><div class="eyebrow">CONCEPT / 作品概念</div><h2>More than a score.<small>當一切都被換算成分數</small></h2></div><div><p>《落點分析》從臺灣教育中的繁重課業與升學壓力出發，用「落點」的雙關，將升學結果與角色下墜的遊戲機制連在一起。</p><p>遊戲以誇張的墜落情境與考試包裝，讓玩家在閃避障礙的過程中面對分數、評級與排名。連逃離壓力的想像都被重新納入評量，構成作品對填鴨式教育與高分要求的諷刺。</p></div></section>
<section class="section game-opening"><figure><img src="assets/landing-analysis/screen-1.jpg" alt="我繪製的開場黑板：落點分析粉筆字與校園塗鴉" loading="lazy"><figcaption>實際遊戲開場 · 黑板美術由我繪製，按鈕與功能由團隊整合。</figcaption></figure><div><div class="eyebrow">OPENING / 開場美術</div><h2>A familiar classroom.<small>用黑板建立校園情境</small></h2><p>綠色黑板、粉筆線條與手繪塗鴉，讓畫面一開始就連結到熟悉的教室。我繪製開場的黑板，團隊再將按鈕與遊戲功能整合到畫面中。</p><p>封面以較豐富的色彩與建築構圖帶出情境；開場轉為清楚的直式黑板畫面，將視覺焦點收回作品名稱與校園主題。</p></div></section>
<section class="section"><div class="section-heading"><h2>Two ways to play.<small>模擬考與正式測驗</small></h2></div><div class="game-modes"><div><span class="eyebrow">01 / PRACTICE</span><h3>模擬考試</h3><p>左右滑動，閃避建築間的障礙物。碰到障礙便結算，持續時間越長，得分越高；玩家可以反覆練習。</p></div><div><span class="eyebrow">02 / EXAM</span><h3>正式測驗</h3><p>同樣透過左右滑動避開障礙，以越接近地面、分數越高的方式計分，最後以優、甲、乙、丙呈現評級。</p></div></div><ol class="game-flow"><li><span>01</span>選擇模式</li><li><span>02</span>輸入班級、座號與姓名</li><li><span>03</span>左右滑動避開障礙</li><li><span>04</span>查看成績與榜單</li></ol><p class="contribution-caption">模擬考可再次練習，正式測驗以成績結算收束。</p></section>
<section class="section"><div class="section-heading"><h2>From start to results.<small>完整遊戲流程</small></h2></div><p class="game-copy">從熟悉的黑板出發，選擇考試、閱讀題本，接著在建築間左右移動，最後領取成績並查看排名。以下為實際遊戲畫面，保留完整比例；其中開場黑板與遊戲背景美術由我負責，其餘介面及整合為團隊成果。</p><div class="game-screens">${[['開始遊戲','黑板與粉筆塗鴉建立校園情境。'],['選擇模式','選擇正式考試或模擬考試。'],['閱讀題本','查看測驗說明，填寫個人資訊。'],['進入遊戲','在我繪製的建築背景之間，左右滑動閃避障礙。'],['查看成績','以成績通知單呈現分數與評級。'],['領獎與排名','以金榜題名畫面呈現排行榜。']].map(([title,desc],i)=>`<figure><img src="assets/landing-analysis/screen-${i+1}.jpg" alt="落點分析：${title}" loading="lazy"><figcaption><span class="eyebrow">0${i+1}</span><h3>${title}</h3><p>${desc}</p></figcaption></figure>`).join('')}</div></section>
<section class="section game-sound"><div class="section-heading"><h2>Sounds we remember.<small>團隊的音樂與音效選擇</small></h2></div><p class="game-copy">我們選擇大家熟悉的校園聲音，讓聽覺也參與遊戲敘事。從開場、考試到領獎，音樂與音效接續喚起學生時期的共同記憶，呼應作品對考試與評量的諷刺。</p><div class="contribution-grid"><div><span class="eyebrow">01 / OPENING</span><h3>小學直笛</h3><p>開頭使用大家熟悉的小學直笛音樂，搭配黑板畫面，帶出校園生活的熟悉感。</p></div><div><span class="eyebrow">02 / INSTRUCTIONS</span><h3>考試語音播報</h3><p>考卷說明採用考試語音，將正式測驗的聽覺經驗帶入遊戲，延續題本與成績單的考試包裝。</p></div><div><span class="eyebrow">03 / RESULTS</span><h3>熟悉的領獎音效</h3><p>最後領獎時搭配熟悉的音效，與金榜題名、排名畫面一起完成體驗，呼應追逐分數與名次的主題。</p></div></div><p class="contribution-caption">音樂與音效選擇為團隊共同的設計安排；我的個人分工為前述背景美術。</p></section>
<section class="section game-record"><div class="section-heading"><h2>Watch the game.<small>實際遊玩紀錄</small></h2></div><p class="game-copy">觀看完整遊戲操作，並聆聽開場直笛、考試播報與領獎音效。影片由你按下播放後開始，可調整音量、拖曳進度或全螢幕觀看。</p><figure class="wall-video game-video"><video controls playsinline preload="metadata" poster="assets/landing-analysis/screen-1.jpg" aria-label="落點分析完整遊戲操作影片"><source src="assets/landing-analysis/falling.mp4" type="video/mp4">你的瀏覽器不支援影片播放。</video><div class="wall-seek"><input type="range" min="0" max="100" step="0.1" value="0" aria-label="落點分析影片進度"><output>0:00</output></div><p class="wall-video-status" role="status" aria-live="polite"></p><figcaption>落點分析 · 團隊遊戲實際操作紀錄</figcaption></figure></section><a class="text-link" href="#/works?category=experience">繼續探索互動與展演作品 ↗︎</a></article>`;}

function butterDetail(p){return `<article class="wrap page-end butter-project"><section class="page-intro"><a class="back-link" href="#/works?category=screen" data-back-works>←︎ 返回作品總覽</a><div class="eyebrow">SCREEN / MOTION STUDY</div><h1>Butterfly.<small>AE 粒子特效練習</small></h1><p>以蝴蝶、文字與粒子消散，練習短片中的動態表現。</p><div class="project-tags"><span>大一課堂作業</span><span>Adobe After Effects</span><span>約 26 秒</span></div></section><figure class="wall-video butter-video"><video controls playsinline preload="metadata" poster="assets/butter-particles/poster.jpg" aria-label="Butterfly AE 粒子特效短片"><source src="assets/butter-particles/butterfly.mp4" type="video/mp4">你的瀏覽器不支援影片播放。</video><div class="wall-seek"><input type="range" min="0" max="100" step="0.1" value="0" aria-label="Butterfly 影片進度"><output>0:00</output></div><p class="wall-video-status" role="status" aria-live="polite"></p><figcaption>Butterfly · AE 粒子特效短片</figcaption></figure><section class="section butter-note"><div><span class="eyebrow">PRACTICE / 製作練習</span><h2>A brief motion study.</h2></div><div><p>大一使用 After Effects 製作的粒子特效練習。以紫色光影搭配蝴蝶與文字，呈現粒子散開、飄移的視覺變化，著重效果製作與動態畫面的呈現。</p><p class="contribution-caption">製作內容 · AE 粒子特效與動態影像</p></div></section><a class="text-link" href="#/works?category=screen">繼續探索數位與媒體作品 ↗︎</a></article>`;}

function bindLionDemo() {
  const [game, mat] = document.querySelectorAll('.lion-demo video');
  if (!game || !mat) return;
  // Skip classroom setup and use the game's timeline for both recordings.
  function align() {
    if (!mat.readyState) return;
    const target = game.currentTime + 20;
    if (Math.abs(mat.currentTime - target) > 0.25) mat.currentTime = target;
  }
  function follow() {
    align();
    mat.muted = true;
    mat.playbackRate = game.playbackRate;
    if (!game.paused && !game.seeking && mat.paused) mat.play().catch(() => {});
  }
  mat.addEventListener('loadedmetadata', align);
  for (const event of ['playing','ratechange','seeked']) game.addEventListener(event, follow);
  for (const event of ['pause','waiting','seeking','ended']) game.addEventListener(event, () => mat.pause());
  game.addEventListener('timeupdate', align);
  align();
}

function projectGantt(title, period, stages, tasks) {
  return `<figure class="project-gantt">
    <figcaption><strong>${title}｜專案甘特圖</strong><span>${period}</span></figcaption>
    <div class="gantt-track" tabindex="0" role="region" aria-label="${title}時程表，可左右捲動">
    <table style="--chart-width:${155+stages.length*86}px" aria-label="${title}工作階段">
    <thead><tr><th scope="col">工作項目</th>${stages.map(([stage,date]) => `<th scope="col">${stage}<small>${date}</small></th>`).join('')}</tr></thead>
    <tbody>${tasks.map(([task, first, last]) => `<tr><th scope="row">${task}</th>${stages.map(([stage,date],i) => {
      const active = i+1 >= first && i+1 <= last;
      return `<td>${active ? `<span class="gantt-bar${i+1===first?' start':''}${i+1===last?' end':''}" role="img" aria-label="${stage} ${date}進行"></span>` : ''}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div>
  </figure>`;
}
function codingDetail() {
  const dir='assets/creative-coding/';
  return `<article class="wrap page-end coding">
    <section class="page-intro">
      <a class="back-link" data-back-works href="#/works?category=screen">返回作品總覽</a>
      <div class="eyebrow">Creative Coding / p5.js　·　2026 大三上</div>
      <h1>Architecture of Nowhere</h1>
      <p>如果一棟建築沒有完工的那一天，誰來決定它最後的樣子？</p>
    </section>
    <div class="cc-intro">
      <div class="cc-cover-pair">
        <img src="assets/creative-coding/poster.png" alt="The Sky Crossing 藍灰色生成式建築海報">
        <img src="assets/creative-coding/cover-peach.png" alt="The Hanging Gardens 蜜桃色生成式建築海報">
      </div>
      <div><h2>從取景到造景</h2>
        <p>以前畫室內設計圖時，我得先決定每一道牆的位置。這次我想留一點空間給意外，於是把拱門、階梯和屋頂拆成能重新組合的單元。</p>
        <p>第一件作品讓建築自己生長，由觀眾決定哪一刻值得留下。第二件作品把決定權再往前移一步，讓觀眾用聲音決定建築往哪裡長。</p>
        <div class="cc-meta">個人創作　／　生成式海報、聲音互動<br>p5.js　·　WebGL　·　p5.sound</div>
      </div>
    </div>
    <section class="section cc-poster">
      <div><div class="eyebrow">01 / Generative poster</div>
        <h2>The Dream Architect</h2>
        <p>我固定標題與文字的位置，先配好十組色票，再讓程式選擇顏色和生長方向。鏡頭跟著新長出的建築移動，海報的構圖也不斷改變。</p>

        <h3>選一個你想留下的瞬間</h3>
        <p>按「重新生成」換一組建築與色彩。當畫面剛好合你心意，按「保存海報」就能留下當下的 PNG。</p>
      </div>
      <div class="cc-paper"><iframe loading="lazy" title="即時生成建築海報" src="${dir}atlas/index.html"></iframe></div>
    </section>
    <section class="section">
      <h3>海報設計演進</h3>
      ${codingEvolution("poster")}
    </section>
    <section class="section">
      <div class="eyebrow">02 / Sound interaction</div><h2>Resonance</h2>
      <div class="cc-columns"><p>我把聲音拆成音高、瞬間衝擊和持續時間。試著先低聲哼一下，再換成短促的高音，觀察同一座建築如何從向外擴張變成向上延伸。</p>
      <p>點擊建築畫面並允許使用麥克風，即可用聲音操作。聲音只在裝置上分析。也可以直接按下方按鈕，體驗五種變化。</p></div>
      <iframe class="cc-sound" allow="microphone" title="Resonance 聲音建築" src="${dir}sound/index.html"></iframe>
      <div class="cc-controls">${['低音 · 水平擴張','中音 · 改變形態','高音 · 向上延伸','拍手 · 空間重組','長音 · 緩慢消退'].map((t,i)=>`<button type="button" data-voice="${['low','mid','high','pulse','decay'][i]}">${t}</button>`).join('')}
      <button type="button" data-reset-sound>重設並關閉麥克風</button></div>
      ${codingEvolution("sound")}
    </section>
    <section class="section">
      <div class="eyebrow">03 / Sketchbook</div><h2>課堂練習</h2>
      <div class="cc-controls" role="group" aria-label="選擇課堂練習">${codingStudies.map(([id,name],i)=>`<button type="button" data-study="${i}" aria-pressed="${!i}">${name}</button>`).join('')}</div>
      <div class="cc-intro cc-study"><div class="cc-stage"></div><div aria-live="polite"><h3 data-name></h3><p data-notes></p><h4 data-skill></h4><p data-process></p><pre><code data-example></code></pre><div class="cc-controls"><button data-replay>重新開始</button><button data-freeze hidden>暫停</button></div></div></div>
    </section>
    <section class="section cc-columns"><div><div class="eyebrow">Reflection</div><h2>固定與隨機之間</h2></div>
      <div><p>第一版建築只往上疊，雖然每次結果不同，遠看卻像同一座塔。加入橫向生長後，橋、階梯和平台之間才開始出現我沒預想過的空間。</p>
      <p>我負責兩件作品的概念、視覺、生成規則與互動設計，使用 AI 協助撰寫程式。每次試跑，我都會回頭檢查畫面是否容易辨認、聲音和動作是否對得起來，再調整規則。</p>
      <a class="text-link" href="#/works/lion-dance">下一件作品　Lion Dance ↗</a></div>
    </section>
  </article>`;
}

function bindCoding(){
  const page=document.querySelector('.coding');
  if(!page)return;
  const sound=page.querySelector('.cc-sound');
  const send=(frame,cmd)=>frame.contentWindow.postMessage(cmd,'*');
  page.querySelectorAll('[data-voice]').forEach(b=>b.onclick=()=>send(sound,b.dataset.voice));
  page.querySelector('[data-reset-sound]').onclick=()=>{sound.src=sound.src};
  const buttons=page.querySelectorAll('[data-study]');
  const freeze=page.querySelector('[data-freeze]');
  const stage=page.querySelector('.cc-stage');
  function select(i){
    const [id,name,notes,skill,process,example]=codingStudies[i];
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    page.querySelector('[data-name]').textContent=name;
    page.querySelector('[data-notes]').textContent=notes;
    page.querySelector('[data-skill]').textContent=skill;
    page.querySelector('[data-process]').textContent=process;
    page.querySelector('[data-example]').textContent=example;
    const frame=document.createElement('iframe');
    frame.title=name;
    frame.src='assets/creative-coding/'+id+'/index.html';
    if(id==='mic') frame.allow='microphone';
    stage.dataset.id=id;
    stage.replaceChildren(frame);
    freeze.hidden=id!=='clock';
    freeze.textContent='暫停';
    freeze.onclick=()=>{const pause=freeze.textContent==='暫停';send(frame,pause?'pause':'resume');freeze.textContent=pause?'繼續':'暫停'};
    const replay=page.querySelector('[data-replay]');
    replay.textContent=id==='mic'?'重設並關閉麥克風':'重新開始';
    replay.onclick=()=>select(i);
  }
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  select(0);
}

function lionDetail() {
  const base = 'assets/lion-dance/';
  const blessings = [
    ['0–10','一帆風順'], ['11–20','二龍騰飛'], ['21–30','三陽開泰'], ['31–40','四季平安'], ['41–50','五福臨門'],
    ['51–60','六六大順'], ['61–70','七星高照'], ['71–80','八方來財'], ['81–89','九九同心'], ['90–100','十全十美']
  ];
  return `<article class="wrap page-end flip-project lion-project">
    <section class="page-intro">
      <a class="back-link" href="#/works?category=experience" data-back-works>返回作品總覽</a>
      <div class="eyebrow">大三上學期 / 四人團隊專題</div>
      <h1>Lion Dance</h1>
      <p>獅頭先踏出一步，獅尾跟上。兩人站在平地上，靠彼此的節奏跳過十座梅花樁。</p>
    </section>
    <div class="lion-feature">
      <img src="${base}game-41.jpg" alt="舞獅站上第三座梅花樁，畫面提示獅頭向右踏步">
      <div><h2>兩個人，舞一頭獅</h2>
        <p>我提出以農曆新年為主題，和同學從單人年獸節奏遊戲，發展出雙人舞獅。選擇舞獅，是因為一個人踩對拍子還不夠，另一個人也得看懂他的動作。</p>
        <p>我負責後期互動發想、Trello 任務標籤與簡報製作，和組員一起規劃地墊功能、遊戲流程與計分，並參與場景、3D 動畫和模擬測試。</p>
        <a class="text-link" href="https://yazimo0319.github.io/lion-dance-sync/" target="_blank" rel="noopener">用鍵盤或觸控試玩雙人版 ↗</a>
      </div>
    </div>
    <section class="section">
      <div class="section-heading"><h2>Smart mat.<small>從腳下的地墊到螢幕上的舞獅</small></h2></div>
      <figure class="lion-demo">
        <video controls playsinline preload="metadata" poster="${base}game-4.jpg" src="${base}game.mp4" aria-label="舞獅遊戲與地墊實測，控制兩個畫面"></video>
        <video muted playsinline disablepictureinpicture preload="metadata" poster="${base}mat.jpg" src="${base}mat.mp4" aria-label="雙人實踩智慧地墊，無聲"></video>
        <figcaption>遊戲錄影與教室實測同步播放，聲音來自遊戲。前方玩家控制獅頭，後方玩家控制獅尾。</figcaption>
      </figure>
      <div class="lion-feature lion-mapping">
        <table><caption>面向螢幕的站位</caption><thead><tr><th>位置</th><th>左腳</th><th>右腳</th></tr></thead>
        <tbody><tr><th>獅頭</th><td>① 左踏</td><td>② 右踏</td></tr><tr><th>回位</th><td>③ 原地</td><td>④ 原地</td></tr><tr><th>獅尾</th><td>⑤ 左踏</td><td>⑥ 右踏</td></tr><tr><th>回位</th><td>⑦ 原地</td><td>⑧ 原地</td></tr></tbody></table>
        <div><h3>八格地墊，四格觸發動作</h3>
          <p>兩位玩家各有一排可以退回的休息區，站回原位時不會多算一步。輪到雙腳跳時，獅頭先踩 ① 和 ②，獅尾再踩 ⑤ 和 ⑥。左右腳落地可相差 0.35 秒。</p>
          <p>課堂版透過 Firebase 即時接收地墊訊號，JavaScript 比對方向、先後和時間，再由 Three.js 呈現獅頭起跳、獅尾跟上的動作。</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-heading"><h2>Learning the steps.<small>如何讓第一次玩的人知道下一步？</small></h2></div>
      <div class="lion-pair">
        <div><h3>先在地面練習</h3><p>我們以怕高的本地學生和想體驗年節文化的交換生為設計對象。早期流程裡，玩家一開始就不知道該踩哪裡。我們把左右試踩放在登樁之前，讓兩人先看懂腳下的動作如何影響畫面。</p></div>
        <div><h3>把提示分給兩個人</h3><p>畫面上方用英文和箭頭提示輪到誰、往哪裡踩，左下角的地墊圖亮起對應位置。練習時鑼鼓持續循環，進場後才接上《金獅拜年》的主旋律。</p></div>
      </div>
    </section>
    <section class="section">
      <div class="section-heading"><h2>Final score.<small>十種默契分數，十句新年祝福</small></h2></div>
      <div class="lion-feature"><img loading="lazy" src="${base}game-66.9.jpg" alt="遊戲結算，默契 88% 對應九九同心">
        <div><h3>這一局，獅子會送出哪句祝福？</h3>
        <p>我和組員一起設計計分方式，把兩人的默契分成十級。每句吉祥話的第一個字就是等級，讓玩家從獅口吐出的春聯看出這次合作的成果。</p>
        <p>影片中兩人採青後拿到 88%，獲得第九級「九九同心」。再多兩個百分點，就能拿到「十全十美」。結算時，兩人還能和這句祝福一起合照。</p></div>
      </div>
      <ol class="lion-scrolls">${blessings.map(([range, wish], index) => `<li><img loading="lazy" src="${base}scroll-${String(index+1).padStart(2,'0')}.png" alt=""><strong>${wish}</strong><span>${range}%</span></li>`).join('')}</ol>
    </section>
    <section class="section">
      <div class="section-heading"><h2>Project planning.<small>專案規劃與我的分工</small></h2></div>
      <div class="lion-feature">
        <figure><a href="${base}trello.png" target="_blank" rel="noopener"><img loading="lazy" src="${base}trello.png" alt="四人團隊的 Trello 看板，紫色標籤是我的任務"></a><figcaption>四人共用的 Trello 看板 · 點圖放大</figcaption></figure>
        <div><h3>先釐清誰要一起做，再安排測試</h3>
          <p>我負責在 Trello 上替任務加上成員標籤。紫色是我，多個顏色代表共同負責。例如計分由我和一位組員一起設計，等地墊動作和畫面能接起來，再由四人一起用模擬器測試、修正問題。</p>
          <p>我們把需求集中在 Product Backlog，選出接下來要做的項目放進 To Do，開始後移到 Doing，完成後移至 Done。這樣討論進度時，能從卡片找到還需要一起確認的同學。</p>
        </div>
      </div>
      ${projectGantt('Lion Dance', '2026 年｜每週進度', [
        ['概念規劃','11/23'], ['提案完善','11/30'], ['網頁開發','12/07'], ['地墊串接','12/14'], ['成果提報','12/21']
      ], [
        ['需求與人物誌',1,1], ['地墊功能與服務流程',1,2], ['介面草圖與可行性評估',2,2],
        ['網頁場景與動畫',3,3], ['計分與春聯分級',3,4], ['地墊連線與實測修正',4,4], ['成果簡報與排練',4,5]
      ])}
      <ol class="lion-plan">
        <li><h3>01　定義體驗對象</h3><p>我提出農曆新年主題，和組員一起定題。我與一位同學整理使用情境與人物誌，從怕高的本地學生、想認識年節文化的交換生出發，選擇讓兩人站在平地上合作登樁。</p></li>
        <li><h3>02　規劃玩家與引導員的流程</h3><p>我主導後期互動發想，和同學畫出服務流程、整理地墊各格的功能。玩家要分配獅頭和獅尾、練習再登樁。引導員則要先檢查地墊、示範站位、確認兩人間距，合照後重設遊戲。</p></li>
        <li><h3>03　整合畫面、動作與計分</h3><p>我和兩位組員一起製作背景場景及 3D 動畫，也和另一位組員討論計分與春聯分級。四人一起走過完整遊戲流程，對照腳下的輸入、獅子的動作和結算結果。</p></li>
        <li><h3>04　測試修正與成果發表</h3><p>我參與模擬器測試和問題修正，與同學撰寫專案介紹、製作簡報並排練報告。發表時將玩家實踩影片與遊戲畫面並排，讓觀眾能同時看到兩人的腳步和獅子的反應。</p></li>
      </ol>
      <div>
        <div><h3>測試紀錄｜獅尾為什麼沒有反應？</h3><p>地墊從四格擴充到八格後，模擬器送出的第 5、6 格訊號遭到拒絕。團隊查到資料庫仍只接受前四格，於是更新編號範圍。接上實機後，我們再核對地墊傳送的群組，逐格確認訊號，並在遊戲端過濾重複觸發。</p>
        <p class="lion-credit">團隊使用 Codex 協助遊戲程式開發與測試。</p></div>
      </div>
    </section>
    <a class="text-link" href="#/works/turning-tables">下一件互動裝置作品《翻身》 ↗</a>
  </article>`;
}
function flipDetail(p){
 const base='assets/turning-tables/';
 const photo=(name,caption)=>`<figure><img src="${base+name}.webp" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;
 const video=(name,title,loop=false)=>`<figure class="wall-video flip-video"><video controls playsinline preload="metadata" ${loop?'loop muted':''} poster="${base+name}-poster.${loop?'webp':'jpg'}" aria-label="${title}"><source src="${base+name}.mp4" type="video/mp4">你的瀏覽器不支援影片播放。</video><div class="wall-seek"><input type="range" min="0" max="100" step="0.1" value="0" aria-label="${title}影片進度"><output>0:00</output></div><p class="wall-video-status" role="status" aria-live="polite"></p><figcaption>${title}</figcaption></figure>`;
 return `<article class="wrap page-end flip-project"><section class="page-intro"><a class="back-link" href="#/works?category=experience" data-back-works>返回作品總覽</a><div class="eyebrow">EXPERIENCE / PHYSICAL INTERACTION</div><h1>翻身<small>Turning the Tables</small></h1><p>把身體的行動，化成鹹魚不甘於現狀的翻身。</p><div class="project-tags"><span>大二專題 · 四人團隊</span><span>科技運動 / 實體互動遊戲</span><span>校內與校外展出</span></div></section>
<div class="flip-hero">${photo('poster-updated','《翻身》團隊作品海報')}<div><span class="eyebrow">MY ROLE / 我的參與</span><h2>躺下之後，怎麼找到按鈕？</h2><p>我負責硬體裝置製作、現場按鈕與裝飾、遊戲 UI 設計及部分過場動畫；遊戲背景由我與另一位同學共同完成。</p><p>玩家躺在墊上，視線朝向螢幕，雙手則在身側拍按。我把實體按鈕的紅、藍兩色帶進遊戲介面，讓玩家看著畫面就能對照手邊的操作。</p><a class="text-link" href="#/works/turning-tables?section=flip-exhibition">觀看現場互動紀錄</a></div></div>
<section class="section contribution-focus"><div class="eyebrow">MY CONTRIBUTION / 工作內容與能力</div><h2>展場裝置與遊戲介面</h2><div class="contribution-grid contribution-grid-four"><div><h3>硬體裝置與按鈕</h3><p>製作現場可操作的裝置與按鈕，讓玩家的身體動作有實際接觸的介面。製作過程涉及材料選擇、結構組裝與展場使用條件。</p><p class="ability-line">實體原型製作 · 材料與結構思考</p></div><div><h3>場景裝飾</h3><p>製作現場裝飾，將鹹魚、釣魚與遊戲場景的意象帶進展場，並面對裝飾與玩家動線、視線之間的實際關係。</p><p class="ability-line">空間佈置 · 實體製作</p></div><div><h3>遊戲 UI 設計</h3><p>負責遊戲介面設計，將畫面上的按鈕提示與現場的紅、藍按鈕連結，讓數位介面與實體操作使用一致的視覺線索。</p><p class="ability-line">介面編排 · 操作提示設計</p></div><div><h3>共同背景美術與過場動畫</h3><p>與同學共同完成遊戲背景，並製作部分過場動畫，讓場景、介面與切換畫面形成連續的視覺體驗。</p><p class="ability-line">協作繪製 · 動態銜接</p></div></div><p class="contribution-caption">我與另一位組員共同繪製遊戲背景。程式整合與角色動畫由其他組員負責，教學影片與海報為團隊作品。</p></section>
<section class="section flip-concept"><div><span class="eyebrow">CONCEPT / 從鹹魚到翻身</span><h2>結局之外，<br>還有自己的選擇。</h2></div><div><p>作品以「生命終究結束，只是在那之前，你選擇怎麼活」為起點。玩家扮演一隻鹹魚，在發燙的環境中反覆掙扎；每一次翻動，不只是分數的累積，也象徵重新產生改變現狀的渴望。</p><p>團隊以皮拉提斯「百式」作為遊戲動作的設計參考，透過手部拍按實體按鈕，把持續行動轉為遊戲內的翻身、計分與依分數呈現的不同結局。</p></div></section>
<section class="section"><div class="section-heading"><h2>Action becomes response.<small>身體、裝置與畫面的連結</small></h2></div><div class="flip-steps"><div><h3>玩家行動</h3><p>依現場教學進入遊戲姿勢，操作身旁的實體按鈕。</p></div><div><h3>系統回應</h3><p>按鈕輸入連動魚的翻動與分數，畫面呈現遊戲狀態。</p></div><div><h3>分數與結局</h3><p>遊戲依玩家獲得的分數，導向不同的魚與結局。</p></div></div><details class="flip-stages"><summary>查看分數對應的不同結局</summary><ul>${['標本魚','鍋巴魚','剛退冰的魚','混水摸魚','火熱熱的魚','逆流而上的鮭魚','突破漁網的魚','穿戴皇冠的魚'].map(x=>`<li>${x}</li>`).join('')}</ul><p>遊戲分數決定最後呈現的結局。</p></details></section>
<section class="section flip-full-game"><div class="section-heading"><h2>Play through the game.<small>遊戲完整影片</small></h2></div><figure class="wall-video flip-video"><video controls playsinline preload="metadata" poster="assets/turning-tables/player-id-cover.png" aria-label="翻身遊戲完整影片"><source src="assets/turning-tables/full-game.mp4" type="video/mp4">你的瀏覽器不支援影片播放。</video><div class="wall-seek"><input type="range" min="0" max="100" step="0.1" value="0" aria-label="翻身完整遊戲影片進度"><output>0:00</output></div><p class="wall-video-status" role="status" aria-live="polite"></p><figcaption>《翻身》最終版 · 完整遊戲螢幕錄影</figcaption></figure></section><section class="section" id="flip-hardware"><div class="section-heading"><h2>Made to be pressed.<small>把想法做成能使用的裝置</small></h2></div><p class="flip-copy">團隊原先考慮四顆按鈕，討論後改為兩顆，降低操作混淆。因現成按鈕的尺寸與成本不符合期待，決定運用製作魚竿剩下的材料自製；這也是我負責的硬體工作之一。</p><div class="flip-process">${photo('rod','製作過程 · 魚竿與材料嘗試')}${photo('button','製作過程 · 自製按鈕')}${photo('wiring','製作過程 · 電路與按鈕配置')}</div></section>
<section class="section" id="flip-management">
  <div class="section-heading"><h2>Project management.<small>專案管理｜從按鈕原型到兩次展出</small></h2></div>
  <p class="flip-copy">我負責的硬體和遊戲介面共用一套操作規則。按鈕數量一改，裝置配置、畫面提示和教學就得一起調整。我們先決定玩家怎麼按，再分頭製作，最後把裝置帶到展場，觀察連續使用時有哪些問題。</p>
  ${projectGantt('翻身', '2025.10 – 2026.05｜工作階段', [
    ['一評','10/13'], ['二評','11/10'], ['三評','12/08'], ['彩排①','12/14'], ['彩排②','12/21'],
    ['彩排③','12/28'], ['校內展','12/29'], ['迪卡儂','3/28–29'], ['兒童新樂園','4/11'], ['佈展','5/27'], ['放視大賞','5/28–30']
  ], [
    ['操作規格與選材',1,2], ['裝置與按鈕製作',2,4], ['介面與過場動畫',2,4],
    ['軟硬體整合與測試',3,6], ['線路排查與修正',4,6], ['按鈕改版與追蹤',7,8],
    ['觀眾回饋整理',7,8], ['校內與親子展出',7,9], ['放視大賞佈展',10,10], ['放視大賞展出',11,11]
  ])}
  <div class="flip-iterations">
    <div><h3>01　決定製作範圍</h3><p>四顆按鈕讓躺著的玩家難以辨認位置，團隊決定只留紅、藍兩顆。現成按鈕的尺寸與成本不合需求，我用魚竿餘料製作按鈕，並讓螢幕上的顏色對應玩家手邊的位置。</p></div>
    <div><h3>02　整合硬體與介面</h3><p>把按鈕接上遊戲後，要一起檢查三件事：手能否碰到按鈕、顏色是否對應指令、每次拍擊有沒有反應。彩排時訊號偶爾中斷，會讓玩家無法繼續。我們優先更換有問題的線路，用螺旋套管整理裸露的線材，再反覆試按。</p></div>
    <div><h3>03　用下一場展覽檢驗改版</h3><p>校內展讓我們看見另一個問題。即使每次按下都有訊號，連續拍擊仍會讓按鈕鬆動。我們把固定方式與材質列為下一場的改善重點，改用塑膠按鈕後，在迪卡儂展繼續觀察。</p></div>
  </div>
  <div class="flip-review"><h3>展後追蹤｜哪些問題還沒解決？</h3>
    <p><strong>耐用度</strong>　迪卡儂展第二天，塑膠按鈕仍有輕微損壞。下一版我想用相同的拍擊次數比較壓克力和硬塑膠，分別記錄按鈕表面損傷與底座鬆動的情形。</p>
    <p><strong>教學清晰度</strong>　現場仍需要口頭說明。下一輪我想讓第一次玩的觀眾先看教學影片，記下他們在哪個動作需要協助，再針對那一段修改畫面提示。</p>
  </div>
</section>
<section class="section"><div class="section-heading"><h2>A world drawn together.<small>我與同學共同製作的背景美術</small></h2></div><p class="flip-copy">廚房、馬路與天空，以手繪肌理和豐富色彩構成遊戲場景。以下呈現共同製作的背景，保留完整的橫式遊戲可視範圍。</p><div class="flip-backgrounds">${photo('kitchen','廚房 · 共同背景美術')}${photo('street','馬路 · 共同背景美術')}${photo('sky','天空 · 共同背景美術')}</div></section>
<section class="section"><div class="section-heading"><h2>Between two moments.<small>UI 與我製作的起始過場</small></h2></div><p class="flip-copy">介面中的紅、藍按鈕提示對應現場操作。兩組過場將起始畫面帶入下一段體驗，以下可播放、暫停或拖曳查看。</p><div class="flip-animation-grid"><div>${video('blue','藍色起始過場',true)}</div><div>${video('red','紅色起始過場',true)}</div></div></section>
<section class="section" id="flip-exhibition"><div class="section-heading"><h2>Tested with people.<small>從校內走向不同的觀眾</small></h2></div><div class="flip-timeline"><div><span>2025.12.29</span><h3>校內展</h3><p>檢視按鈕結構、枕頭位置、螢幕視線與教學清晰度，將觀眾意見帶回下一輪討論。</p></div><div><span>2026.03.28–03.29</span><h3>迪卡儂展</h3><p>作品接觸親子與不同年齡觀眾；報告記錄了重複挑戰分數、想再玩一次，以及感受到運動量的回饋。</p></div><div><span>2026.04.11</span><h3>兒童新樂園</h3><p>延續班級 ExEercise 2.1 展覽，在兒童與親子活動情境中呈現作品。</p></div><div><span>2026.05.28–05.30</span><h3>高雄放視大賞</h3><p>隨 ExEercise 2.2「七感解碼」於高雄展覽館展出，將作品帶到更大的展覽現場。</p></div></div><div class="flip-exhibition-grid">${photo('campus','校內展 · 觀眾實際操作')}${photo('decathlon','迪卡儂展 · 親子參與')}</div><div class="flip-recordings"><div>${video('exhibition','迪卡儂現場操作片段')}<p>身體動作、按鈕與螢幕回應同時出現在現場紀錄中。</p></div><div>${video('instruction','團隊製作的遊戲動作教學影片')}<p>教學是體驗的一部分。展後回饋也提醒我們：影片中的動作說明仍需要更清晰，才能降低現場解說的負擔。</p></div></div></section>
<section class="section flip-stickers"><div class="section-heading"><h2>From play to everyday.<small>共同美術創作 · LINE 貼圖</small></h2></div><p class="flip-copy">我們將《翻身》的視覺延伸為 LINE 貼圖「廢魚會動」，已於 LINE 貼圖商店上架。貼圖由團隊共同進行美術創作，讓遊戲中的魚與幽默感走進日常對話。</p><figure><img src="assets/turning-tables/line-stickers-updated.jpg" alt="廢魚會動：團隊共同創作的 LINE 貼圖" loading="lazy"><figcaption>廢魚會動 · 團隊共同美術創作</figcaption></figure></section><section class="section flip-reflection"><span class="eyebrow">REFLECTION / 我的學習</span><h2>親子一起玩時，<br>誰在看畫面？</h2><p>校內展讓我注意到按鈕在連續拍擊後的穩定性。到了迪卡儂，家長之間的分享又吸引更多人靠近，圍觀的人也成了體驗的一部分。</p><p>孩子享受遊戲過程，大人則熱衷挑戰排行榜。這讓我在規劃下一版時，除了躺下的玩家，也想把站在旁邊看教學、等著接手的人納入考量。</p></section><a class="text-link" href="#/works?category=experience">繼續探索互動與展演作品</a></article>`;
}

function planetDetail(p){
 const shot=(name,label)=>`<figure class="planet-shot"><img src="assets/spaceship/${name}.jpg" alt="${label}" loading="lazy"><figcaption>${label}</figcaption></figure>`;
 return `<article class="wrap page-end planet-project">
 <section class="page-intro"><a class="back-link" href="#/works?category=screen" data-back-works>返回作品總覽</a><div class="eyebrow">SCREEN / INTERACTIVE WEBSITE</div><h1>SPACESHIP<small>把學習，變成一次升空。</small></h1><p>以捲動展開太空旅程，從地球出發，認識行星與人類的探索足跡。</p><div class="project-tags"><span>三人團隊作品</span><span>互動網頁 / 天文科普</span><span>HTML · CSS · JavaScript</span></div><a class="pill planet-visit" href="https://yang-shu-yi.github.io/mid_website/" target="_blank" rel="noopener noreferrer">體驗完整網站</a></section>
 ${shot('cover','從地球出發的網站開場')}
 <section class="section planet-overview"><div><div class="eyebrow">CONCEPT / 設計起點</div><h2>A journey into knowledge.<small>讓好奇心帶路。</small></h2></div><div><p>我們將學校比喻為地球上的發射基地，每一次學習都是飛向未知星球的探索。從「滾動滑鼠播放動畫」出發，把捲動與火箭升空連結，讓使用者透過操作進入天文知識。</p><p>網站面向對太空感到好奇、喜歡視覺體驗的年輕使用者。設計希望回應純文字資訊容易令人失去興趣的問題，以圖像、動態與分層閱讀，建立探索的節奏。</p></div></section>
 <section class="section"><div class="section-heading"><h2>Scroll. Discover. Explore.<small>從操作到理解</small></h2></div><div class="planet-flow"><div><h3>捲動升空</h3><p>滑動頁面推進開場影格，將瀏覽動作轉化為離開地球、進入太空的視覺旅程。</p></div><div><h3>認識行星</h3><p>以行星圖像搭配名稱、簡介及重點資訊，讓使用者先辨識，再逐步閱讀。</p></div><div><h3>追尋探索足跡</h3><p>由探測器入口進入任務時間軸，閱讀人類如何接近星球，再返回行星總覽。</p></div></div></section>
 <section class="section planet-screen-row">${shot('planets','行星圖像與資訊分層呈現')}<div><div class="eyebrow">PLANETARY ARCHIVE</div><h2>See it. Understand it.<small>把資訊交給視覺引導。</small></h2><p>用具象的行星圖示輔助辨識，搭配圖文交錯的版面，將名稱、簡介與數值分出層級。黑白主色與透明介面保留太空感，讓行星本身成為視覺重點。</p></div></section>
 <section class="section planet-interaction" id="planet-interaction"><div class="section-heading"><h2>Small gestures. Clear responses.<small>互動細節：讓探索有回應</small></h2></div><p class="planet-detail-intro">滑鼠移到星球上方，原本的灰階影像會恢復彩色，同時放大並浮現光暈。透過色彩與尺度的改變，讓目前探索的星球更突出。</p><div class="planet-hover-pair">${shot('earth-before','滑入前 · 灰階呈現星球')}${shot('earth-hover','滑入後 · 彩色、放大與光暈回饋')}</div><div class="planet-flow planet-detail-features"><div><h3>滑入星球，喚醒色彩</h3><p>不必離開頁面，就能透過滑鼠位置得到即時的視覺回應。移開後恢復灰階，形成清楚的探索節奏。</p></div><div><h3>探測器圖示，延伸閱讀</h3><p>點選星球旁的探測器圖示，即可進入該行星的任務時間軸，從星球特徵延伸到人類的探索歷程。</p></div><div><h3>返回入口，保留方向感</h3><p>任務頁提供 RETURN TO MAP，回到行星總覽繼續閱讀；BACK TO HOME 則可回到網站開場。</p></div></div></section>
 <section class="section planet-screen-row planet-screen-reverse">${shot('missions','探測任務以時間軸串連')}<div><div class="eyebrow">EXPLORATION LOGS</div><h2>Beyond the surface.<small>不只介紹星球，也介紹探索。</small></h2><p>第二版新增各行星的探測歷程，將靜態的星球資訊延伸為時間敘事。使用者可從行星頁進入任務紀錄，再回到總覽繼續探索。</p></div></section>
 <section class="section"><div class="section-heading"><h2>From spectacle to clarity.<small>從視覺體驗，走向清楚的資訊</small></h2></div><div class="planet-flow"><div><h3>整理閱讀層級</h3><p>針對第一版介紹不夠清楚的問題，重新整理文字與排版，補入科普內容，讓畫面除了吸引注意，也能支持閱讀。</p></div><div><h3>控制動態節奏</h3><p>以 GSAP、ScrollTrigger 與 Canvas 串接捲動和影格播放，搭配圖片預載與 Lenis，處理動畫進度及滑動流暢度。</p></div><div><h3>維持操作線索</h3><p>統一字型、色彩與返回入口，加入按鈕懸停回饋，並在響應式排版中調整資訊呈現。</p></div></div></section>
 <section class="section planet-collaboration"><div class="eyebrow">COLLABORATION / 團隊製作</div><h2>Design through collaboration.<small>共同完成的網站探索。</small></h2><p>由我與兩位同學共同完成，結合互動發想、網頁製作與內容整理，將太空主題轉化為可操作的科普體驗。</p><p>製作過程參考捲動動畫教學，並使用 GPT、Gemini 等 AI 工具協助開發。</p></section>
 <section class="section planet-end"><h2>Ready for takeoff?</h2><a class="pill" href="https://yang-shu-yi.github.io/mid_website/" target="_blank" rel="noopener noreferrer">前往 SPACESHIP</a><a class="text-link" href="#/works?category=screen" data-back-works>返回作品總覽</a></section>
 </article>`;
}
