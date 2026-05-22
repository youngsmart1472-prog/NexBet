// NexBet — interactions
(function(){
  // Loader
  window.addEventListener('load',()=>{
    const l=document.querySelector('.loader-screen');
    if(l){setTimeout(()=>l.classList.add('hide'),500);setTimeout(()=>l.remove(),1200)}
  });

  // Hero slider
  const slides=document.querySelector('.hero-slides');
  if(slides){
    const total=slides.children.length;
    let idx=0;
    const dotsWrap=document.querySelector('.hero-dots');
    if(dotsWrap){
      for(let i=0;i<total;i++){
        const d=document.createElement('span');
        if(i===0)d.classList.add('active');
        d.addEventListener('click',()=>go(i));
        dotsWrap.appendChild(d);
      }
    }
    const dots=dotsWrap?dotsWrap.children:[];
    function go(n){
      idx=(n+total)%total;
      slides.style.transform=`translateX(-${idx*100}%)`;
      [...dots].forEach((d,i)=>d.classList.toggle('active',i===idx));
    }
    document.querySelector('.hero-arrow.next')?.addEventListener('click',()=>go(idx+1));
    document.querySelector('.hero-arrow.prev')?.addEventListener('click',()=>go(idx-1));
    setInterval(()=>go(idx+1),5500);
  }

  // Reveal on scroll
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // Stars
  document.addEventListener('click',e=>{
    const s=e.target.closest('.star');
    if(s)s.classList.toggle('on');
  });

  // Betslip counter
  const fab=document.querySelector('.fab-betslip span');
  let count=parseInt(localStorage.getItem('nb_count')||'0',10);
  if(fab)fab.textContent=count;
  document.addEventListener('click',e=>{
    const odd=e.target.closest('.odd');
    if(odd && !odd.dataset.added){
      odd.dataset.added='1';
      odd.style.borderColor='var(--gold)';
      odd.style.background='rgba(212,175,55,.15)';
      count++;
      localStorage.setItem('nb_count',count);
      if(fab)fab.textContent=count;
      // particle pop
      pop(odd);
    } else if(odd){
      delete odd.dataset.added;
      odd.style.borderColor='';odd.style.background='';
      count=Math.max(0,count-1);
      localStorage.setItem('nb_count',count);
      if(fab)fab.textContent=count;
    }
  });

  function pop(el){
    const r=el.getBoundingClientRect();
    for(let i=0;i<6;i++){
      const s=document.createElement('span');
      s.style.cssText=`position:fixed;left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;width:5px;height:5px;border-radius:50%;background:#d4af37;box-shadow:0 0 8px #d4af37;pointer-events:none;z-index:999;transition:.7s cubic-bezier(.2,.7,.2,1)`;
      document.body.appendChild(s);
      requestAnimationFrame(()=>{
        const ang=Math.random()*Math.PI*2,d=40+Math.random()*40;
        s.style.transform=`translate(${Math.cos(ang)*d}px,${Math.sin(ang)*d}px) scale(0)`;
        s.style.opacity='0';
      });
      setTimeout(()=>s.remove(),750);
    }
  }

  // Betslip page stake calc
  const stake=document.getElementById('stake');
  if(stake){
    const calc=()=>{
      const s=parseFloat(stake.value)||0;
      const totalOdd=parseFloat(document.getElementById('total-odd')?.textContent)||0;
      const pay=document.getElementById('payout');
      if(pay)pay.textContent='₦'+(s*totalOdd).toLocaleString(undefined,{maximumFractionDigits:2});
    };
    stake.addEventListener('input',calc);calc();
  }

  // Gold particles in heroes
  document.querySelectorAll('.gold-particles').forEach(wrap=>{
    for(let i=0;i<14;i++){
      const s=document.createElement('span');
      s.style.left=Math.random()*100+'%';
      s.style.bottom=-Math.random()*40+'px';
      s.style.animationDuration=(3+Math.random()*4)+'s';
      s.style.animationDelay=(Math.random()*5)+'s';
      wrap.appendChild(s);
    }
  });

  // Parallax hero
  const hero=document.querySelector('.hero');
  if(hero){
    window.addEventListener('scroll',()=>{
      const y=Math.min(window.scrollY,300);
      hero.style.transform=`translateY(${y*0.05}px)`;
    },{passive:true});
  }
})();

