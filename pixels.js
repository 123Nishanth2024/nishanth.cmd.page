(() => {
  // Two canvas pixels per cell keep each illustration crisp at half scale.
  const canvas = document.querySelector('.pixel-stage canvas');
  const ctx = canvas.getContext('2d');
  const tabs = [...document.querySelectorAll('.topics button')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const paper = '#f7f2e4', shadow = '#bcb7aa', orange = '#ff6028', amber = '#ffae70';
  const dark = '#191917', brick = '#b53912', glass = '#343431';
  ctx.scale(2,2);
  const r = (x,y,w,h,c) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x),Math.round(y),w,h);
  };
  function box(x,y,w,h,color,cut=1) {
    r(x+cut,y,w-2*cut,h,color);
    r(x,y+cut,w,h-2*cut,color);
  }
  function spark(x,y,c,a=2) {
    r(x-a,y,2*a+1,1,c); r(x,y-a,1,2*a+1,c);
    if(a>2) r(x-1,y-1,3,3,c);
  }
  function phone(t) {
    box(25,4,23,40,shadow,2);
    box(24,3,23,40,paper,2);
    r(26,9,19,27,glass);
    r(33,5,5,1,dark); r(30,5,1,1,dark);
    box(34,38,3,3,shadow);
    r(23,12,1,4,shadow); r(23,18,1,3,shadow);
    const lift = Math.round((1 + Math.sin(t/520)) * 1.6);
    box(31,16-lift,9,10,paper,2);
    box(33,18-lift,5,9,glass);
    r(38,20-lift,2,3,glass); r(31,19,2,4,paper);
    box(29,22,13,10,brick); box(29,21,13,10,orange);
    r(31,22,5,1,amber); r(34,24,3,3,dark); r(35,27,1,2,dark);
  }
  function desktop(t) {
    box(13,10,46,30,shadow,2); box(12,8,46,30,paper,2);
    r(14,14,42,22,glass);
    [15,18,21].forEach(x=>r(x,10,2,2,orange));
    r(15,15,8,20,dark);
    for (let n=0;n<4;n++) r(17,17+n*5,4,2,n===Math.floor(t/950)%4 ? orange : shadow);
    const a = Math.round(Math.sin(t/600)*3);
    [0,1,2].forEach(i=>{
      r(27,19+i*6,24,1,shadow);
      box([42,31,37][i] + (i===1 ? a:0),17+i*6,5,5,orange);
    });
    ctx.save(); ctx.translate(34+a,26);
    for(let i=0;i<9;i++) r(0,i,i+1,1,paper);
    r(0,9,3,2,paper); r(4,8,3,3,paper); r(5,11,3,2,paper);
    ctx.restore();
  }
  function lab(t) {
    for(let i=0;i<5;i++) {
      const a = (t/150+i*4.5)%19;
      const side = (i%2 ? 1 : -1);
      box(35+side*(2+Math.sin(a)+a*.22),18-a,3,3,i%2?orange:paper);
    }
    r(27,11,18,3,paper); r(30,14,3,10,paper); r(39,14,3,10,paper);
    for(let i=0;i<9;i++) {
      r(29-i,23+2*i,14+2*i,2,paper);
      r(32-i,23+2*i,8+2*i,2,i>2?orange:glass);
    }
    r(22,41,28,2,paper);
    for(let i=0;i<8;i++) r(25+i*3,29+Math.sin(t/420+i)*1.5,3,2,orange);
    r(30,36,2,2,amber); r(34,32,2,2,amber);r(40,35,3,2,brick);
  }
  function orbit(t) {
    const satellite = (a) => {
      const x=36+24*Math.cos(a), y=22+6*Math.sin(a)-9*Math.cos(a);
      box(x-2,y-2,5,5,paper);r(x-1,y-1,2,2,shadow);
    };
    const ring = (a) => r(36+24*Math.cos(a),22+6*Math.sin(a)-9*Math.cos(a),2,2,paper);
    const angle = t/1100 % (Math.PI*2);
    for (let i=Math.PI;i<=6.29;i+=.023) ring(i);
    if (angle>=Math.PI) satellite(angle);
    for(let y=-14;y<=14;y++) {
      let half=Math.round(Math.sqrt(211-y*y));
      r(36-half,23+y,2*half+1,1,orange);
      if(y>0) r(37+half-Math.ceil(y*.38),23+y,Math.ceil(y*.38),1,brick);
    }
    r(31,12,6,2,amber);r(28,14,4,2,amber);r(26,16,3,2,amber);
    for(let i=0;i<=Math.PI;i+=.023) ring(i);
    if (angle<Math.PI) satellite(angle);
  }
  function news(t) {
    box(13,12,42,27,shadow,2);
    r(16,13,3,22,glass); box(18,7,39,32,paper,2);
    r(21,10,33,2,dark); r(21,14,33,1,dark);r(21,17,16,12,orange);
    r(23,25,2,2,amber);r(25,23,3,4,amber);r(28,21,2,6,amber);
    r(30,23,2,4,amber);r(32,25,3,2,amber);r(32,19,2,2,paper);
    for(let i=0;i<4;i++) r(40,17+3*i,[14,12,14,9][i],2,glass);
    r(21,31,33,1,shadow);r(21,34,Math.min(33,Math.floor(t/72)%45),2,dark);
  }
  function chip(t) {
    for(let i=0;i<6;i++) {
      const p = 24+i*4;
      r(p,5,2,36,shadow);r(17,p-13,38,2,shadow);
    }
    box(21,8,30,30,paper,2); box(23,10,26,26,glass);
    box(26,13,20,20,orange); r(28,15,12,1,amber);
    r(26,31,20,2,brick);
    r(30,19,2,8,dark);r(40,19,2,8,dark);
    for(let i=0;i<5;i++) r(32+i*2,19+i*2,2,2,dark);
    const k=Math.floor(t/160)%6;
    r(24+k*4,5,2,3,orange);r(44-k*4,38,2,3,orange);
    r(17,11+k*4,4,2,orange);r(51,31-k*4,4,2,orange);
  }
  const frames=[phone,desktop,lab,orbit,news,chip];
  let index=0, lastFrame=-100;
  function draw(t=0) {
    ctx.clearRect(0,0,72,47);
    const pulse = Math.round((Math.sin(t/420)+1)*.9);
    spark(9,13,orange,1+pulse);spark(61,33,orange,3-pulse);
    spark(54,6,paper,1);spark(13,38,paper,pulse);
    [[7,27],[17,5],[55,43],[65,18],[21,43],[62,25]].forEach(([x,y])=>r(x,y,1,1,shadow));
    frames[index](t);
  }
  function loop(time) {
    if (time-lastFrame>75) {draw(time); lastFrame=time;}
    requestAnimationFrame(loop);
  }
  function pick(i, focus) {
    index = (i + tabs.length)%tabs.length;
    tabs.forEach((tab,n) => {
      tab.setAttribute('aria-selected',String(n===index));
      tab.tabIndex=n===index ? 0 : -1;
      panels[n].hidden=n!==index;
    });
    if(focus) tabs[index].focus({preventScroll:true});
    draw(performance.now());
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click',()=>pick(i,false));
    tab.addEventListener('keydown', e=>{
      const keys={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:tabs.length-1};
      if (Object.hasOwn(keys,e.key)) {
        e.preventDefault();
        pick(keys[e.key],true);
      }
    });
  });
  loop(performance.now());
})();
