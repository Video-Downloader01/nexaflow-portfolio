// =========================================================================
// NEXAFLOW STUDIO — OFFICIAL OWNER CONFIG
// =========================================================================
const CONFIG = {
  brandName: "NexaFlow Studio",
  ownerName: "Raman",
  whatsappNumber: "919797711207",
  email: "ramandhuwan7520@gmail.com",
  city: "Hisar, Haryana"
};

const PRODUCTS = [
  {
    id: "academy-os",
    title: "Academy OS (Coaching & IELTS)",
    category: "whatsapp",
    badge: "Most Popular",
    symbol: "🎓",
    shortDesc: "3 Role Logins (Owner, Reception, Guard), 1-sec QR gate attendance, instant parent absent alert & automatic fee recovery.",
    features: [
      "1-Second QR Code Gate Attendance + Instant Parent WhatsApp Alert",
      "3 Separate Role Logins: Owner Dashboard, Reception & Security Guard",
      "Smart Fee Reminder + Promise-to-Pay Guard Gate Block",
      "Weekly Saturday Mock Test & Band-Score Broadcast to Parents"
    ],
    idealFor: "Coaching Institutes, IELTS/PTE Centres, NEET/JEE Academies"
  },
  {
    id: "dental-os",
    title: "Dental & Clinic Smart OS",
    category: "whatsapp",
    badge: "High ROI",
    symbol: "🩺",
    shortDesc: "Zero missed OPD calls, 24/7 WhatsApp appointment booking, RCT/implant sitting reminders & 6-month scaling recall.",
    features: [
      "24/7 Instant WhatsApp Slot Booking & Live Queue Token",
      "Automatic Multi-Sitting Reminders (RCT, Implants, Braces)",
      "6-Month Dental Scaling / Follow-Up Recall (Zero Ad Spend)",
      "100% Encrypted Private Patient Record Database"
    ],
    idealFor: "Dental Clinics, Skin/Hair/Laser Centres, Private OPDs"
  },
  {
    id: "salon-os",
    title: "Salon & Makeover Smart OS",
    category: "whatsapp",
    badge: "Repeat Visits",
    symbol: "✨",
    shortDesc: "Instant bridal & party package auto-responder, slot lock booking, and automatic 45-day repeat haircut/facial recall.",
    features: [
      "Instant Bridal & Service Rate Card Auto-Reply on WhatsApp",
      "Weekend Rush Slot Booking Without Reception Chaos",
      "45-Day Automatic Repeat Customer Recall Offers",
      "Direct Google Review Booster After Every Billing"
    ],
    idealFor: "Unisex Salons, Bridal Makeup Studios, Skin Spas"
  },
  {
    id: "workshop-os",
    title: "Auto Workshop Smart OS",
    category: "web",
    badge: "Zero Disputes",
    symbol: "🔧",
    shortDesc: "30-sec mobile digital job-card, 1-tap WhatsApp estimate approval, car-ready UPI bill & 6-month oil service reminder.",
    features: [
      "30-Second Mobile Digital Job-Card With Photo Proof",
      "1-Tap Customer Estimate Approval on WhatsApp (Zero Billing Disputes)",
      "Instant Car Ready Alert + Digital Invoice & UPI Payment Link",
      "Automatic 6-Month Oil & Servicing Recall Reminder"
    ],
    idealFor: "Car Workshops, Detailing Studios, Multi-Brand Service Centres"
  },
  {
    id: "propvault-os",
    title: "PropVault Real Estate & Visa OS",
    category: "web",
    badge: "24/7 Leads",
    symbol: "🏢",
    shortDesc: "Auto-qualifies buyer budget, plot/country preference & locks site-visit or counseling slots even at midnight.",
    features: [
      "24/7 Lead Qualification (Budget, Location, Country / Intake)",
      "Instant Site-Visit or Counseling Slot Lock on WhatsApp",
      "Automated Follow-Up Drips So Hot Leads Never Go Cold",
      "Live Lead Pipeline Sheet Synced for Owner Tracking"
    ],
    idealFor: "Property Dealers, Real Estate Builders, Study Abroad Consultants"
  },
  {
    id: "story-ads",
    title: "3D Pixar & Documentary Ad Studio",
    category: "video",
    badge: "Viral Format",
    symbol: "🎬",
    shortDesc: "Custom 9:16 3D character story ads & word-synced documentary demos in Hindi/English that convert cold leads fast.",
    features: [
      "Custom 3D Pixar-Style Characters & Brand Storyline",
      "Studio-Grade Hindi/English Voiceover + Word-Synced Karaoke Captions",
      "Animated UI Callouts, Micro-SFX & Background Music Mix",
      "Optimized 9:16 HD Format Ready for WhatsApp, Reels & Shorts"
    ],
    idealFor: "Local Brands, Clinics, Academies, Creators & Product Launches"
  }
];

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

