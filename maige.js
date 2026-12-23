/* 小旅・麥哥嚮導（固定在畫面右下角、音樂按鈕上方；點一下會說一句話）。
   不要了：刪掉這個檔案，以及 index.html 裡 <script src="maige.js"> 那一行就好。 */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lines=[
    '嗨！我是小旅的嚮導麥哥',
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
  b.type='button';b.className='mg';b.setAttribute('aria-label','麥哥，小旅的嚮導，點一下聽它說話');b.title='麥哥・小旅嚮導';
  b.innerHTML='<span class="mg-bot"><svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="112 26 456 504"><defs><linearGradient id="mgGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6d98a"/><stop offset=".5" stop-color="#e2b04f"/><stop offset="1" stop-color="#b9862f"/></linearGradient><linearGradient id="mgTail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c99a3e"/><stop offset="1" stop-color="#8e6424"/></linearGradient></defs><g class="mg-wing mg-wl"><path d="M200 230 L120 180 L150 300 Z" fill="#33507a"/></g><g class="mg-wing mg-wr"><path d="M480 230 L560 180 L530 300 Z" fill="#33507a"/></g><rect x="250" y="200" width="180" height="170" rx="28" fill="#1f3354"/><path d="M260 215 L420 215 L405 300 L340 330 L275 300 Z" fill="#c9d3e0"/><path d="M340 330 L405 300 L420 360 L340 370 L260 360 L275 300 Z" fill="#8fa1b8"/><g fill="#d9a441" transform="translate(0 -22)"><path d="M340 250 L340 305" stroke="#d9a441" stroke-width="3"/><ellipse cx="332" cy="262" rx="5" ry="9" transform="rotate(-30 332 262)"/><ellipse cx="348" cy="262" rx="5" ry="9" transform="rotate(30 348 262)"/><ellipse cx="332" cy="279" rx="5" ry="9" transform="rotate(-30 332 279)"/><ellipse cx="348" cy="279" rx="5" ry="9" transform="rotate(30 348 279)"/><ellipse cx="340" cy="247" rx="4" ry="8"/></g><rect x="300" y="160" width="80" height="40" rx="10" fill="#8fa1b8"/><g class="mg-head"><path d="M270 70 Q340 40 410 70 L420 150 Q340 180 260 150 Z" fill="#1f3354"/><path d="M285 82 Q340 60 395 82 L398 110 L282 110 Z" fill="#c9d3e0"/><path d="M285 118 L395 118 L388 138 L292 138 Z" fill="#0b1426"/><rect class="mg-visor" x="296" y="123" width="88" height="10" rx="5" fill="#4fd1ff"/><path class="mg-tip" d="M340 40 L346 70 L334 70 Z" fill="#d9a441"/></g><rect x="270" y="375" width="58" height="120" rx="18" fill="#33507a"/><rect x="352" y="375" width="58" height="120" rx="18" fill="#33507a"/><rect x="276" y="420" width="46" height="14" rx="5" fill="#c9d3e0"/><rect x="358" y="420" width="46" height="14" rx="5" fill="#c9d3e0"/><path d="M258 495 L335 495 L335 520 L250 520 Z" fill="#1f3354"/><path d="M345 495 L422 495 L430 520 L345 520 Z" fill="#1f3354"/><rect x="190" y="210" width="55" height="130" rx="22" fill="#33507a"/><rect x="195" y="275" width="45" height="6" rx="3" fill="#4fd1ff"/><g><rect x="435" y="210" width="55" height="130" rx="22" fill="#33507a"/><rect x="440" y="275" width="45" height="6" rx="3" fill="#4fd1ff"/></g><path d="M214 318 L166 322 L182 348 L168 376 L222 374 Z" fill="url(#mgTail)"/><path d="M466 318 L514 322 L498 348 L512 376 L458 374 Z" fill="url(#mgTail)"/><path d="M204 304 Q340 290 476 304 L476 388 Q340 377 204 388 Z" fill="url(#mgGold)" stroke="#8e6424" stroke-width="3" stroke-linejoin="round"/><path d="M214 313 Q340 300 466 313 M214 379 Q340 368 466 379" fill="none" stroke="#fff3cf" stroke-width="2.5" opacity=".8"/><path d="M302.3 342.1 292.2 339.4C294.8 337.6 297 335.7 299.1 333.8C302.6 337.8 306.8 341.3 311.5 344.3L307.2 348.2H295.4C296.8 346.6 298.1 344.9 299.2 343.2C301.4 343.2 302 342.9 302.3 342.1ZM325.4 307 320.9 312.8H303V306.8C305 306.5 305.6 305.8 305.8 304.7L293.9 303.7V312.8H263.5L264.2 315H277.7C275 325.4 269.1 333.6 262.5 338.5L263.3 339.4C269.8 337 275.8 333.2 280.5 327.3C282 329.2 283.3 331.5 283.6 333.6C284.8 334.4 286 334.6 287 334.4C280.4 341 271.2 347.5 260.4 351.7L261 352.7C272.2 350.4 281.6 346.4 289.3 341.4C287.5 345.4 285 349.3 282 352.8C279.6 352.3 277 351.8 274.3 351.3L273.7 352.4C275.6 353.2 277.6 354.3 279.7 355.3C276 359.2 271.7 362.4 267.1 364.8L267.7 365.6C273.8 363.9 279.4 361.2 284.4 357.9C288.2 360 292 362.4 295.6 364.7C288.3 370.4 278.6 374.4 266.7 377L267.1 378.1C281 376.8 292.2 373.6 301 368.4C305.4 371.4 309.3 374.5 312.2 377.2C319.5 378.8 321.8 370.8 308.6 362.6C311.9 359.6 314.7 356 317 352C318.9 352 319.8 351.7 320.4 350.9L315.6 346.5C320.2 348.9 325 350.7 330.1 351.8C330.5 348 332.2 344.8 335.5 342.8L335.7 341.6C326.1 341.5 313.9 339.5 305.4 335.2C310 333.3 314.1 330.4 317.4 326.3C320.6 329.4 323.9 333.6 325 337.1C332.1 341 336.4 328.1 319 324.1C319.8 322.9 320.6 321.6 321.3 320.2C323 320.4 323.9 319.6 324.3 318.8L314.6 315.2C312.7 323.4 308.8 330.3 304 334.5C302.8 333.8 301.7 333.1 300.6 332.4L301.1 331.9C303.6 332 304.7 331.5 305.1 330.5L299.4 327.2C301.4 326.8 303 326 303 325.6V315H331.6C332.7 315 333.5 314.6 333.7 313.7C330.6 310.9 325.4 307 325.4 307ZM288.1 319.1 277.8 315H293.9V325.9C292.9 327.5 291.7 329.2 290.2 330.9C290.3 328.6 288.2 325.9 282 325.2C283 323.7 284 322.1 284.9 320.4C286.7 320.6 287.8 320 288.1 319.1ZM301.7 359C298.1 357.5 293.9 356 289 354.6C290.6 353.2 292 351.9 293.4 350.4H307.2C305.8 353.6 303.9 356.4 301.7 359Z M409.4 334 403.8 340.7H403.4V312.5H414.7C415.9 312.5 416.8 312.1 417 311.2C413.3 308 407.3 303.7 407.3 303.7L401.9 310.2H348.2L348.9 312.5H394.1V340.7H345.9L346.6 343H395.8V367.3C395.8 368.2 395.4 368.7 394.2 368.7L385.7 368.3C386.9 367.8 387.6 367.4 387.6 367.2V353.1C389.3 352.8 390.4 352.1 390.9 351.5L382.1 344.8L377.8 349.3H364.7L355.5 345.7V371.7H356.8C360.5 371.7 364.3 369.8 364.3 369V364.8H378.6V369.5H380.2C381.6 369.5 383.4 369.1 384.9 368.6V369.2C388.9 369.8 390.5 370.9 391.6 372.1C392.7 373.4 393.1 375.5 393.3 378.2C403.7 377.4 405.2 373.6 405.2 367.6V343H417.2C418.3 343 419.2 342.6 419.4 341.7C415.6 338.4 409.4 334 409.4 334ZM378.6 351.6V362.5H364.3V351.6ZM365.4 335.4V332.8H378.1V336.6H379.6C382.6 336.6 386.9 334.9 387 334.4V322.6C388.6 322.3 389.7 321.6 390.2 321L381.4 314.4L377.3 318.8H365.7L356.6 315.3V338H357.8C361.4 338 365.4 336.2 365.4 335.4ZM378.1 321.2V330.5H365.4V321.2Z" fill="#15233b"/><circle cx="217" cy="344" r="21" fill="#c9d3e0" stroke="#8fa1b8" stroke-width="3"/><circle cx="463" cy="344" r="21" fill="#c9d3e0" stroke="#8fa1b8" stroke-width="3"/></svg></span><span class="mg-bub" role="status" aria-live="polite"></span>';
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
