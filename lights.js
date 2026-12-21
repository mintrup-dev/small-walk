/* 小旅・耶誕燈串（掛在上方選單下緣）。過完節要拿掉：刪掉這個檔案，以及 index.html 裡 <script src="lights.js"> 那一行就好。 */
(function(){
  var nav=document.querySelector('nav');if(!nav)return;
  var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st=document.createElement('style');
  st.textContent='.xl{position:absolute;left:0;right:0;top:100%;height:30px;pointer-events:none;overflow:visible}'+
    '.xl svg{display:block;width:100%;height:30px;overflow:visible}'+
    '.xl .b{animation:xlt 2s ease-in-out infinite}'+
    '@keyframes xlt{0%,100%{opacity:1}40%,60%{opacity:.12}}'+
    '@media (prefers-reduced-motion: reduce){.xl .b{animation:none}}';
  document.head.appendChild(st);
  var box=document.createElement('div');box.className='xl';box.setAttribute('aria-hidden','true');nav.appendChild(box);
  var C=['#d64545','#2f8a57','#e0aa2e','#fff1bf'],NS='http://www.w3.org/2000/svg';
  function q(a,c,b,t){return (1-t)*(1-t)*a+2*(1-t)*t*c+t*t*b;}
  function draw(){
    var W=box.clientWidth||innerWidth,sw=W<600?80:110,n=Math.ceil(W/sw),k=0;
    var svg=document.createElementNS(NS,'svg'),d='';
    svg.setAttribute('viewBox','0 0 '+W+' 30');svg.setAttribute('preserveAspectRatio','none');
    var bulbs=[];
    for(var i=0;i<n;i++){
      var x0=i*sw,x1=x0+sw,cx=x0+sw/2,y0=1,cy=15;
      d+='M'+x0+' '+y0+' Q'+cx+' '+cy+' '+x1+' '+y0+' ';
      [0.2,0.5,0.8].forEach(function(t){bulbs.push([q(x0,cx,x1,t),q(y0,cy,y0,t)]);});
    }
    var p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');
    p.setAttribute('stroke','rgba(70,60,45,.55)');p.setAttribute('stroke-width','1');svg.appendChild(p);
    bulbs.forEach(function(b){
      var col=C[k%4],g=document.createElementNS(NS,'g');k++;
      g.setAttribute('transform','translate('+b[0].toFixed(1)+' '+b[1].toFixed(1)+')');
      var cap=document.createElementNS(NS,'rect');cap.setAttribute('x','-1.6');cap.setAttribute('y','0');cap.setAttribute('width','3.2');cap.setAttribute('height','2.6');cap.setAttribute('fill','#6b5b45');
      var glow=document.createElementNS(NS,'circle');glow.setAttribute('cx','0');glow.setAttribute('cy','7');glow.setAttribute('r','9');glow.setAttribute('fill',col);glow.setAttribute('opacity','.2');var glow2=document.createElementNS(NS,'circle');glow2.setAttribute('cx','0');glow2.setAttribute('cy','7');glow2.setAttribute('r','5.5');glow2.setAttribute('fill',col);glow2.setAttribute('opacity','.4');
      var bulb=document.createElementNS(NS,'ellipse');bulb.setAttribute('cx','0');bulb.setAttribute('cy','7');bulb.setAttribute('rx','3');bulb.setAttribute('ry','4.6');bulb.setAttribute('fill',col);
      if(col==='#fff1bf'){bulb.setAttribute('stroke','#d9b85c');bulb.setAttribute('stroke-width','.6');}
      var lit=document.createElementNS(NS,'g');lit.setAttribute('class','b');
      if(!still){lit.style.animationDuration=(1.6+Math.random()*1.4).toFixed(2)+'s';lit.style.animationDelay=(-Math.random()*3).toFixed(2)+'s';}
      lit.appendChild(glow);lit.appendChild(glow2);lit.appendChild(bulb);g.appendChild(cap);g.appendChild(lit);svg.appendChild(g);
    });
    box.innerHTML='';box.appendChild(svg);
  }
  var tm;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(draw,150);});
  draw();
})();
