/* 小旅・毛毛旅伴（2027-01-02 敏敏說好）：每篇旅記打開時，左下角有毛毛。
   點一下毛毛：說這趟的小心得（用這篇旅記本來的一句話），再帶你去「下一站」。
   圖是 maomao/maomao.png（3D 毛毛）。不要了：刪掉這個檔案，以及 index.html 裡 <script src="maomao.js"> 那一行就好。 */
(function(){
  var modal=document.getElementById('modal');
  if(!modal||typeof stories==='undefined') return;
  var st=document.createElement('style');
  st.textContent=
    '.mm{position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:25;display:none;border:0;padding:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
    '.mm.show{display:block}'+
    '.mm-face{display:block;width:76px;height:76px;border-radius:50%;border:3px solid #fffdf7;box-shadow:0 8px 18px -8px rgba(0,0,0,.5);animation:mmfloat 3.4s ease-in-out infinite}'+
    '.mm-name{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);background:#fffdf7;color:#5b4a36;font-size:.8rem;font-weight:700;padding:1px 9px;border-radius:99px;box-shadow:0 3px 8px -4px rgba(0,0,0,.4);white-space:nowrap}'+
    '.mm-bub{position:fixed;left:12px;bottom:calc(104px + env(safe-area-inset-bottom));z-index:26;display:none;width:min(320px,calc(100vw - 24px));background:#fffdf7;color:#2b3440;border:1px solid rgba(184,153,106,.6);border-radius:16px;padding:14px 16px 12px;box-shadow:0 12px 28px -12px rgba(0,0,0,.5);text-align:left}'+
    '.mm-bub.show{display:block}'+
    '.mm-bub:after{content:"";position:absolute;left:34px;bottom:-8px;border:8px solid transparent;border-top-color:#fffdf7;border-bottom:0}'+
    '.mm-hd{font-weight:700;font-size:1rem;color:#8a6a45;margin-bottom:6px}'+
    '.mm-say{font-size:1.08rem;line-height:1.65;margin:0 0 12px}'+
    '.mm-next{display:block;width:100%;text-align:left;border:0;border-radius:12px;background:#e7efe4;color:#2f4a36;font-size:1.02rem;font-weight:700;line-height:1.45;padding:10px 12px;cursor:pointer}'+
    '.mm-x{position:absolute;top:4px;right:6px;border:0;background:none;font-size:1.3rem;color:#8a8a80;cursor:pointer;width:36px;height:36px}'+
    '.modal.open .box{padding-bottom:110px}'+
    '@media (max-width:599px){.mm-face{width:62px;height:62px}.mm-bub{bottom:calc(90px + env(safe-area-inset-bottom))}.mm-bub:after{left:28px}}'+
    '@keyframes mmfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}'+
    '@media (prefers-reduced-motion: reduce){.mm-face{animation:none}}'+
    '@media print{.mm,.mm-bub{display:none!important}}';
  document.head.appendChild(st);

  var b=document.createElement('button');
  b.type='button';b.className='mm';b.setAttribute('aria-label','毛毛，小旅的旅伴，點一下聽這趟的小心得');b.title='毛毛・小旅旅伴';
  b.innerHTML='<img class="mm-face" src="maomao/maomao.png?v=1" alt=""><span class="mm-name">毛毛</span>';
  var bub=document.createElement('div');
  bub.className='mm-bub';bub.setAttribute('role','status');bub.setAttribute('aria-live','polite');
  document.body.appendChild(b);document.body.appendChild(bub);

  var real=function(x){return !!(x&&(x.img||x.groups||x.photos)&&x.sum);};
  var cur=null;
  function nextOf(s){
    var list=stories.filter(real),i=list.indexOf(s);
    return list.length>1?list[(i+1)%list.length]:null;
  }
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function hideBub(){bub.classList.remove('show');}
  function sync(){
    if(!modal.classList.contains('open')){b.classList.remove('show');hideBub();cur=null;return;}
    var t=(document.getElementById('m-title')||{}).textContent||'';
    var s=stories.find(function(x){return x.title===t;});
    if(s!==cur){hideBub();cur=s;}
    b.classList.toggle('show',real(s));
  }
  new MutationObserver(sync).observe(modal,{attributes:true,attributeFilter:['class']});
  new MutationObserver(sync).observe(document.getElementById('m-title'),{childList:true,characterData:true,subtree:true});

  b.addEventListener('click',function(e){
    e.stopPropagation();
    if(bub.classList.contains('show')){hideBub();return;}
    if(!cur) return;
    var n=nextOf(cur);
    bub.innerHTML='<button type="button" class="mm-x" aria-label="關閉">×</button>'+
      '<div class="mm-hd">毛毛的小心得</div>'+
      '<p class="mm-say">'+esc(cur.sum)+'</p>'+
      (n?'<button type="button" class="mm-next">下一站：'+esc(n.title)+' →</button>':'');
    bub.classList.add('show');
  });
  bub.addEventListener('click',function(e){
    e.stopPropagation();
    if(e.target.closest('.mm-x')){hideBub();return;}
    if(e.target.closest('.mm-next')&&cur){
      var n=nextOf(cur);if(!n) return;
      hideBub();closeModal();openModal(n);
      var box=modal.querySelector('.box');if(box) box.scrollTop=0;
    }
  });
})();