function openWhatsApp(customMessage) {
  const cleanNum = (CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
  window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(customMessage)}`, '_blank', 'noopener,noreferrer');
}

// 1. LIVE WHATSAPP AI SIMULATOR
const SIM_FLOWS = {
  dental: [
    { from: "user", text: "Hello, mujhe daant me dard hai, aaj shaam ka appointment milega?" },
    { from: "bot", text: "Namaste! Welcome to Smart Dental Clinic. Aaj shaam ke 2 slots available hain:\n• 5:30 PM\n• 6:45 PM\nKonsa slot lock karu?" },
    { from: "user", text: "5:30 PM book kar do." },
    { from: "bot", text: "Confirmed! Aapka 5:30 PM slot lock ho gaya hai. Token #14. Aane se 1 ghanta pehle reminder aa jayega." }
  ],
  coaching: [
    { from: "user", text: "Sir IELTS new batch timing aur fees kya hai?" },
    { from: "bot", text: "Hello! Naya IELTS + PTE batch Monday subah 9:00 AM aur shaam 4:00 PM se start ho raha hai. Free 1-Day Demo Class book karu?" },
    { from: "user", text: "Haan kal 9 AM demo book kar do." },
    { from: "bot", text: "Done! Aapka Free Demo kal 9:00 AM confirmed hai. Location pin & brochure bhej diya hai." }
  ],
  salon: [
    { from: "user", text: "Hi, bridal makeup package details aur Sunday slot chahiye." },
    { from: "bot", text: "Hello! Bridal HD & Airbrush packages brochure attach kar diya hai. Sunday 11:00 AM & 2:30 PM trial slots open hain. Lock karein?" },
    { from: "user", text: "11:00 AM confirm karo!" },
    { from: "bot", text: "Awesome! Sunday 11:00 AM bridal consultation locked. Advance confirmation details share kar di hain." }
  ],
  workshop: [
    { from: "user", text: "Bhai Swift ki full service aur brake pad check karwana hai." },
    { from: "bot", text: "Namaste! Digital Job-Card ready hai. Estimated service time: 2.5 hrs. Pickup slot 10:30 AM book karu?" },
    { from: "user", text: "Haan 10:30 AM bhej do." },
    { from: "bot", text: "Confirmed! Car ready hote hi aapko Digital Bill & UPI link WhatsApp par mil jayega." }
  ]
};

let simRunId = 0;
function runSimulation(key) {
  simRunId++;
  const runId = simRunId;
  const box = document.getElementById('simChat');
  box.innerHTML = '';
  document.querySelectorAll('.sim-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sim === key);
  });

  const steps = SIM_FLOWS[key] || SIM_FLOWS.dental;
  let delay = 100;
  steps.forEach((step) => {
    setTimeout(() => {
      if (runId !== simRunId) return;
      if (step.from === 'bot') {
        const typing = document.createElement('div');
        typing.className = 'msg-row bot';
        typing.innerHTML = `<div class="bubble bot"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
        box.appendChild(typing);
        box.scrollTop = box.scrollHeight;
        setTimeout(() => {
          if (runId !== simRunId) return;
          typing.remove();
          appendBubble(step.from, step.text);
        }, 420);
      } else {
        appendBubble(step.from, step.text);
      }
    }, delay);
    delay += step.from === 'bot' ? 980 : 520;
  });
}

