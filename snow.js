/* 小旅・耶誕飄雪。過完節要拿掉：刪掉這個檔案，以及 index.html 裡 <script src="snow.js"> 那一行就好。 */
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cv=document.createElement('canvas');
  cv.setAttribute('aria-hidden','true');
  cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15';
  document.body.appendChild(cv);
  var ctx=cv.getContext('2d'),W=0,H=0,dpr=1,flakes=[],last=0,raf=0;
  function make(top){
    var r=1.2+Math.random()*2.8;
    return {x:Math.random()*W,y:top?Math.random()*H:-10,r:r,
      vy:0.25+r*0.18+Math.random()*0.25,sway:0.4+Math.random()*0.8,
      ph:Math.random()*6.28,sp:0.006+Math.random()*0.01,a:0.55+Math.random()*0.4};
  }
  function size(){
    dpr=Math.min(window.devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
    cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(80,Math.max(28,W/16)));
    while(flakes.length<n)flakes.push(make(true));flakes.length=n;
  }
  function draw(t){
    raf=requestAnimationFrame(draw);
    var dt=last?Math.min((t-last)/16.7,3):1;last=t;
    ctx.clearRect(0,0,W,H);
    for(var i=0;i<flakes.length;i++){
      var f=flakes[i];f.ph+=f.sp*dt;f.y+=f.vy*dt;f.x+=Math.sin(f.ph)*f.sway*0.5*dt;
      if(f.y>H+10||f.x<-10||f.x>W+10){flakes[i]=make(false);continue;}
      ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.2832);
      ctx.fillStyle='rgba(255,255,255,'+f.a+')';ctx.fill();
      ctx.lineWidth=0.8;ctx.strokeStyle='rgba(150,165,185,'+(f.a*0.45)+')';ctx.stroke();
    }
  }
  addEventListener('resize',size);
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){cancelAnimationFrame(raf);raf=0;}else if(!raf){last=0;raf=requestAnimationFrame(draw);}
  });
  size();raf=requestAnimationFrame(draw);
})();
