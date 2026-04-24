// Sticky nav
const nav = document.querySelector('.nav');
const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 16);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    menuBtn.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open'); menuBtn.textContent = '☰';
  }));
}

// Active link
const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
document.querySelectorAll('[data-nav]').forEach(a => {
  if (a.getAttribute('data-nav').toLowerCase() === here) a.classList.add('active');
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { rootMargin: '-40px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Footer year
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();

// ===== CONTACT FORM with CAPTCHA =====
const cf = document.getElementById('contactForm');
if (cf) {
  let a = 0, b = 0;
  const qEl = document.getElementById('capQ');
  const inEl = document.getElementById('capA');
  const reload = document.getElementById('capReload');
  function newCap(){ a = Math.floor(Math.random()*8)+2; b = Math.floor(Math.random()*8)+2; qEl.textContent = `${a} + ${b} = ?`; if(inEl) inEl.value=''; }
  if (qEl) newCap();
  if (reload) reload.addEventListener('click', e => { e.preventDefault(); newCap(); });

  cf.addEventListener('submit', (e) => {
    e.preventDefault();
    if (inEl && parseInt(inEl.value,10) !== a+b) {
      inEl.style.borderColor = '#e57373';
      inEl.focus();
      return;
    }
    const fd = new FormData(cf);
    const subject = encodeURIComponent(`New enquiry from ${fd.get('name')}`);
    const body = encodeURIComponent(
      `Name: ${fd.get('name')}\nPhone: ${fd.get('phone')}\nEmail: ${fd.get('email')}\nCity: ${fd.get('city')}\n\n${fd.get('message')}`
    );
    // Send via WhatsApp + email
    const wa = `https://wa.me/916399915666?text=${encodeURIComponent(`Hi Gayatrii Finserv,\n\nName: ${fd.get('name')}\nPhone: ${fd.get('phone')}\nEmail: ${fd.get('email')}\nCity: ${fd.get('city')}\n\n${fd.get('message')}`)}`;
    window.open(wa, '_blank');
    window.location.href = `mailto:gayatri.finserv@gmail.com?subject=${subject}&body=${body}`;
    cf.reset();
    newCap();
  });
}

// ===== BUILT-IN CALCULATOR (SIP / Lumpsum) =====
(function(){
  const calc = document.getElementById('calc');
  if (!calc) return;
  const tabs = calc.querySelectorAll('.tool-tab');
  const sipFields = document.getElementById('sipFields');
  const lumpFields = document.getElementById('lumpFields');
  let mode = 'sip';

  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    mode = t.dataset.mode;
    if (mode === 'sip') { sipFields.style.display = 'block'; lumpFields.style.display = 'none'; }
    else { sipFields.style.display = 'none'; lumpFields.style.display = 'block'; }
    update();
  }));

  function bind(idR, idV, fmt){
    const r = document.getElementById(idR);
    const v = document.getElementById(idV);
    const sync = () => { v.textContent = fmt(r.value); update(); };
    r.addEventListener('input', sync); sync();
  }
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const yrs = n => n + ' yr' + (n>1?'s':'');
  const pct = n => n + '%';

  bind('sipAmt','sipAmtV', v => inr(v));
  bind('sipYr','sipYrV', v => yrs(v));
  bind('sipRate','sipRateV', v => pct(v));
  bind('lumpAmt','lumpAmtV', v => inr(v));
  bind('lumpYr','lumpYrV', v => yrs(v));
  bind('lumpRate','lumpRateV', v => pct(v));

  function update(){
    let invested=0, future=0;
    if (mode === 'sip') {
      const P = +document.getElementById('sipAmt').value;
      const yr = +document.getElementById('sipYr').value;
      const r = +document.getElementById('sipRate').value / 100 / 12;
      const n = yr * 12;
      future = P * ((Math.pow(1+r, n) - 1) / r) * (1+r);
      invested = P * n;
    } else {
      const P = +document.getElementById('lumpAmt').value;
      const yr = +document.getElementById('lumpYr').value;
      const r = +document.getElementById('lumpRate').value / 100;
      future = P * Math.pow(1+r, yr);
      invested = P;
    }
    const gain = future - invested;
    document.getElementById('rFuture').textContent = inr(Math.round(future));
    document.getElementById('rInvested').textContent = inr(Math.round(invested));
    document.getElementById('rGain').textContent = inr(Math.round(gain));
  }
  update();
})();
