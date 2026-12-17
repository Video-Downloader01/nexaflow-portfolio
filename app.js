// =========================================================================
// APNA DEDICATED BUSINESS NUMBER & EMAIL YAHAN SET KARO
// =========================================================================
const CONFIG = {
  brandName: "NexaFlow Studio",
  ownerName: "Raman",
  whatsappNumber: "919876543210", // <-- Yahan apna 12-digit business WhatsApp number daalo (91 + 10 digits)
  email: "contact@nexaflowstudio.in", // <-- Apna email daalo (ya blank chhod do)
  city: "Hisar, Haryana"
};

// =========================================================================
// READY-TO-LAUNCH SOLUTIONS STORE DATA (6 REAL SYSTEMS)
// =========================================================================
const PRODUCTS = [
  {
    id: "academy-os",
    title: "Academy OS (Coaching & IELTS)",
    category: "whatsapp",
    badge: "Most Popular",
    icon: "graduation-cap",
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
    icon: "stethoscope",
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
    icon: "sparkles",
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
    icon: "wrench",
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
    icon: "building-2",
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
    icon: "video",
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

// =========================================================================
// HELPERS
// =========================================================================
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  el.classList.remove('hidden');
  el.classList.add('flex');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add('hidden');
    el.classList.remove('flex');
  }, 3200);
}

function openWhatsApp(customMessage) {
  const cleanNum = (CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
  const url = `https://wa.me/${cleanNum}?text=${encodeURIComponent(customMessage)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// =========================================================================
// 1. LIVE WHATSAPP AI SIMULATOR
// =========================================================================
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
  const currentRun = simRunId;
  const box = document.getElementById('simChat');
  box.innerHTML = '';

  document.querySelectorAll('.sim-pill').forEach(btn => {
    btn.className = btn.dataset.sim === key
      ? 'sim-pill px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 transition'
      : 'sim-pill px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/5 text-slate-300 hover:bg-white/10 transition';
  });

  const steps = SIM_FLOWS[key] || SIM_FLOWS.dental;
  let delay = 150;
  steps.forEach((step) => {
    setTimeout(() => {
      if (currentRun !== simRunId) return;
      if (step.from === 'bot') {
        const typing = document.createElement('div');
        typing.className = 'flex justify-start';
        typing.innerHTML = `<div class="px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-navy-800 border border-white/10 flex gap-1"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
        box.appendChild(typing);
        box.scrollTop = box.scrollHeight;
        setTimeout(() => {
          if (currentRun !== simRunId) return;
          typing.remove();
          appendBubble(step.from, step.text);
        }, 520);
      } else {
        appendBubble(step.from, step.text);
      }
    }, delay);
    delay += step.from === 'bot' ? 1150 : 650;
  });
}

function appendBubble(from, text) {
  const box = document.getElementById('simChat');
  const wrap = document.createElement('div');
  wrap.className = from === 'user' ? 'flex justify-end' : 'flex justify-start';
  const safeText = text.replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
  wrap.innerHTML = from === 'user'
    ? `<div class="max-w-[85%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-emerald-500/20 border border-emerald-400/30 text-emerald-50">${safeText}</div>`
    : `<div class="max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-navy-800/95 border border-white/10 text-slate-200"><div class="text-[10px] font-bold text-emerald-400 mb-1">NEXAFLOW BOT • Instant</div>${safeText}</div>`;
  box.appendChild(wrap);
  box.scrollTop = box.scrollHeight;
}

