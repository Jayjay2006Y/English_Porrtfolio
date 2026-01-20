(() => {
  const c = document.getElementById('fx');
  if (!c) return;
  const ctx = c.getContext('2d');

  const DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  let w = 0, h = 0;
  const pts = [];

  function resize(){
    w = c.clientWidth; h = c.clientHeight;
    c.width = Math.floor(w * DPR);
    c.height = Math.floor(h * DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }

  function rand(min,max){return Math.random()*(max-min)+min}

  function seed(){
    pts.length = 0;
    const n = Math.floor((w*h)/45000) + 70;
    for (let i=0;i<n;i++){
      pts.push({
        x: rand(0,w), y: rand(0,h),
        vx: rand(-0.25,0.25), vy: rand(-0.25,0.25),
        r: rand(0.8,2.1),
        a: rand(0.12,0.45)
      });
    }
  }

  function draw(){
    ctx.clearRect(0,0,w,h);

    // glow haze
    const g1 = ctx.createRadialGradient(w*0.25, h*0.2, 0, w*0.25, h*0.2, Math.max(w,h)*0.8);
    g1.addColorStop(0, 'rgba(124,92,255,0.18)');
    g1.addColorStop(1, 'rgba(124,92,255,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0,0,w,h);

    const g2 = ctx.createRadialGradient(w*0.85, h*0.15, 0, w*0.85, h*0.15, Math.max(w,h)*0.75);
    g2.addColorStop(0, 'rgba(0,229,255,0.14)');
    g2.addColorStop(1, 'rgba(0,229,255,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0,0,w,h);

    // points + links
    for (const p of pts){
      p.x += p.vx; p.y += p.vy;
      if (p.x < -20) p.x = w+20; if (p.x > w+20) p.x = -20;
      if (p.y < -20) p.y = h+20; if (p.y > h+20) p.y = -20;
    }

    for (let i=0;i<pts.length;i++){
      const a = pts[i];
      for (let j=i+1;j<pts.length;j++){
        const b = pts[j];
        const dx = a.x-b.x, dy = a.y-b.y;
        const d2 = dx*dx+dy*dy;
        if (d2 < 120*120){
          const t = 1 - Math.sqrt(d2)/120;
          ctx.strokeStyle = `rgba(0,229,255,${0.08*t})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y);
          ctx.lineTo(b.x,b.y);
          ctx.stroke();
        }
      }
    }

    for (const p of pts){
      ctx.fillStyle = `rgba(255,255,255,${p.a})`;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {resize(); seed();});
  resize();
  seed();
  draw();
})();
