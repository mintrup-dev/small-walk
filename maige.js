/* 小旅・麥哥（Mike）嚮導（固定在畫面右下角、音樂按鈕上方；點一下會說一句話）。
   不要了：刪掉這個檔案，以及 index.html 裡 <script src="maige.js"> 那一行就好。 */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lines=[
    '嗨！我是小旅的嚮導 Mike',
    '點地圖上的小旗子，就能看旅記喔',
    '往下滑，跟敏敏和傑克一起去旅行',
    '喜歡小旅嗎？加個 LINE 好友吧',
    '每一趟旅行，都值得慢慢走'
  ];
  var st=document.createElement('style');
  st.textContent=
    '.mg{position:fixed;right:14px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:17;width:100px;height:110px;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.3,.7,.3,1),opacity .45s}'+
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
    '.mg.say .mg-bub{opacity:1;transform:none}'+
    '.mg.tuck{transform:translateY(62%);opacity:.6}'+
    '.mg:focus-visible{outline:2px solid #d9a441;outline-offset:4px;border-radius:12px}'+
    '@keyframes mgfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}'+
    '@keyframes mghop{0%{transform:translateY(0)}35%{transform:translateY(-14px)}70%{transform:translateY(0) scale(1.03,.97)}100%{transform:none}}'+
    '@keyframes mgflapl{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}}'+
    '@keyframes mgflapr{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}'+
    '@keyframes mgscan{0%,100%{opacity:1}50%{opacity:.45}}'+
    '@keyframes mgtip{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}'+
    '@media (max-width:599px){.mg{right:68px;bottom:calc(6px + env(safe-area-inset-bottom));width:64px;height:71px}.mg-bub{right:-50px;bottom:76px;font-size:.84rem;max-width:calc(100vw - 32px)}.mg-bub:after{right:75px}}'+
    '@media (prefers-reduced-motion: reduce){.mg .mg-bot,.mg .mg-visor,.mg .mg-tip{animation:none}.mg{transition:none}}'+
    '@media print{.mg{display:none}}';
  document.head.appendChild(st);

  var b=document.createElement('button');
  b.type='button';b.className='mg';b.setAttribute('aria-label','Mike，小旅的嚮導，點一下聽它說話');b.title='Mike・小旅嚮導';
  b.innerHTML='<span class="mg-bot"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="112 26 456 504"><defs><linearGradient id="mgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#e2b04f"/><stop offset="1" stop-color="#b9862f"/></linearGradient><linearGradient id="mgTail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99a3e"/><stop offset="1" stop-color="#8e6424"/></linearGradient></defs><g class="mg-wing mg-wl"><path d="M200 230 L120 180 L150 300 Z" fill="#33507a"/></g><g class="mg-wing mg-wr"><path d="M480 230 L560 180 L530 300 Z" fill="#33507a"/></g><rect x="250" y="200" width="180" height="170" rx="28" fill="#1f3354"/><path d="M260 215 L420 215 L405 300 L340 330 L275 300 Z" fill="#c9d3e0"/><path d="M340 330 L405 300 L420 360 L340 370 L260 360 L275 300 Z" fill="#8fa1b8"/><g fill="#d9a441" transform="translate(0 -22)"><path d="M340 250 L340 305" stroke="#d9a441" stroke-width="3"/><ellipse cx="332" cy="262" rx="5" ry="9" transform="rotate(-30 332 262)"/><ellipse cx="348" cy="262" rx="5" ry="9" transform="rotate(30 348 262)"/><ellipse cx="332" cy="279" rx="5" ry="9" transform="rotate(-30 332 279)"/><ellipse cx="348" cy="279" rx="5" ry="9" transform="rotate(30 348 279)"/><ellipse cx="340" cy="247" rx="4" ry="8"/></g><rect x="300" y="160" width="80" height="40" rx="10" fill="#8fa1b8"/><g class="mg-head"><path d="M270 70 Q340 40 410 70 L420 150 Q340 180 260 150 Z" fill="#1f3354"/><path d="M285 82 Q340 60 395 82 L398 110 L282 110 Z" fill="#c9d3e0"/><path d="M285 118 L395 118 L388 138 L292 138 Z" fill="#0b1426"/><rect class="mg-visor" x="296" y="123" width="88" height="10" rx="5" fill="#4fd1ff"/><path class="mg-tip" d="M340 40 L346 70 L334 70 Z" fill="#d9a441"/></g><rect x="270" y="375" width="58" height="120" rx="18" fill="#33507a"/><rect x="352" y="375" width="58" height="120" rx="18" fill="#33507a"/><rect x="276" y="420" width="46" height="14" rx="5" fill="#c9d3e0"/><rect x="358" y="420" width="46" height="14" rx="5" fill="#c9d3e0"/><path d="M258 495 L335 495 L335 520 L250 520 Z" fill="#1f3354"/><path d="M345 495 L422 495 L430 520 L345 520 Z" fill="#1f3354"/><rect x="190" y="210" width="55" height="130" rx="22" fill="#33507a"/><rect x="195" y="275" width="45" height="6" rx="3" fill="#4fd1ff"/><g><rect x="435" y="210" width="55" height="130" rx="22" fill="#33507a"/><rect x="440" y="275" width="45" height="6" rx="3" fill="#4fd1ff"/></g><path d="M214 318 L166 322 L182 348 L168 376 L222 374 Z" fill="url(#mgTail)"/><path d="M466 318 L514 322 L498 348 L512 376 L458 374 Z" fill="url(#mgTail)"/><path d="M204 304 Q340 290 476 304 L476 388 Q340 377 204 388 Z" fill="url(#mgGold)" stroke="#8e6424" stroke-width="3" stroke-linejoin="round"/><path d="M214 313 Q340 300 466 313 M214 379 Q340 368 466 379" fill="none" stroke="#fff3cf" stroke-width="2.5" opacity=".8"/><path d="M299.3 365H315.2V362.8L308.9 362.2C308.8 355.7 308.8 349 308.8 342.2V339C308.8 332.3 308.8 325.5 308.9 318.9L315.1 318.3V316.1H299.3L285.2 353L271 316.1H254.8V318.3L261.3 318.9L261.1 362L254.1 362.8V365H271.4V362.8L264 362V341.2L263.7 322.2L280.5 365H283.4L299.7 322.2L299.5 343.5C299.4 349 299.5 355.6 299.3 362.3L293.2 362.8V365Z M331.7 321.8C334.5 321.8 336.7 319.8 336.7 316.9C336.7 314.2 334.5 312.1 331.7 312.1C328.9 312.1 326.7 314.2 326.7 316.9C326.7 319.8 328.9 321.8 331.7 321.8ZM327.4 365H341V363L336.6 362.6C336.5 358.8 336.5 353.1 336.5 349.5V339.4L336.7 329.2L335.9 328.7L322.2 332.2V333.8L327.4 334.2C327.5 337.4 327.6 340.2 327.6 344.7V349.5L327.5 362.6L322.7 363V365Z M369.3 331.6 375.7 332.4 367.9 340.1 361.5 346.4V322L361.8 311.5L360.8 310.9L347.4 313.5V315.3L352.6 315.6V349.5L352.5 362.6L347.6 363V365H366.2V363L361.6 362.6C361.6 358.9 361.5 353 361.5 349.2L365.1 345.7L375.1 365H388V363L383.4 362.6L371.3 340L379.6 332.2L386.1 331.6V329.6H369.3Z M411 366.1C417.5 366.1 422.5 363.1 425.3 357.7L424.1 356.9C421.8 360 418.7 361.8 414 361.8C407.4 361.8 402.4 357.5 402.2 347.2H425.1C425.3 346 425.5 344.8 425.5 343.2C425.5 335 420.3 328.6 410.6 328.6C401.2 328.6 392.8 335.4 392.8 347.2C392.8 359.5 400.3 366.1 411 366.1ZM402.2 344.9C402.5 335.2 406 330.8 410.2 330.8C414.4 330.8 417.1 334.1 417.1 339.9C417.1 343.5 416.3 344.9 413.5 344.9Z" fill="#15233b"/><circle cx="217" cy="344" r="21" fill="#c9d3e0" stroke="#8fa1b8" stroke-width="3"/><circle cx="463" cy="344" r="21" fill="#c9d3e0" stroke="#8fa1b8" stroke-width="3"/></svg></span><span class="mg-bub" role="status" aria-live="polite"></span>';
  document.body.appendChild(b);
  var bub=b.querySelector('.mg-bub');

  var i=0,t;
  b.addEventListener('click',function(){
    b.classList.remove('tuck','hop','hi');void b.offsetWidth;
    if(!still)b.classList.add('hop');
    bub.textContent=lines[i];i=(i+1)%lines.length;
    b.classList.add('say');clearTimeout(t);t=setTimeout(function(){b.classList.remove('say')},3800);
  });

  /* 一進來先揮揮翅膀打招呼 */
  if(!still)setTimeout(function(){b.classList.add('hi');setTimeout(function(){b.classList.remove('hi')},1100)},1500);

  /* 手機上滑動時麥哥先躲到旁邊，停下來再出來，不擋內容 */
  var sc;
  addEventListener('scroll',function(){
    if(innerWidth>=600||b.classList.contains('say'))return;
    b.classList.add('tuck');clearTimeout(sc);sc=setTimeout(function(){b.classList.remove('tuck')},900);
  },{passive:true});
})();
