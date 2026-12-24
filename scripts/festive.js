(() => {
  'use strict';
  const start = Date.UTC(2026,11,1), midnight = Date.UTC(2027,0,1), end = Date.UTC(2027,0,7);
  const anchor = document.querySelector('#globalInfoBar') || document.querySelector('nav');
  if (!anchor || document.getElementById('rsFest') || Date.now()<start || Date.now()>=end) return;
  const panel = document.createElement('section');
  panel.id = 'rsFest';
  panel.setAttribute('aria-label','Seasonal greeting');
  panel.innerHTML = `
    <div class="scene">
      <canvas aria-hidden="true"></canvas>
      <div class="message"><span></span><small>Wishing you a smooth shift.</small></div>
      <div class="timer"><span>New Year 2027 · UTC</span><output aria-live="off"></output></div>
    </div>`;
  anchor.after(panel);
  const get = selector => panel.querySelector(selector);
  const scene=get('.scene'), canvas=get('canvas');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  for(let i=0;i<62;i++){
    const f=document.createElement('i');
    f.className='flake';
    f.style.cssText='left:'+Math.random()*100+'%;width:'+ (1+i%3)+'px;aspect-ratio:1;animation-duration:'+(5+i%8)+'s;animation-delay:-'+Math.random()*15+'s';
    scene.insertBefore(f,get('.message'));
  }
  let phase=0;
  function paint(){
    const w=canvas.width=Math.round(scene.clientWidth/2), h=canvas.height=73;
    const c=canvas.getContext('2d');
    const box=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),a,b)};
    const snow='#ecf8ff', ink='#071336', gold='#ffda65', lights=['#ff5355',gold,'#45e490','#63caff'];
    for(let i=0;i<w;i++){
      const y=51+Math.sin(i/16)*2+Math.cos(i/7)*2;
      box(i,y,1,16,'#92aedb');box(i,y+2,1,16,'#304d84');
      if(i%4===0)box(i,53-i%7,3,10,'#142d5c');
    }
    box(0,60,w,13,'#aecafa');box(0,63,w,7,ink);
    for(let i=0;i<w;i+=12){box(i,62,2,1,gold);box(i+4,70,2,1,'#fff');box(i,66,5,1,'#a8b7db')}
    // Terminal and tower
    for(let i=32;i<w*.53;i+=27){
      const y=48+Math.floor(3*Math.sin(i/25));
      box(i,y,27,13,ink);box(i-1,y-1,29,2,snow);
      for(let j=1;j<26;j+=4){box(i+j,y+3,3,4,j%3?gold:'#f99541');box(i+j,y+9,3,2,'#91bded')}
    }
    const t=Math.floor(w<220?w*.40:w*.56);
    box(t-4,38,9,23,ink);box(t-3,40,4,20,'#9bb2d0');box(t-8,34,17,7,ink);
    for(let i=-6;i<8;i+=4) box(t+i,35,3,3,gold);
    box(t-9,33,19,1,snow);box(t,28,1,5,snow);box(t-1,27,3,2,phase?'#fa3648':'#ffbdbd');
    // Evergreen and ornaments
    const x=w<360?18:24;
    box(x-2,54,5,9,'#592e21');
    for(let k=0;k<3;k++)for(let j=0;j<14;j++){
      const r=Math.floor(j*.8)+k*2,y=23+k*10+j;
      box(x-r,y,r*2+1,3,'#022e34');box(x-r,y,r+2,2,'#078469');
      if(j%4===0){box(x-r,y,4,1,snow);box(x+r-3,y,4,1,snow)}
      if(j%4===2)box(x+Math.floor(r*Math.sin(j+k)),y,2,2,lights[(j+k)%4]);
    }
    box(x-3,21,7,1,gold);box(x-1,19,3,5,gold);
    // Departing aircraft with Santa hat
    if(w>490){
      const a=Math.floor(w*.67);
      c.save();c.translate(a,30);c.rotate(-.33);
      box(-19,-2,36,5,snow);box(17,-1,3,3,snow);box(-19,2,35,2,'#839fd2');
      for(let i=0;i<9;i++){box(-19,-i,7-i*.5,1,'#e73541');box(-2-i,i+2,9-i*.65,1,'#c6defa');box(-2-i,-i,6-i*.5,1,'#bacfee')}
      for(let i=-11;i<14;i+=3)box(i,-1,1,1,ink);
      box(13,-1,4,1,ink);box(-21,-10,3,3,snow);box(-20,-4,9,2,snow);c.restore();
    }
    for(let i=0;i<w;i++){
      const y=Math.floor(2+3*Math.abs(Math.sin(i/26)));
      box(i,y,1,1,ink);
      if(i%10===4){const color=lights[(Math.floor(i/10)+phase)%4];box(i-2,y,5,5,color+'33');box(i-1,y+1,3,3,color);box(i,y+1,1,1,snow)}
    }
  }
  function update(){
    const now=Date.now();
    if(now>=end || now<start){
      clearInterval(clock);observer.disconnect();panel.remove();return;
    }
    const greeting=now>=midnight?'Happy New Year':now<Date.UTC(2026,11,27)?'Seasonal Greetings to All':'Season’s greetings';
    get('.message span').textContent=greeting+'!';
    const s=Math.ceil((midnight-now)/1000);
    get('.timer span').textContent=s>0?'New Year 2027 · UTC':'Welcome aboard';
    get('output').textContent=s>0?[86400,3600,60,1].map((d,i)=>String(Math.floor(s/d)%[100,24,60,60][i]).padStart(2,'0')+'dhms'[i]).join(' '):'2027';
  }
  const observer=new ResizeObserver(paint);
  observer.observe(scene);
  const clock=setInterval(()=>{
    update();
    if(panel.isConnected && !document.hidden && !motion.matches){phase=1-phase;paint()}
  },1000);
  update();paint();
})();