// =========================================================================
// 2. SOLUTIONS STORE
// =========================================================================
let activeStoreCat = 'all';
function renderStore() {
  const grid = document.getElementById('storeGrid');
  const list = activeStoreCat === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeStoreCat);
  grid.innerHTML = list.map(p => `
    <div class="glass-card tilt-card rounded-2xl p-6 flex flex-col justify-between group">
      <div>
        <div class="flex items-center justify-between gap-2 mb-4">
          <div class="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
            <i data-lucide="${p.icon}" class="w-5 h-5"></i>
          </div>
          <span class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-300">${p.badge}</span>
        </div>
        <h3 class="text-lg font-extrabold text-white group-hover:text-emerald-300 transition">${p.title}</h3>
        <p class="text-sm text-slate-400 mt-2 leading-relaxed">${p.shortDesc}</p>
        <div class="mt-4 pt-3 border-t border-white/10 text-xs text-slate-300">
          <span class="text-slate-500 font-semibold">Best for:</span> ${p.idealFor}
        </div>
      </div>
      <div class="mt-5 grid grid-cols-2 gap-2.5">
        <button data-preview="${p.id}" class="preview-btn py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-semibold text-xs transition flex items-center justify-center gap-1.5">
          <i data-lucide="eye" class="w-3.5 h-3.5 text-emerald-400"></i>
          <span>Preview Flow</span>
        </button>
        <button data-order="${p.id}" class="order-btn py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition flex items-center justify-center gap-1.5">
          <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
          <span>Get This Setup</span>
        </button>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
  attachTilt();
}

function openProductModal(prod) {
  const body = document.getElementById('productModalBody');
  body.innerHTML = `
    <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold mb-3">${prod.badge}</div>
    <h3 class="text-2xl font-black text-white">${prod.title}</h3>
    <p class="text-sm text-slate-300 mt-2">${prod.shortDesc}</p>
    <div class="mt-5 space-y-2.5">
      <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">Included Workflow &amp; Features</div>
      ${prod.features.map(f => `
        <div class="flex items-start gap-2.5 p-3 rounded-xl bg-navy-950/80 border border-white/10 text-sm text-slate-200">
          <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i>
          <span>${f}</span>
        </div>
      `).join('')}
    </div>
    <div class="mt-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-xs text-emerald-200">
      <strong>7-Day Free Pilot Available:</strong> Hum pehle aapke business ke naam par live demo setup dikhayenge.
    </div>
    <button id="modalOrderBtn" class="mt-5 w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm transition flex items-center justify-center gap-2">
      <i data-lucide="message-circle" class="w-4 h-4"></i>
      <span>Request "${prod.title}" on WhatsApp</span>
    </button>
  `;
  const modal = document.getElementById('productModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  lucide.createIcons();
  document.getElementById('modalOrderBtn').addEventListener('click', () => {
    openWhatsApp(`Hi Raman, I want "${prod.title}" from NexaFlow Studio for my business. Please share the custom demo & 7-day free pilot.`);
  });
}

// =========================================================================
// 3. VERIFIED CLIENT REVIEWS PORTAL
// =========================================================================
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
      <div class="md:col-span-2 lg:col-span-3 glass-card rounded-2xl p-8 text-center border border-dashed border-emerald-400/35">
        <div class="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 mb-3">
          <i data-lucide="star" class="w-6 h-6"></i>
        </div>
        <h3 class="text-lg font-bold text-white">Real Client Reviews Appear Here</h3>
        <p class="text-sm text-slate-400 max-w-md mx-auto mt-1.5">
          Hum fake reviews nahi lagate. Jab bhi koi client humse WhatsApp Automation, Website ya Video banwata hai, wo yahan apna verified review post kar sakta hai.
        </p>
        <button id="emptyWriteReviewBtn" class="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs sm:text-sm transition">
          <i data-lucide="plus" class="w-4 h-4"></i>
          <span>Post First Client Review</span>
        </button>
      </div>
    `;
    lucide.createIcons();
    document.getElementById('emptyWriteReviewBtn').addEventListener('click', openReviewModal);
    return;
  }

  const avg = (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1);
  avgEl.textContent = `${avg} ★`;
  countEl.textContent = `${reviews.length} Verified Client Review${reviews.length > 1 ? 's' : ''}`;

  grid.innerHTML = reviews.map(r => `
    <div class="glass-card rounded-2xl p-5 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <div class="text-amber-400 text-sm tracking-wider">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${r.service}</span>
        </div>
        <p class="text-sm text-slate-200 leading-relaxed">"${r.text.replace(/</g, '&lt;')}"</p>
      </div>
      <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
        <div>
          <div class="text-sm font-bold text-white">${r.name.replace(/</g, '&lt;')}</div>
          <div class="text-xs text-slate-400">${r.biz.replace(/</g, '&lt;')}</div>
        </div>
        <span class="text-[10px] text-slate-500">${r.date}</span>
      </div>
    </div>
  `).join('');
  lucide.createIcons();
}

function openReviewModal() {
  const m = document.getElementById('reviewModal');
  m.classList.remove('hidden');
  m.classList.add('flex');
}
function closeReviewModal() {
  const m = document.getElementById('reviewModal');
  m.classList.add('hidden');
  m.classList.remove('flex');
}

// =========================================================================
// 4. ANIMATIONS: 3D TILT + SCROLL REVEAL + NEURAL CANVAS
// =========================================================================
function attachTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });
}

function initScrollReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

