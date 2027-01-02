/* 小旅・Mike 導覽員（2027-01-02 敏敏定：Mike＝小旅導覽員，不是麥哥；麥哥＝小旅站長）（2026-12-28 起用公仔圖 maige/mike.png；原本的 SVG 備份在 maige/mike-svg-backup.txt）（固定在畫面右下角、音樂按鈕上方；點一下打開問答和留言）。
   不要了：刪掉這個檔案，以及 index.html 裡 <script src="maige.js"> 那一行就好。 */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st=document.createElement('style');
  st.textContent=
    '.mg{position:fixed;right:14px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:17;width:80px;height:112px;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:none;user-select:none;-webkit-user-select:none}'+'.mg.glide{transition:transform .5s cubic-bezier(.3,.7,.3,1)}'+'.mg.drag{cursor:grabbing}.mg.drag .mg-bot{animation:none;transform:scale(1.08) rotate(-3deg)}'+'.mg.walk .mg-bot{animation:mgwalk .42s ease-in-out infinite}'+'@keyframes mgwalk{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-4px) rotate(4deg)}}'+
    '.mg .mg-bot{display:block;width:100%;height:100%;animation:mgfloat 3.6s ease-in-out infinite}'+
    '.mg .mg-img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;-webkit-user-drag:none;filter:drop-shadow(0 0 6px rgba(255,246,222,.45)) drop-shadow(0 7px 9px rgba(16,24,40,.32))}'+
    '.mg .mg-visor{animation:mgscan 2.8s ease-in-out infinite}'+
    '.mg .mg-tip{transform-origin:340px 55px;animation:mgtip 2.4s ease-in-out infinite}'+
    '.mg .mg-wl{transform-origin:200px 240px}.mg .mg-wr{transform-origin:480px 240px}'+
    '.mg.hop .mg-bot{animation:mghop .6s ease}'+
    '.mg.hop .mg-wl{animation:mgflapl .6s ease}.mg.hop .mg-wr{animation:mgflapr .6s ease}'+
    '.mg.hi .mg-wl{animation:mgflapl .5s ease 2}.mg.hi .mg-wr{animation:mgflapr .5s ease 2}'+
    '.mg-bub{position:absolute;right:66px;bottom:96px;width:max-content;max-width:min(300px,calc(100vw - 40px));white-space:nowrap;text-align:left;line-height:1.5;background:#fffdf7;color:#2b3440;font-size:.86rem;padding:8px 13px;border-radius:14px;border:1px solid rgba(184,153,106,.55);box-shadow:0 8px 20px -10px rgba(0,0,0,.45);opacity:0;transform:translateY(6px) scale(.92);transform-origin:90% 100%;transition:opacity .25s,transform .25s;pointer-events:none}'+
    '.mg-bub:after{content:"";position:absolute;right:16px;bottom:-7px;border:7px solid transparent;border-top-color:#fffdf7;border-bottom:0}'+
    ''+
    '.mg.say .mg-bub{opacity:1;transform:none}'+'.mg-mq{position:absolute;right:-4px;bottom:calc(100% + 4px);width:150px;height:26px;overflow:hidden;border-radius:99px;background:#fffdf7;border:1px solid rgba(217,164,65,.75);box-shadow:0 6px 14px -8px rgba(0,0,0,.45);color:#1f3354;font-size:.8rem;line-height:24px;letter-spacing:.02em;white-space:nowrap;text-align:left;pointer-events:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 12px),transparent);mask-image:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 12px),transparent);transition:opacity .25s}'+'.mg-mq-in{display:inline-block;padding-left:100%;animation:mgmq var(--mq,12s) linear 2 forwards}'+'.mg-mq b{color:#9a7330;font-weight:700}'+'.mg.drag .mg-mq,.mg.mq-off .mg-mq,.mg.mq-done .mg-mq{opacity:0}'+'.mg.mq-done .mg-mq{transition:opacity .6s;visibility:hidden;transition:opacity .6s,visibility 0s .6s}'+'@keyframes mgmq{from{transform:translateX(0)}to{transform:translateX(-100%)}}'+
    '.mg .mg-tk{display:block;width:100%;height:100%;transition:transform .45s cubic-bezier(.3,.7,.3,1),opacity .45s}'+'.mg.tuck .mg-tk{transform:translateY(62%);opacity:.6}'+
    '.mg:focus-visible{outline:2px solid #d9a441;outline-offset:4px;border-radius:12px}'+
    '@keyframes mgfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}'+
    '@keyframes mghop{0%{transform:translateY(0)}35%{transform:translateY(-14px)}70%{transform:translateY(0) scale(1.03,.97)}100%{transform:none}}'+
    '@keyframes mgflapl{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}}'+
    '@keyframes mgflapr{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}'+
    '@keyframes mgscan{0%,100%{opacity:1}50%{opacity:.45}}'+
    '@keyframes mgtip{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}'+
    '.mg.anch{position:absolute;right:auto;bottom:auto}'+'@media (max-width:599px){.mg-mq{width:124px;right:3px;font-size:.76rem;height:24px;line-height:22px}}'+'@media (max-width:599px){.mg{right:68px;bottom:calc(6px + env(safe-area-inset-bottom));width:52px;height:73px}.mg-bub{right:-50px;bottom:76px;font-size:.84rem;max-width:calc(100vw - 32px)}.mg-bub:after{right:75px}}'+
    '@media (prefers-reduced-motion: reduce){.mg-mq-in{animation:none;padding-left:0}.mg-mq{text-align:center}.mg .mg-bot,.mg .mg-visor,.mg .mg-tip{animation:none}.mg,.mg .mg-tk{transition:none}}'+
    '@media print{.mg{display:none}}';
  document.head.appendChild(st);

  var b=document.createElement('button');
  b.type='button';b.className='mg';b.setAttribute('aria-label','Mike，小旅導覽員，點一下問問題或留言');b.title='Mike・小旅導覽員';
  b.innerHTML='<span class="mg-tk"><span class="mg-bot"><img class="mg-img" src="maige/mike.png?v=1" alt="" draggable="false"></span></span><span class="mg-bub" role="status" aria-live="polite"></span><span class="mg-mq" aria-hidden="true"><span class="mg-mq-in"></span></span>';
  document.body.appendChild(b);
  var bub=b.querySelector('.mg-bub');

  /* 跑馬燈：照讀者自己的時間說早安／午安／晚安 */
  var mq=b.querySelector('.mg-mq-in');
  function greet(){
    var h=new Date().getHours(),g=h>=5&&h<11?'早安':h>=11&&h<13?'午安':h>=13&&h<18?'下午好':'晚安';
    if(still){mq.innerHTML='<b>'+g+'！</b>歡迎來到小旅';return}
    /* 耶誕快樂只到 12/27，12/28 起自動不顯示 */
    var d=new Date(),xmas=d.getMonth()===11&&d.getDate()<=27;
    var t='<b>'+g+'！</b>歡迎來到小旅'+(xmas?'，耶誕快樂！':'！');
    if(mq.dataset.t===t)return;mq.dataset.t=t;mq.innerHTML=t;
    mq.style.setProperty('--mq',Math.max(9,mq.textContent.length*0.32)+'s');
  }
  /* 跑兩次就收起來（每次進站） */
  var mqDone=false;
  function mqEnd(){if(mqDone)return;mqDone=true;b.classList.add('mq-done');clearInterval(gi)}
  mq.addEventListener('animationend',mqEnd);
  if(still)setTimeout(mqEnd,8000);
  greet();var gi=setInterval(function(){if(!mqDone)greet()},60000);

  /* ---- Mike 問答小視窗＋留言給 Mike ---- */
  var QA=[
    {q:'最推薦哪一趟？',a:'出國的話，曼谷那趟最滿：逛展覽、吃遍泰式美食、走唐人街。想在台灣慢慢走，日月潭環湖也很推薦！',go:'看曼谷旅記',story:'曼谷，我們來了！'},
    {q:'敏敏和傑克是誰？',a:'敏敏（min min）是小旅的主人，一位 AI 創作者，喜歡用 AI 把小日子變成插畫、歌和故事。傑克（Jacky）是敏敏的先生，也是 AI 創作者，小旅的男主角與最佳旅伴，大部分的旅程都是兩個人一起笑、一起迷路。',go:'看關於小旅',href:'#about'},
    {q:'怎麼看旅記？',a:'在「我們走過的地方」點地圖上的小旗子，就會打開那一趟的旅記。也可以往下到「旅記」，挑海邊、山裡、小城、一日三餐或出國。',go:'去看地圖',href:'#tripmap'},
    {q:'下一站要去哪？',a:'想去清單現在是「捷運去爬山」，搭台北捷運就到的 8 條步道：輕鬆的有象山、虎山、仙跡岩，中等的有金面山、軍艦岩、大崙頭山，有挑戰的是觀音山硬漢嶺和七星山。',go:'看想去清單',href:'#notes'},
    {q:'怎麼知道小旅有新文章？',a:'加小旅的 LINE 好友，有新旅記會第一時間跟你說喔！',go:'加 LINE 好友',href:'https://line.me/R/ti/p/%40103nlwxt',ext:1}
  ];
  var GAS=(typeof GAS_URL!=='undefined')?GAS_URL:'';
  var css=document.createElement('style');
  css.textContent=
    '.mgp{position:fixed;right:14px;bottom:calc(196px + env(safe-area-inset-bottom));z-index:18;width:340px;max-height:calc(100vh - 230px);overflow:auto;background:#fffdf7;color:#2b3440;border:1px solid rgba(184,153,106,.55);border-radius:18px;box-shadow:0 18px 40px -16px rgba(0,0,0,.5);padding:14px 14px 12px;font-size:.92rem;line-height:1.6;opacity:0;transform:translateY(10px) scale(.97);transform-origin:90% 100%;pointer-events:none;visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}'+
    '.mgp.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .25s,transform .25s}'+
    '.mgp-hd{display:flex;align-items:center;gap:8px;margin:0 26px 10px 0;font-weight:700;color:#1f3354}'+
    '.mgp-hd i{font-style:normal;font-size:.72rem;font-weight:700;color:#fff8e6;background:linear-gradient(#e2b04f,#b9862f);border-radius:99px;padding:1px 9px;letter-spacing:.04em}'+
    '.mgp-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;border-radius:50%;background:none;color:#7d766a;font-size:20px;line-height:1;cursor:pointer}'+
    '.mgp-x:hover{background:#f1e9da}'+
    '.mgp-say{background:#eef2f7;border-radius:4px 14px 14px 14px;padding:9px 12px;margin:0 0 10px;color:#2b3440}'+
    '.mgp-say a{display:inline-block;margin-top:6px;color:#9a7330;font-weight:700;text-decoration:none;border-bottom:1px solid rgba(154,115,48,.4)}'+
    '.mgp-qs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}'+
    '.mgp-qs button{font:inherit;font-size:.84rem;color:#1f3354;background:#fff;border:1px solid #c9d3e0;border-radius:99px;padding:5px 11px;cursor:pointer;transition:background .2s,border-color .2s}'+
    '.mgp-qs button:hover,.mgp-qs button.on{background:#1f3354;border-color:#1f3354;color:#fff8e6}'+
    '.mgp form.mgp-msg{display:block;max-width:none;width:auto;gap:0;border-top:1px dashed #e2d8c6;padding-top:10px;margin:0}'+'.mgp form.mgp-msg input.mgp-t{width:auto}'+'.mgp form.mgp-msg input:focus{border-color:#d9a441;outline:none}'+
    '.mgp .mgp-msg b{display:block;font-size:.86rem;font-weight:700;color:#1f3354;margin:0 0 6px;letter-spacing:normal}'+
    '.mgp-row{display:flex;gap:6px}'+
    '.mgp form.mgp-msg input{display:block;box-sizing:border-box;font:inherit;font-size:16px;letter-spacing:normal;min-width:0;flex:1;height:40px;margin:0;padding:0 12px;border:1px solid #d8cfbe;border-radius:12px;background:#fff;color:#2b3440;box-shadow:none}'+
    '.mgp form.mgp-msg input.mgp-em{width:100%;margin-top:6px;font-size:15px}'+
    '.mgp form.mgp-msg button{box-sizing:border-box;font:inherit;font-size:.9rem;letter-spacing:normal;flex:none;width:auto;height:40px;margin:0;padding:0 16px;border:0;border-radius:12px;background:#1f3354;color:#fff8e6;cursor:pointer}'+
    '.mgp-msg button:disabled{opacity:.6}'+
    '.mgp .mgp-ok{display:block;margin:6px 0 0;font-size:.84rem;min-height:1em;color:#3f7d52}'+
    '.mgp-ok.bad{color:#b06d58}'+
    '.mgp .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}'+
    '@media (max-width:599px){.mgp{left:10px;right:10px;width:auto;bottom:calc(84px + env(safe-area-inset-bottom));max-height:calc(100vh - 120px)}}';
  document.head.appendChild(css);

  var pn=document.createElement('div');
  pn.className='mgp';pn.setAttribute('role','dialog');pn.setAttribute('aria-label','和 Mike 聊聊');
  pn.innerHTML=
    '<button type="button" class="mgp-x" aria-label="關閉">×</button>'+
    '<div class="mgp-hd">Mike <i>小旅導覽員</i></div>'+
    '<p class="mgp-say">嗨！我是小旅導覽員 Mike，想問什麼？點下面的問題看看 👇</p>'+
    '<div class="mgp-qs"></div>'+
    '<form class="mgp-msg" novalidate><b>留言給 Mike</b>'+
      '<div class="mgp-row"><input class="mgp-t" name="message" maxlength="300" placeholder="想跟敏敏說的話…" aria-label="留言給 Mike" required><button type="submit">送出</button></div>'+
      '<input class="mgp-em" name="email" type="email" maxlength="100" placeholder="你的 Email（敏敏回信用）" aria-label="你的 Email" required>'+
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'+
      '<p class="mgp-ok" role="status" aria-live="polite"></p>'+
    '</form>';
  document.body.appendChild(pn);
  var say=pn.querySelector('.mgp-say'),qs=pn.querySelector('.mgp-qs');
  QA.forEach(function(x,k){
    var q=document.createElement('button');q.type='button';q.textContent=x.q;
    q.addEventListener('click',function(){
      [].forEach.call(qs.children,function(c){c.classList.remove('on')});q.classList.add('on');
      say.textContent=x.a;
      var a=document.createElement('a');a.textContent=x.go+' →';a.href=x.href||'#stories';
      if(x.ext){a.target='_blank';a.rel='noopener'}
      a.addEventListener('click',function(e){
        if(x.story&&typeof stories!=='undefined'&&typeof openModal==='function'){
          var s=stories.find(function(y){return y.title===x.story});
          if(s){e.preventDefault();close();openModal(s);return}
        }
        if(!x.ext)close();
      });
      say.appendChild(document.createElement('br'));say.appendChild(a);
    });
    qs.appendChild(q);
  });
  function open(){pn.classList.add('open');b.classList.add('mq-off');b.setAttribute('aria-expanded','true')}
  function close(){pn.classList.remove('open');b.classList.remove('mq-off');b.setAttribute('aria-expanded','false')}
  pn.querySelector('.mgp-x').addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  document.addEventListener('click',function(e){if(pn.classList.contains('open')&&!pn.contains(e.target)&&!b.contains(e.target))close()});

  var fm=pn.querySelector('.mgp-msg'),ok=pn.querySelector('.mgp-ok'),sb=fm.querySelector('button');
  function note(t,bad){ok.textContent=t;ok.classList.toggle('bad',!!bad)}
  fm.addEventListener('submit',function(e){
    e.preventDefault();
    var t=fm.querySelector('.mgp-t').value.trim(),em=fm.querySelector('.mgp-em');
    if(!t){note('先寫一句話給 Mike 吧',1);return}
    if(!em.value.trim()){note('留個 Email，敏敏才能回信給你喔',1);em.focus();return}
    if(!em.checkValidity()){note('Email 好像怪怪的，再看一下喔',1);return}
    if(!GAS){note('留言功能還沒接好，請用下面的「寫信給我」',1);return}
    var d=new URLSearchParams();
    d.append('name','小旅讀者（留言給 Mike）');d.append('email',em.value.trim());
    d.append('message','【留言給 Mike】'+t);d.append('website',fm.website.value);d.append('page',location.href);
    sb.disabled=true;sb.textContent='送出中…';
    fetch(GAS,{method:'POST',body:d,redirect:'follow'}).then(function(r){return r.json()}).then(function(j){
      if(j&&j.ok){note('Mike 收到了，敏敏會看喔 ♥');fm.reset()}
      else note((j&&j.error)||'送出失敗，請稍後再試',1);
    }).catch(function(){note('網路有點問題，請稍後再試一次',1)})
    .then(function(){sb.disabled=false;sb.textContent='送出'});
  });

  b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-expanded','false');
  function tap(){
    b.classList.remove('tuck','hop','hi','say');void b.offsetWidth;
    if(!still)b.classList.add('hop');
    if(pn.classList.contains('open'))close();else open();
  }

  /* ---- Mike 的位置：home 是他休息的地方（讀者拖過就記住），walk 時離開 home 再走回來 ---- */
  var home={x:0,y:0},cur={x:0,y:0},walking=null,anch=false;
  function key(){return 'mgHome'+(anch?'P':'D')}
  function load(){home={x:0,y:0};try{var sv=JSON.parse(sessionStorage.getItem(key())||'null');if(sv)home=sv}catch(e){}}
  /* 手機：Mike 站在首頁「看小旅影片」和「加入小旅 LINE 好友」兩個按鈕的右邊（跟著頁面捲動，不擋耶誕插畫） */
  var spot=document.querySelector('.hero .line-add')||document.querySelector('.line-add');
  function place(){
    var want=innerWidth<600&&!!spot;
    if(want!==anch){anch=want;b.classList.toggle('anch',anch);if(!anch){b.style.left=b.style.top=''}load()}
    if(!anch)return;
    var sr=spot.getBoundingClientRect(),prev=spot.previousElementSibling,gapTop=prev?prev.getBoundingClientRect().bottom:sr.top-20;
    var mid=(gapTop+sr.top)/2,ref=(b.offsetParent||document.body).getBoundingClientRect();
    var w=b.offsetWidth||64,h=b.offsetHeight||71;
    b.style.left=(document.documentElement.clientWidth-w-4-ref.left)+'px';
    b.style.top=(mid-h/2-ref.top)+'px';
  }
  place();load();
  function put(x,y){cur.x=x;cur.y=y;b.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px)'}
  function base(){var r=b.getBoundingClientRect();return {l:r.left-cur.x,t:r.top-cur.y,w:r.width,h:r.height}}
  function clamp(x,y){
    var o=base(),m=6;
    x=Math.min(Math.max(x,m-o.l),document.documentElement.clientWidth-m-o.l-o.w);
    if(anch){var top=o.t+scrollY;y=Math.max(y,70-top);return {x:x,y:y}}
    y=Math.min(Math.max(y,m+60-o.t),innerHeight-m-o.t-o.h);
    /* 不要停在音樂按鈕或耶誕樹上面 */
    ['.music-btn','.xt'].forEach(function(sel){
      var el=document.querySelector(sel);if(!el)return;var r=el.getBoundingClientRect();
      var L=o.l+x,T=o.t+y;
      if(L<r.right&&L+o.w>r.left&&T<r.bottom&&T+o.h>r.top)y=r.top-8-o.h-o.t;
    });
    return {x:x,y:y};
  }
  function goHome(glide){
    var c=clamp(home.x,home.y);home=c;
    if(glide&&!still){b.classList.add('glide');setTimeout(function(){b.classList.remove('glide')},520)}
    put(c.x,c.y);
  }
  goHome(false);
  var lastW=innerWidth;
  function relayout(){if(walking||dragging||down)return;place();put(0,0);goHome(false)}
  addEventListener('resize',function(){if(innerWidth===lastW&&anch)return;lastW=innerWidth;relayout()});
  addEventListener('load',relayout);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relayout);

  /* 拖拉：手指或滑鼠按住拖動；沒怎麼動就當作點一下（打開問答） */
  var dragging=false,down=null;
  b.addEventListener('pointerdown',function(e){
    if(e.button>0)return;
    stopWalk(true);
    down={px:e.clientX,py:e.clientY,x:cur.x,y:cur.y,moved:false};
    try{b.setPointerCapture(e.pointerId)}catch(_){}
  });
  b.addEventListener('pointermove',function(e){
    if(!down)return;
    var dx=e.clientX-down.px,dy=e.clientY-down.py;
    if(!down.moved&&Math.abs(dx)+Math.abs(dy)<8)return;
    if(!down.moved){down.moved=true;dragging=true;b.classList.add('drag');b.classList.remove('tuck','say');close()}
    var o=base();
    put(Math.min(Math.max(down.x+dx,6-o.l),document.documentElement.clientWidth-6-o.l-o.w),anch?down.y+dy:Math.min(Math.max(down.y+dy,6-o.t),innerHeight-6-o.t-o.h));
  });
  function up(){
    if(!down)return;var moved=down.moved;down=null;
    if(moved){
      dragging=false;b.classList.remove('drag');
      home={x:cur.x,y:cur.y};goHome(true);
      try{sessionStorage.setItem(key(),JSON.stringify(home))}catch(_){}
      b.dataset.noclick='1';setTimeout(function(){delete b.dataset.noclick},50);
    }
  }
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
  b.addEventListener('click',function(e){
    if(b.dataset.noclick){e.preventDefault();return}
    if(walking)stopWalk(true);
    if(cur.x!==home.x||cur.y!==home.y)goHome(true);
    tap();
  });
  b.addEventListener('dblclick',function(){home={x:0,y:0};try{sessionStorage.removeItem(key())}catch(_){}goHome(true)});

  /* 自己走一走：偶爾沿著畫面下方走一段、揮揮手，再走回原位 */
  function stopWalk(keep){if(!walking)return;cancelAnimationFrame(walking.raf);clearTimeout(walking.to);walking=null;b.classList.remove('walk','hi');if(!keep)goHome(true)}
  function tween(x1,dur,done){
    var x0=cur.x,y=cur.y,t0=performance.now();
    (function f(now){
      if(!walking)return;var k=Math.min(1,(now-t0)/dur);put(x0+(x1-x0)*k,y);
      if(k<1)walking.raf=requestAnimationFrame(f);else done();
    })(t0);
  }
  function walk(){
    if(still||walking||dragging||down||document.hidden||pn.classList.contains('open')||b.classList.contains('tuck')||b.classList.contains('say'))return;
    var o=base(),L=o.l+home.x,leftWall=10,tree=document.querySelector('.xt');
    if(tree&&!anch){var tr=tree.getBoundingClientRect();if(tr.width)leftWall=tr.right+10}
    var roomL=L-leftWall,roomR=innerWidth-10-(L+o.w);
    var music=document.querySelector('.music-btn');
    if(music&&!anch){var mr=music.getBoundingClientRect();if(o.t+home.y+o.h>mr.top&&L+o.w<=mr.left+2)roomR=Math.min(roomR,mr.left-10-(L+o.w))}
    var dir=roomL>=roomR?-1:1,room=Math.max(roomL,roomR);
    if(room<60)return;
    var d=Math.min(room,innerWidth*(innerWidth<600?.32:.22)+Math.random()*80);
    walking={};b.classList.add('walk');
    tween(home.x+dir*d,d/70*1000,function(){
      b.classList.remove('walk');b.classList.add('hi');
      walking.to=setTimeout(function(){
        if(!walking)return;b.classList.remove('hi');b.classList.add('walk');
        tween(home.x,d/70*1000,function(){b.classList.remove('walk');walking=null});
      },1300);
    });
  }
  if(!still){
    setTimeout(function loop(){walk();setTimeout(loop,26000+Math.random()*20000)},9000);
  }

  /* 一進來先揮揮翅膀打招呼 */
  if(!still)setTimeout(function(){b.classList.add('hi');setTimeout(function(){b.classList.remove('hi')},1100)},1500);

  /* 手機上滑動時 Mike 先往下躲，停下來再出來，不擋內容 */
  var sc;
  addEventListener('scroll',function(){
    if(innerWidth>=600||anch||dragging||pn.classList.contains('open'))return;
    if(walking)stopWalk();
    b.classList.add('tuck');clearTimeout(sc);sc=setTimeout(function(){b.classList.remove('tuck')},900);
  },{passive:true});
})();