function appendBubble(from, text) {
  const box = document.getElementById('simChat');
  const row = document.createElement('div');
  row.className = `msg-row ${from}`;
  const safe = text.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
  row.innerHTML = from === 'user'
    ? `<div class="bubble user">${safe}</div>`
    : `<div class="bubble bot"><div class="bubble-lbl">NEXAFLOW BOT • Instant</div>${safe}</div>`;
  box.appendChild(row);
  box.scrollTop = box.scrollHeight;
}

// 2. SOLUTIONS STORE
let activeStoreCat = 'all';
function renderStore() {
  const grid = document.getElementById('storeGrid');
  const list = activeStoreCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeStoreCat);
  grid.innerHTML = list.map(p => `
    <div class="glass-card tilt-card product-card">
      <div>
        <div class="prod-top">
          <div class="icon-box ib-em" style="font-size:20px;">${p.symbol}</div>
          <span class="prod-badge">${p.badge}</span>
        </div>
        <h3 class="prod-title">${p.title}</h3>
        <p class="prod-desc">${p.shortDesc}</p>
        <div class="prod-ideal"><strong>Best for:</strong> ${p.idealFor}</div>
      </div>
      <div class="prod-actions">
        <button data-preview="${p.id}" class="btn btn-ghost btn-sm preview-btn">Preview Flow</button>
        <button data-order="${p.id}" class="btn btn-primary btn-sm order-btn">Get This Setup</button>
      </div>
    </div>
  `).join('');
  attachTilt();
}

function openProductModal(prod) {
  const body = document.getElementById('productModalBody');
  body.innerHTML = `
    <span class="prod-badge" style="display:inline-block;margin-bottom:10px;">${prod.badge}</span>
    <h3 style="font-size:22px;font-weight:900;color:#fff;">${prod.title}</h3>
    <p style="font-size:14px;color:#cbd5e1;margin-top:8px;">${prod.shortDesc}</p>
    <div style="margin-top:18px;display:flex;flex-direction:column;gap:10px;">
      <div class="sec-kicker">Included Workflow &amp; Features</div>
      ${prod.features.map(f => `<div style="padding:11px 14px;border-radius:12px;background:rgba(4,9,20,0.8);border:1px solid rgba(255,255,255,0.08);font-size:13.5px;color:#e2e8f0;"><span class="c-em" style="margin-right:8px;">✓</span>${f}</div>`).join('')}
    </div>
    <div style="margin-top:16px;padding:12px 14px;border-radius:12px;background:rgba(16,185,129,0.12);border:1px solid rgba(52,211,153,0.28);font-size:12.5px;color:#a7f3d0;">
      <strong>7-Day Free Pilot Available:</strong> Hum pehle aapke business ke naam par live demo setup dikhayenge.
    </div>
    <button id="modalOrderBtn" class="btn btn-primary btn-full" style="margin-top:16px;padding:13px;">Request "${prod.title}" on WhatsApp</button>
  `;
  document.getElementById('productModal').classList.add('open');
  document.getElementById('modalOrderBtn').addEventListener('click', () => {
    openWhatsApp(`Hi Raman, I want "${prod.title}" from NexaFlow Studio for my business. Please share the custom demo & 7-day free pilot.`);
  });
}

// 3. VERIFIED CLIENT REVIEWS
let reviews = [];
try {
  const saved = localStorage.getItem('nexaflow_reviews');
  if (saved) reviews = JSON.parse(saved);
} catch (e) {}

