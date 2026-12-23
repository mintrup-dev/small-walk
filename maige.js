/* 小旅・麥哥（Mike）嚮導（固定在畫面右下角、音樂按鈕上方；點一下打開問答和留言）。
   不要了：刪掉這個檔案，以及 index.html 裡 <script src="maige.js"> 那一行就好。 */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st=document.createElement('style');
  st.textContent=
    '.mg{position:fixed;right:14px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:17;width:100px;height:110px;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:none;user-select:none;-webkit-user-select:none}'+'.mg.glide{transition:transform .5s cubic-bezier(.3,.7,.3,1)}'+'.mg.drag{cursor:grabbing}.mg.drag .mg-bot{animation:none;transform:scale(1.08) rotate(-3deg)}'+'.mg.walk .mg-bot{animation:mgwalk .42s ease-in-out infinite}'+'@keyframes mgwalk{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-4px) rotate(4deg)}}'+
    '.mg .mg-bot{display:block;width:100%;height:100%;animation:mgfloat 3.6s ease-in-out infinite}'+
    '.mg svg{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 6px rgba(255,246,222,.45)) drop-shadow(0 7px 9px rgba(16,24,40,.32))}'+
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
    '.mg.anch{position:absolute;right:auto;bottom:auto}'+'@media (max-width:599px){.mg-mq{width:124px;right:3px;font-size:.76rem;height:24px;line-height:22px}}'+'@media (max-width:599px){.mg{right:68px;bottom:calc(6px + env(safe-area-inset-bottom));width:64px;height:71px}.mg-bub{right:-50px;bottom:76px;font-size:.84rem;max-width:calc(100vw - 32px)}.mg-bub:after{right:75px}}'+
    '@media (prefers-reduced-motion: reduce){.mg-mq-in{animation:none;padding-left:0}.mg-mq{text-align:center}.mg .mg-bot,.mg .mg-visor,.mg .mg-tip{animation:none}.mg,.mg .mg-tk{transition:none}}'+
    '@media print{.mg{display:none}}';
  document.head.appendChild(st);

  var b=document.createElement('button');
  b.type='button';b.className='mg';b.setAttribute('aria-label','Mike，小旅的嚮導，點一下問問題或留言');b.title='Mike・小旅嚮導';
  b.innerHTML='<span class="mg-tk"><span class="mg-bot"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="112 26 456 504"><defs><linearGradient id="mgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#e2b04f"/><stop offset="1" stop-color="#b9862f"/></linearGradient><linearGradient id="mgTail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99a3e"/><stop offset="1" stop-color="#8e6424"/></linearGradient></defs><g class="mg-wing mg-wl"><path d="M200 230 L120 180 L150 300 Z" fill="#33507a"/></g><g class="mg-wing mg-wr"><path d="M480 230 L560 180 L530 300 Z" fill="#33507a"/></g><rect x="250" y="200" width="180" height="170" rx="28" fill="#1f3354"/><path d="M260 215 L420 215 L405 300 L340 330 L275 300 Z" fill="#c9d3e0"/><path d="M340 330 L405 300 L420 360 L340 370 L260 360 L275 300 Z" fill="#8fa1b8"/><g fill="#d9a441" transform="translate(0 -22)"><path d="M340 250 L340 305" stroke="#d9a441" stroke-width="3"/><ellipse cx="332" cy="262" rx="5" ry="9" transform="rotate(-30 332 262)"/><ellipse cx="348" cy="262" rx="5" ry="9" transform="rotate(30 348 262)"/><ellipse cx="332" cy="279" rx="5" ry="9" transform="rotate(-30 332 279)"/><ellipse cx="348" cy="279" rx="5" ry="9" transform="rotate(30 348 279)"/><ellipse cx="340" cy="247" rx="4" ry="8"/></g><rect x="300" y="160" width="80" height="40" rx="10" fill="#8fa1b8"/><g class="mg-head"><path d="M270 70 Q340 40 410 70 L420 150 Q340 180 260 150 Z" fill="#1f3354"/><path d="M285 82 Q340 60 395 82 L398 110 L282 110 Z" fill="#c9d3e0"/><path d="M285 118 L395 118 L388 138 L292 138 Z" fill="#0b1426"/><rect class="mg-visor" x="296" y="123" width="88" height="10" rx="5" fill="#4fd1ff"/><path class="mg-tip" d="M340 40 L346 70 L334 70 Z" fill="#d9a441"/></g><rect x="270" y="375" width="58" height="120" rx="18" fill="#33507a"/><rect x="352" y="375" width="58" height="120" rx="18" fill="#33507a"/><rect x="276" y="420" width="46" height="14" rx="5" fill="#c9d3e0"/><rect x="358" y="420" width="46" height="14" rx="5" fill="#c9d3e0"/><path d="M258 495 L335 495 L335 520 L250 520 Z" fill="#1f3354"/><path d="M345 495 L422 495 L430 520 L345 520 Z" fill="#1f3354"/><rect x="190" y="210" width="55" height="130" rx="22" fill="#33507a"/><rect x="195" y="275" width="45" height="6" rx="3" fill="#4fd1ff"/><g><rect x="435" y="210" width="55" height="130" rx="22" fill="#33507a"/><rect x="440" y="275" width="45" height="6" rx="3" fill="#4fd1ff"/></g><path d="M214 318 L166 322 L182 348 L168 376 L222 374 Z" fill="url(#mgTail)"/><path d="M466 318 L514 322 L498 348 L512 376 L458 374 Z" fill="url(#mgTail)"/><path d="M204 304 Q340 290 476 304 L476 388 Q340 377 204 388 Z" fill="url(#mgGold)" stroke="#8e6424" stroke-width="3" stroke-linejoin="round"/><path d="M214 313 Q340 300 466 313 M214 379 Q340 368 466 379" fill="none" stroke="#fff3cf" stroke-width="2.5" opacity=".8"/><path d="M299.3 365H315.2V362.8L308.9 362.2C308.8 355.7 308.8 349 308.8 342.2V339C308.8 332.3 308.8 325.5 308.9 318.9L315.1 318.3V316.1H299.3L285.2 353L271 316.1H254.8V318.3L261.3 318.9L261.1 362L254.1 362.8V365H271.4V362.8L264 362V341.2L263.7 322.2L280.5 365H283.4L299.7 322.2L299.5 343.5C299.4 349 299.5 355.6 299.3 362.3L293.2 362.8V365Z M331.7 321.8C334.5 321.8 336.7 319.8 336.7 316.9C336.7 314.2 334.5 312.1 331.7 312.1C328.9 312.1 326.7 314.2 326.7 316.9C326.7 319.8 328.9 321.8 331.7 321.8ZM327.4 365H341V363L336.6 362.6C336.5 358.8 336.5 353.1 336.5 349.5V339.4L336.7 329.2L335.9 328.7L322.2 332.2V333.8L327.4 334.2C327.5 337.4 327.6 340.2 327.6 344.7V349.5L327.5 362.6L322.7 363V365Z M369.3 331.6 375.7 332.4 367.9 340.1 361.5 346.4V322L361.8 311.5L360.8 310.9L347.4 313.5V315.3L352.6 315.6V349.5L352.5 362.6L347.6 363V365H366.2V363L361.6 362.6C361.6 358.9 361.5 353 361.5 349.2L365.1 345.7L375.1 365H388V363L383.4 362.6L371.3 340L379.6 332.2L386.1 331.6V329.6H369.3Z M411 366.1C417.5 366.1 422.5 363.1 425.3 357.7L424.1 356.9C421.8 360 418.7 361.8 414 361.8C407.4 361.8 402.4 357.5 402.2 347.2H425.1C425.3 346 425.5 344.8 425.5 343.2C425.5 335 420.3 328.6 410.6 328.6C401.2 328.6 392.8 335.4 392.8 347.2C392.8 359.5 400.3 366.1 411 366.1ZM402.2 344.9C402.5 335.2 406 330.8 410.2 330.8C414.4 330.8 417.1 334.1 417.1 339.9C417.1 343.5 416.3 344.9 413.5 344.9Z" fill="#15233b"/><circle cx="217" cy="344" r="21" fill="#c9d3e0" stroke="#8fa1b8" stroke-width="3"/><circle cx="463" cy="344" r="21" fill="#c9d3e0" stroke="#8fa1b8" stroke-width="3"/></svg></span></span><span class="mg-bub" role="status" aria-live="polite"></span><span class="mg-mq" aria-hidden="true"><span class="mg-mq-in"></span></span>';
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
    {q:'敏敏和傑克是誰？',a:'敏敏（min min）是一位 AI 生活藝術體驗者，喜歡用 AI 把小日子變成插畫、歌和故事。傑克是敏敏的先生，也是她的好伴侶，大部分的旅程都是兩個人一起笑、一起迷路。',go:'看關於小旅',href:'#about'},
    {q:'怎麼看旅記？',a:'在「我們走過的地方」點地圖上的小旗子，就會打開那一趟的旅記。也可以往下到「旅記」，挑海邊、山裡、小城或出國。',go:'去看地圖',href:'#tripmap'},
    {q:'下一站要去哪？',a:'想去清單上有花蓮七星潭看日出、台南巷弄早餐、小琉球浮潛，還有新竹內灣老街。',go:'看想去清單',href:'#notes'},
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
    '<div class="mgp-hd">Mike <i>小旅嚮導</i></div>'+
    '<p class="mgp-say">嗨！我是小旅的嚮導 Mike，想問什麼？點下面的問題看看 👇</p>'+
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