// Inject premium footer into every page
(function(){
  const mount = document.getElementById('site-footer');
  if(!mount) return;
  mount.outerHTML = `
  <footer class="site-footer">
    <div class="foot-inner">
      <div>
        <div class="foot-brand">
          <span class="brand-logo">N</span>
          <span class="brand-name">NEXBET</span>
        </div>
        <p class="foot-tag">Africa's premium sportsbook for football predictions, live odds and virtual betting. Built for winners. Backed by AI.</p>
        <div class="foot-soc">
          <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
          <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#" aria-label="Telegram"><i class="fa-brands fa-telegram"></i></a>
          <a href="#" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
        </div>
        <div class="foot-pay">
          <span>VISA</span><span>MASTERCARD</span><span>USDT</span><span>BTC</span><span>OPAY</span><span>PAYSTACK</span>
        </div>
      </div>
      <div class="foot-col">
        <h4>Sportsbook</h4>
        <ul>
          <li><a href="live-matches.html"><i class="fa fa-chevron-right"></i>Live Matches</a></li>
          <li><a href="predictions.html"><i class="fa fa-chevron-right"></i>AI Predictions</a></li>
          <li><a href="betslip.html"><i class="fa fa-chevron-right"></i>Bet Slip</a></li>
          <li><a href="leaderboard.html"><i class="fa fa-chevron-right"></i>Leaderboard</a></li>
          <li><a href="live-matches.html"><i class="fa fa-chevron-right"></i>Booking Codes</a></li>
        </ul>
      </div>
      <div class="foot-col">
        <h4>Company</h4>
        <ul>
          <li><a href="about.html"><i class="fa fa-chevron-right"></i>About NexBet</a></li>
          <li><a href="contact.html"><i class="fa fa-chevron-right"></i>Contact Us</a></li>
          <li><a href="menu.html"><i class="fa fa-chevron-right"></i>Menu</a></li>
          <li><a href="#"><i class="fa fa-chevron-right"></i>Press &amp; Media</a></li>
          <li><a href="#"><i class="fa fa-chevron-right"></i>Careers</a></li>
        </ul>
      </div>
      <div class="foot-col">
        <h4>Support</h4>
        <ul>
          <li><a href="#"><i class="fa fa-chevron-right"></i>Help Center</a></li>
          <li><a href="#"><i class="fa fa-chevron-right"></i>24/7 Live Chat</a></li>
          <li><a href="#"><i class="fa fa-chevron-right"></i>Responsible Play</a></li>
          <li><a href="#"><i class="fa fa-chevron-right"></i>Privacy Policy</a></li>
          <li><a href="#"><i class="fa fa-chevron-right"></i>Terms &amp; Conditions</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <div>© ${new Date().getFullYear()} NexBet Holdings — Licensed by the National Lottery Regulatory Commission. All rights reserved.</div>
      <div class="legal">
        <span class="foot-age">18+</span>
        <a href="#">Cookies</a><a href="#">AML</a><a href="#">KYC</a>
      </div>
    </div>
  </footer>`;
})();

// Animated counter
(function(){
  const els=document.querySelectorAll('.counter .cn[data-to]');
  if(!els.length) return;
  const fmt=(n,suf)=>{
    if(suf==='M'||suf==='B'||suf==='K') return n.toFixed(n<10?1:0)+suf;
    return Math.round(n).toLocaleString();
  };
  const animate=(el)=>{
    const to=parseFloat(el.dataset.to);
    const suf=el.dataset.suf||'';
    const pre=el.dataset.pre||'';
    const dur=1400;const start=performance.now();
    const tick=(t)=>{
      const p=Math.min(1,(t-start)/dur);
      const e=1-Math.pow(1-p,3);
      el.textContent=pre+fmt(to*e,suf);
      if(p<1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting){animate(e.target);io.unobserve(e.target)}});
  },{threshold:.4});
  els.forEach(el=>io.observe(el));
})();