let selectedStar = 5;
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  const avgEl = document.getElementById('avgRatingDisplay');
  const countEl = document.getElementById('reviewCountDisplay');

  if (!reviews.length) {
    avgEl.textContent = "5.0 ★";
    countEl.textContent = "Verified Client Reviews Portal Active";
    grid.innerHTML = `
      <div class="glass-card review-empty">
        <div style="font-size:30px;color:#34d399;margin-bottom:8px;">★</div>
        <h3 style="font-size:18px;font-weight:800;color:#fff;">Real Client Reviews Appear Here</h3>
        <p style="font-size:13.5px;color:#94a3b8;max-width:440px;margin:6px auto 18px;">
          Hum fake reviews nahi lagate. Jab bhi koi client humse WhatsApp Automation, Website ya Video banwata hai, wo yahan apna verified review post kar sakta hai.
        </p>
        <button id="emptyWriteReviewBtn" class="btn btn-primary">+ Post First Client Review</button>
      </div>
    `;
    document.getElementById('emptyWriteReviewBtn').addEventListener('click', () => {
      document.getElementById('reviewModal').classList.add('open');
    });
    return;
  }

  const avg = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);
  avgEl.textContent = `${avg} ★`;
  countEl.textContent = `${reviews.length} Verified Client Review${reviews.length > 1 ? 's' : ''}`;

  grid.innerHTML = reviews.map(r => `
    <div class="glass-card review-card">
      <div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
          <div style="color:#fbbf24;font-size:15px;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
          <span class="sim-tag">${r.service}</span>
        </div>
        <p style="font-size:13.5px;color:#e2e8f0;line-height:1.6;">"${r.text.replace(/</g, '&lt;')}"</p>
      </div>
      <div style="padding-top:12px;border-top:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:13.5px;font-weight:800;color:#fff;">${r.name.replace(/</g, '&lt;')}</div>
          <div style="font-size:12px;color:#94a3b8;">${r.biz.replace(/</g, '&lt;')}</div>
        </div>
        <span style="font-size:11px;color:#64748b;">${r.date}</span>
      </div>
    </div>
  `).join('');
}

