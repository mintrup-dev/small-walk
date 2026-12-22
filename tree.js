/* 小旅・可愛耶誕樹（固定在畫面左下角，點一下會跳一下、說聖誕快樂）。
   過完節要拿掉：刪掉這個檔案，以及 index.html 裡 <script src="tree.js"> 那一行就好。 */
(function(){
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st=document.createElement('style');
  st.textContent=
    '.xt{position:fixed;left:14px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:16;width:86px;height:110px;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
    '.xt svg{display:block;width:100%;height:100%;overflow:visible;transform-origin:50% 100%;animation:xtsway 4s ease-in-out infinite;filter:drop-shadow(0 6px 8px rgba(20,30,24,.28))}'+
    '.xt.hop svg{animation:xthop .6s ease}'+
    '.xt .star{transform-origin:43px 12px;animation:xtstar 2.4s ease-in-out infinite}'+
    '.xt .orn{animation:xtblink 1.8s ease-in-out infinite}'+
    '.xt .orn.o2{animation-delay:.5s}.xt .orn.o3{animation-delay:1s}.xt .orn.o4{animation-delay:1.4s}.xt .orn.o5{animation-delay:.8s}'+
    '.xt-bub{position:absolute;left:62px;bottom:92px;white-space:nowrap;background:#fffdf7;color:#2f3a33;font-size:.85rem;padding:6px 12px;border-radius:14px;box-shadow:0 6px 16px -8px rgba(0,0,0,.4);opacity:0;transform:translateY(6px) scale(.9);transition:opacity .25s,transform .25s;pointer-events:none}'+
    '.xt-bub:after{content:"";position:absolute;left:10px;bottom:-6px;border:6px solid transparent;border-top-color:#fffdf7;border-bottom:0}'+
    '.xt.say .xt-bub{opacity:1;transform:none}'+
    '.xt-pop{position:absolute;left:40px;top:30px;font-size:14px;pointer-events:none;animation:xtpop 1.1s ease-out forwards}'+
    '@keyframes xtsway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}'+
    '@keyframes xthop{0%{transform:translateY(0)}35%{transform:translateY(-14px) rotate(-4deg)}65%{transform:translateY(0) rotate(3deg)}100%{transform:translateY(0)}}'+
    '@keyframes xtstar{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.15) rotate(10deg)}}'+
    '@keyframes xtblink{0%,100%{opacity:1}50%{opacity:.35}}'+
    '@keyframes xtpop{0%{opacity:1;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(var(--dx),-46px) scale(1.2)}}'+
    '@media (max-width:599px){.xt{width:64px;height:82px;left:10px}.xt-bub{left:46px;bottom:70px;font-size:.8rem}}'+
    '@media (prefers-reduced-motion: reduce){.xt svg,.xt .star,.xt .orn{animation:none}}'+
    '@media print{.xt{display:none}}';
  document.head.appendChild(st);

  var b=document.createElement('button');
  b.type='button';b.className='xt';b.setAttribute('aria-label','耶誕樹，點一下說聖誕快樂');b.title='聖誕快樂！';
  b.innerHTML=
   '<svg viewBox="0 0 86 110" aria-hidden="true">'+
    '<rect x="37" y="86" width="12" height="12" rx="2" fill="#8a5a3b"/>'+
    '<rect x="50" y="90" width="16" height="13" rx="2" fill="#d64545"/><rect x="56.5" y="90" width="3" height="13" fill="#f3d27a"/><path d="M58 90c-4-5-8-3-6 0M58 90c4-5 8-3 6 0" fill="none" stroke="#f3d27a" stroke-width="1.6"/>'+
    '<rect x="18" y="93" width="13" height="10" rx="2" fill="#5b8fb9"/><rect x="23" y="93" width="3" height="10" fill="#fff6d8"/>'+
    '<path d="M43 52 L76 90 Q43 97 10 90 Z" fill="#3f7d52" stroke="#2c5a3b" stroke-width="2" stroke-linejoin="round"/>'+
    '<path d="M43 34 L68 66 Q43 72 18 66 Z" fill="#4c9161" stroke="#2c5a3b" stroke-width="2" stroke-linejoin="round"/>'+
    '<path d="M43 17 L60 44 Q43 49 26 44 Z" fill="#5aa36f" stroke="#2c5a3b" stroke-width="2" stroke-linejoin="round"/>'+
    '<path d="M22 84 Q43 76 66 80" fill="none" stroke="#f3d27a" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round"/>'+
    '<path d="M26 62 Q43 56 60 59" fill="none" stroke="#f3d27a" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round"/>'+
    '<circle cx="37" cy="74" r="2.2" fill="#2f3a33"/><circle cx="49" cy="74" r="2.2" fill="#2f3a33"/>'+
    '<circle cx="37.8" cy="73.2" r=".7" fill="#fff"/><circle cx="49.8" cy="73.2" r=".7" fill="#fff"/>'+
    '<ellipse cx="32.5" cy="78.5" rx="3" ry="1.8" fill="#f29a9a" opacity=".8"/><ellipse cx="53.5" cy="78.5" rx="3" ry="1.8" fill="#f29a9a" opacity=".8"/>'+
    '<path d="M39.5 78.5 Q43 82 46.5 78.5" fill="none" stroke="#2f3a33" stroke-width="1.6" stroke-linecap="round"/>'+
    '<circle class="orn" cx="30" cy="40" r="3" fill="#d64545"/>'+
    '<circle class="orn o2" cx="55" cy="41" r="3" fill="#f0c24b"/>'+
    '<circle class="orn o3" cx="28" cy="64" r="3.2" fill="#5b8fb9"/>'+
    '<circle class="orn o4" cx="60" cy="63" r="3.2" fill="#d64545"/>'+
    '<circle class="orn o5" cx="20" cy="86" r="3.2" fill="#f0c24b"/>'+
    '<circle class="orn o2" cx="68" cy="86" r="3.2" fill="#fff6d8"/>'+
    '<g class="star"><path d="M43 3l2.9 6 6.6.8-4.9 4.5 1.3 6.5L43 17.6l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z" fill="#f3c845" stroke="#c99a2e" stroke-width="1" stroke-linejoin="round"/></g>'+
   '</svg><span class="xt-bub">聖誕快樂！🎄</span>';
  document.body.appendChild(b);

  var t;
  b.addEventListener('click',function(){
    b.classList.remove('hop');void b.offsetWidth;
    if(!still)b.classList.add('hop');
    b.classList.add('say');clearTimeout(t);t=setTimeout(function(){b.classList.remove('say')},2200);
    if(still)return;
    var marks=['♥','✦','❄','♥','✦'];
    for(var i=0;i<5;i++){
      var s=document.createElement('span');s.className='xt-pop';s.textContent=marks[i];
      s.style.setProperty('--dx',(i*14-28)+'px');s.style.color=['#d64545','#f0c24b','#8fb3d9','#e9848f','#f3c845'][i];
      s.style.animationDelay=(i*60)+'ms';b.appendChild(s);
      setTimeout(function(n){return function(){n.remove()}}(s),1300);
    }
  });
})();