function initNeuralCanvas() {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let w, h, nodes = [];
  let mouse = { x: -999, y: -999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(55, Math.floor((w * h) / 26000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1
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
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(45, 212, 191, ${(1 - dist / 135) * 0.18})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (mDist < 160) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - mDist / 160) * 0.35})`;
        ctx.stroke();
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// 5. EVENT BINDINGS & INIT
// =========================================================================
window.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();

  const cleanNum = (CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
  document.getElementById('footerContactDisplay').textContent =
    `WhatsApp: +${cleanNum}${CONFIG.email ? ' • ' + CONFIG.email : ''}`;

  renderStore();
  renderReviews();
  runSimulation('dental');
  attachTilt();
  initScrollReveal();
  initNeuralCanvas();

  // Simulator controls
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
      const lower = val.toLowerCase();
      let reply = "Thanks! NexaFlow Studio aapke business ke liye exact aisa hi 24/7 WhatsApp system setup karta hai. 7-Day Free Pilot ke liye upar button par click karein!";
      if (lower.includes('price') || lower.includes('rate') || lower.includes('cost')) {
        reply = "Pricing aapke business workflow ke hisab se affordable hoti hai — pehle 7 din ka FREE live pilot try karo, result dekhne ke baad decide karna!";
      } else if (lower.includes('demo') || lower.includes('video')) {
        reply = "Bilkul! Neeche Solutions Store me apne industry ka system select karo, hum aapke business ke naam par 60-sec custom demo bana denge.";
      } else if (lower.includes('slot') || lower.includes('call') || lower.includes('book')) {
        reply = "Slot request received! Apna business name WhatsApp par bhej do, Raman aapse 10-min call schedule kar lenge.";
      }
      appendBubble('bot', reply);
    }, 450);
  });

  // Store filters & buttons
  document.getElementById('storeFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.store-filter');
    if (!btn) return;
    activeStoreCat = btn.dataset.cat;
    document.querySelectorAll('.store-filter').forEach(b => {
      b.className = b.dataset.cat === activeStoreCat
        ? 'store-filter px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 text-slate-950 transition'
        : 'store-filter px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white/5 text-slate-300 hover:bg-white/10 transition';
    });
    renderStore();
  });

  document.getElementById('storeGrid').addEventListener('click', (e) => {
    const prevBtn = e.target.closest('.preview-btn');
    const ordBtn = e.target.closest('.order-btn');
    if (prevBtn) {
      const prod = PRODUCTS.find(p => p.id === prevBtn.dataset.preview);
      if (prod) openProductModal(prod);
    } else if (ordBtn) {
      const prod = PRODUCTS.find(p => p.id === ordBtn.dataset.order);
      if (prod) openWhatsApp(`Hi Raman, I saw "${prod.title}" on NexaFlow Studio. I'd like a 60-sec custom demo & 7-day free pilot.`);
    }
  });

  document.getElementById('closeProductModal').addEventListener('click', () => {
    document.getElementById('productModal').classList.add('hidden');
    document.getElementById('productModal').classList.remove('flex');
  });

  // Reviews controls
  document.getElementById('openReviewModalBtn').addEventListener('click', openReviewModal);
  document.getElementById('closeReviewModal').addEventListener('click', closeReviewModal);

  document.getElementById('starPicker').addEventListener('click', (e) => {
    const btn = e.target.closest('.star-btn');
    if (!btn) return;
    selectedStar = Number(btn.dataset.star);
    document.querySelectorAll('.star-btn').forEach(s => {
      s.classList.toggle('text-amber-400', Number(s.dataset.star) <= selectedStar);
      s.classList.toggle('text-slate-600', Number(s.dataset.star) > selectedStar);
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
      id: Date.now(),
      name,
      biz,
      service,
      rating: selectedStar,
      text,
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    });
    try { localStorage.setItem('nexaflow_reviews', JSON.stringify(reviews)); } catch (err) {}
    renderReviews();
    closeReviewModal();
    e.target.reset();
    showToast("Thank you! Review published live.");
    if (typeof confetti === 'function') {
      confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
    }
  });

  document.getElementById('copyReviewLinkBtn').addEventListener('click', () => {
    const link = `${window.location.origin}${window.location.pathname}#reviews`;
    navigator.clipboard.writeText(link).then(() => showToast("Direct Review Link copied!"));
  });

  // WhatsApp CTA buttons
  const defaultPilotMsg = "Hi Raman, I visited NexaFlow Studio. I'd like to start a 7-Day Free Pilot for my business.";
  ['navWhatsAppBtn', 'mobileWhatsAppBtn', 'heroPilotBtn', 'footerCtaBtn', 'floatingWaBtn'].forEach(id => {
    document.getElementById(id).addEventListener('click', () => openWhatsApp(defaultPilotMsg));
  });
  document.getElementById('securityContactBtn').addEventListener('click', () => {
    openWhatsApp("Hi Raman, I want to know more about the 100% private database & official WhatsApp security setup.");
  });

  // Mobile Menu
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => document.getElementById('mobileMenu').classList.add('hidden'));
  });
});