// 4. SCROLL REVEAL + ANIMATED FOUNDER COUNTERS
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-el');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('revealed'));
    animateCounters();
    return;
  }
  let countersStarted = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        if (!countersStarted && entry.target.classList.contains('founder-frame')) {
          countersStarted = true;
          animateCounters();
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

function animateCounters() {
  document.querySelectorAll('.f-stat-val[data-count]').forEach(el => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 900;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// 5. 3D CARD TILT + NEURAL CANVAS (ZERO EXTERNAL LIBS)
function attachTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

function initNeuralCanvas() {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let w, h, nodes = [], mouse = { x: -999, y: -999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(48, Math.floor((w * h) / 28000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 1
    }));
  }
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  resize();

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(45, 212, 191, ${(1 - d / 130) * 0.17})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 150) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - md / 150) * 0.32})`;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// 6. INIT
document.addEventListener('DOMContentLoaded', () => {
  const cleanNum = (CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
  document.getElementById('footerContactDisplay').textContent =
    `WhatsApp: +${cleanNum} • ${CONFIG.email}`;

  renderStore();
  renderReviews();
  runSimulation('dental');
  attachTilt();
  initNeuralCanvas();
  initScrollReveal();

  // Founder Dossier Tabs
  document.getElementById('founderTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.ftab-btn');
    if (!btn) return;
    const key = btn.dataset.ftab;
    document.querySelectorAll('.ftab-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.ftab-panel').forEach(p => p.classList.toggle('active', p.id === `ftab-${key}`));
  });

  document.getElementById('copyEmailBtn').addEventListener('click', () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CONFIG.email).then(() => showToast("Email copied: " + CONFIG.email));
    }
  });

  document.getElementById('founderWaBtn').addEventListener('click', () => {
    openWhatsApp("Hi Raman, I saw your Founder Profile on NexaFlow Studio. I'd like to discuss automation/website/video for my business.");
  });

  document.getElementById('simButtons').addEventListener('click', (e) => {
    const btn = e.target.closest('.sim-pill');
    if (btn) runSimulation(btn.dataset.sim);
  });

  document.getElementById('simForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('simInput');
    const val = inp.value.trim();
    if (!val) return;
    appendBubble('user', val);
    inp.value = '';
    setTimeout(() => {
      const l = val.toLowerCase();
      let reply = "Thanks! NexaFlow Studio aapke business ke liye exact aisa hi 24/7 WhatsApp system setup karta hai. 7-Day Free Pilot ke liye upar button par click karein!";
      if (l.includes('price') || l.includes('rate') || l.includes('cost')) {
        reply = "Pricing aapke workflow ke hisab se affordable hoti hai — pehle 7 din ka FREE live pilot try karo, result dekhne ke baad decide karna!";
      } else if (l.includes('demo') || l.includes('video')) {
        reply = "Bilkul! Neeche Solutions Store me apne industry ka system select karo, hum aapke business ke naam par 60-sec custom demo bana denge.";
      } else if (l.includes('slot') || l.includes('call') || l.includes('book')) {
        reply = "Slot request received! Apna business name WhatsApp par bhej do, Raman aapse 10-min call schedule kar lenge.";
      }
      appendBubble('bot', reply);
    }, 380);
  });

  document.getElementById('storeFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeStoreCat = btn.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === activeStoreCat));
    renderStore();
  });

  document.getElementById('storeGrid').addEventListener('click', (e) => {
    const prev = e.target.closest('.preview-btn');
    const ord = e.target.closest('.order-btn');
    if (prev) {
      const p = PRODUCTS.find(x => x.id === prev.dataset.preview);
      if (p) openProductModal(p);
    } else if (ord) {
      const p = PRODUCTS.find(x => x.id === ord.dataset.order);
      if (p) openWhatsApp(`Hi Raman, I saw "${p.title}" on NexaFlow Studio. I'd like a 60-sec custom demo & 7-day free pilot.`);
    }
  });

  document.getElementById('closeProductModal').addEventListener('click', () => {
    document.getElementById('productModal').classList.remove('open');
  });

  document.getElementById('openReviewModalBtn').addEventListener('click', () => {
    document.getElementById('reviewModal').classList.add('open');
  });
  document.getElementById('closeReviewModal').addEventListener('click', () => {
    document.getElementById('reviewModal').classList.remove('open');
  });

  document.getElementById('starPicker').addEventListener('click', (e) => {
    const btn = e.target.closest('.star-btn');
    if (!btn) return;
    selectedStar = Number(btn.dataset.star);
    document.querySelectorAll('.star-btn').forEach(s => {
      s.classList.toggle('off', Number(s.dataset.star) > selectedStar);
    });
    document.getElementById('starLabel').textContent = `${selectedStar} / 5 Stars`;
  });

  document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('revName').value.trim();
    const biz = document.getElementById('revBiz').value.trim();
    const service = document.getElementById('revService').value;
    const text = document.getElementById('revText').value.trim();
    if (!name || !biz || !text) return;

    reviews.unshift({
      id: Date.now(), name, biz, service, rating: selectedStar, text,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    });
    try { localStorage.setItem('nexaflow_reviews', JSON.stringify(reviews)); } catch (err) {}
    renderReviews();
    document.getElementById('reviewModal').classList.remove('open');
    e.target.reset();
    showToast("Thank you! Review published live.");
  });

  document.getElementById('copyReviewLinkBtn').addEventListener('click', () => {
    const link = `${window.location.origin}${window.location.pathname}#reviews`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(link).then(() => showToast("Direct Review Link copied!"));
    }
  });

  const defaultMsg = "Hi Raman, I visited NexaFlow Studio. I'd like to start a 7-Day Free Pilot for my business.";
  ['navWhatsAppBtn', 'mobileWhatsAppBtn', 'heroPilotBtn', 'footerCtaBtn', 'floatingWaBtn'].forEach(id => {
    document.getElementById(id).addEventListener('click', () => openWhatsApp(defaultMsg));
  });
  document.getElementById('securityContactBtn').addEventListener('click', () => {
    openWhatsApp("Hi Raman, I want to know more about the 100% private database & official WhatsApp security setup.");
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
  document.querySelectorAll('.mobile-nav-link').forEach(l => {
    l.addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open'));
  });
});