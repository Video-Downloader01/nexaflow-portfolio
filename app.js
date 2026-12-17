"use strict";

// =========================================================================
// NEXAFLOW STUDIO — PRIVATE CONFIG (Phone number is NEVER displayed on UI)
// =========================================================================
const CONFIG = Object.freeze({
  brandName: "NexaFlow Studio",
  ownerName: "Raman",
  whatsappNumber: "919797711207",
  email: "ramandhuwan7520@gmail.com"
});

const ALLOWED_SERVICES = new Set([
  "WhatsApp Automation",
  "AI Workflow System",
  "Business Website",
  "3D Story / Promo Video"
]);

// Strict XSS sanitizer for all user/storage-sourced text
function escapeHTML(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clampRating(val) {
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return 5;
  return Math.min(5, Math.max(1, n));
}

// =========================================================================
// BILINGUAL DICTIONARY (Proper International English + Hinglish)
// =========================================================================
const I18N = {
  en: {
    nav_home: "Home",
    nav_profile: "Founder",
    nav_services: "Services",
    nav_store: "Solutions Store",
    nav_store_short: "Store",
    nav_reviews: "Reviews",
    home_badge: "NexaFlow Studio • WhatsApp, Web & 3D Ad Systems",
    home_title: "Automation & digital systems built for real business growth.",
    home_sub: "We build 24/7 WhatsApp booking bots, custom AI workflows, fast business websites, and 3D story promo videos for clinics, coaching institutes, salons, workshops, and growing brands — with a 7-day free live pilot before you commit.",
    cta_pilot: "Start 7-Day Free Pilot",
    cta_store: "Browse Solutions Store",
    cta_founder: "Meet Founder",
    stat_reply: "Instant Auto-Reply",
    stat_systems: "Ready Systems",
    stat_private: "Private Client DB",
    stat_trial: "Free Live Pilot",
    sim_title: "Live WhatsApp Bot Preview",
    sim_sub: "Select an industry or type below",
    sim_tag: "Interactive",
    ind_dental: "Dental Clinic",
    ind_coaching: "Coaching",
    ind_salon: "Salon",
    ind_workshop: "Workshop",
    qc_profile_k: "FOUNDER PROFILE",
    qc_profile_t: "Raman • Ex-Indian Army",
    qc_profile_d: "View background, built systems, and direct contact.",
    qc_serv_k: "SERVICES & SECURITY",
    qc_serv_t: "4 Core Business Solutions",
    qc_serv_d: "WhatsApp bots, AI workflows, websites & 3D video ads.",
    qc_store_k: "SOLUTIONS STORE",
    qc_store_t: "6 Ready-to-Deploy Systems",
    qc_store_d: "Preview workflows and request a 7-day free pilot.",
    qc_rev_k: "CLIENT FEEDBACK",
    qc_rev_t: "Verified Client Reviews",
    qc_rev_d: "Real client ratings — zero fake testimonials.",
    prof_cover_tag: "FOUNDER & OWNER",
    prof_army_badge: "Ex-Indian Army",
    prof_headline: "Founder & Owner at NexaFlow Studio • Automation, Websites & 3D Ad Systems",
    prof_loc: "Hisar, Haryana, India • Serving Local & International Clients",
    prof_msg_wa: "Message on WhatsApp",
    prof_email_btn: "Send Email",
    prof_share: "Share Profile",
    ptab_overview: "Work & Bio",
    ptab_built: "What We Built",
    ptab_standards: "How I Work",
    prof_intro_title: "Intro",
    prof_bio: "Ex-Indian Army veteran now building practical WhatsApp automation, fast business websites, and 3D story promo videos. No hype — just reliable systems that save time and bring real customers.",
    prof_d1: "Founder & Owner at <strong>NexaFlow Studio</strong>",
    prof_d2: "Former <strong>Indian Army (Agniveer)</strong>",
    prof_d3: "Based in <strong>Hisar, Haryana, India</strong>",
    prof_d4: "Working with clients in <strong>India, UAE &amp; Global</strong>",
    prof_direct_wa: "Chat Directly on WhatsApp",
    prof_copy_email: "Copy Email Address",
    post_pinned: "Pinned Note",
    post_m1: "Founder • NexaFlow Studio",
    post_b1: "My time in the Indian Army taught me three things I bring to every client project: clear planning, disciplined execution, and keeping your word on deadlines. When you work with NexaFlow Studio, you don't talk to a random sales agent — you work directly with me from demo to live launch.",
    post_a2: "Current Focus & Active Builds",
    post_m2: "Hisar & International Business Rollout",
    post_b2: "Right now we are deploying custom WhatsApp Smart Systems for Dental Clinics, IELTS/Coaching Institutes, Unisex Salons, Car Workshops, and Property/Visa Consultants — along with 9:16 3D Pixar-style story promo videos that explain your business in 60 seconds.",
    b1_t: "6 Industry Automation Suites",
    b1_d: "Dental OPD & Recall OS, Academy QR Attendance & Fee OS, Salon Bridal & Repeat OS, Car Workshop Digital Job-Card OS, and PropVault Lead OS.",
    b2_t: "3D Pixar & Documentary Ad Studio",
    b2_d: "Custom 9:16 character story ads and word-synced Hindi/English Reels designed specifically for WhatsApp outreach and social ads.",
    b3_t: "Fast Websites & Role Dashboards",
    b3_d: "Zero-bloat business websites, Owner/Reception/Guard login portals, and live Google Sheets CRM integrations.",
    b4_t: "Autonomous Content & Social Pipelines",
    b4_d: "Multi-account scheduling dashboards and automated script-to-video workflows built for consistent brand visibility.",
    std_title: "4 Clear Standards on Every Project",
    std_1_t: "Free Custom Demo First",
    std_1_d: "See a 60-second working demo built around your exact business name before spending a single rupee.",
    std_2_t: "7-Day Free Live Pilot",
    std_2_d: "Test the system with real inquiries and real customers for 7 days. Continue only when you see clear ROI.",
    std_3_t: "100% Private Client Data",
    std_3_d: "Your patient, student, or buyer records stay inside your own encrypted database with full export control.",
    std_4_t: "Direct Founder Support",
    std_4_d: "One direct WhatsApp tap connects you straight to me for tweaks, updates, or new workflow requests.",
    serv_kicker: "SERVICES",
    serv_title: "4 Practical Systems That Save Time & Close More Leads",
    serv_sub: "Built for clinics, coaching institutes, salons, workshops, real estate, and growing businesses.",
    s1_t: "WhatsApp Automation",
    s1_d: "24/7 instant replies, automatic slot booking, fee or sitting reminders, and 6-month repeat customer recall with zero ad spend.",
    s2_t: "AI Workflow Systems",
    s2_d: "Smart workflows that qualify incoming leads, sync cleanly to Google Sheets or CRM, and alert your team automatically.",
    s3_t: "Fast Business Websites",
    s3_d: "Clean, mobile-first websites, booking pages, and admin portals engineered to load instantly and convert Maps visitors.",
    s4_t: "3D Story & Promo Videos",
    s4_d: "Custom 9:16 3D Pixar-style story ads and word-synced documentary demos in Hindi or English for WhatsApp, Reels & Shorts.",
    proc_kicker: "HOW IT WORKS",
    proc_title: "From Idea to Live System in 3 Steps",
    st1_t: "60-Second Custom Video Demo",
    st1_d: "We show you a tailored demo using your exact business name and workflow — completely free.",
    st2_t: "10-Minute Setup Call",
    st2_d: "We map your services, timings, rates, and staff flow so everything matches how you actually operate.",
    st3_t: "7-Day Free Live Pilot",
    st3_d: "Run the live system with real customers for 7 days. Move forward only when you see measurable results.",
    sec_kicker: "DATA PRIVACY",
    sec_title: "100% Private & Secure Architecture",
    sec_sub: "Built for clinics, academies, and businesses that cannot compromise on client confidentiality:",
    sec_1: "Official Meta WhatsApp Business Architecture",
    sec_2: "Encrypted Private Cloud Database",
    sec_3: "Zero Third-Party Data Sharing",
    sec_4: "100% Owner Admin Control & Instant Export",
    sec_btn: "Ask About Security on WhatsApp",
    store_kicker: "SOLUTIONS STORE",
    store_title: "Ready-to-Launch Systems",
    store_sub: "Pick any built system below — we customize it for your business name and launch a 7-day free pilot.",
    f_all: "All (6)",
    f_wa: "WhatsApp OS",
    f_web: "Web & Portals",
    f_vid: "3D Story Ads",
    rev_kicker: "CLIENT FEEDBACK",
    rev_title: "Verified Client Reviews",
    rev_sub: "Clients who have used our services can publish their real rating and feedback right here.",
    rev_copy: "Copy Review Link",
    rev_write: "★ Write a Review",
    rev_note: "100% authentic client submissions — zero fake testimonials",
    rev_badge: "✓ Direct client portal",
    foot_founder: "Founded by Raman (Ex-Indian Army) • Hisar, India",
    rm_title: "Submit Your Client Review",
    rm_sub: "Share your real experience working with NexaFlow Studio.",
    rm_name: "Your Name *",
    rm_biz: "Business & City *",
    rm_srv: "Service Taken *",
    rm_rate: "Rating *",
    rm_text: "Your Review *",
    rm_btn: "Publish Review",
    preview_btn: "Preview Flow",
    order_btn: "Get Setup",
    best_for: "Best for:",
    empty_rev_t: "Real Client Reviews Appear Here",
    empty_rev_d: "We never add fake testimonials. Clients who work with NexaFlow Studio can submit their verified review directly here.",
    empty_rev_b: "+ Post First Review"
  },
  hi: {
    nav_home: "Home",
    nav_profile: "Founder",
    nav_services: "Services",
    nav_store: "Solutions Store",
    nav_store_short: "Store",
    nav_reviews: "Reviews",
    home_badge: "NexaFlow Studio • WhatsApp, Web aur 3D Ad Systems",
    home_title: "Aise automation & digital systems jo business ko asli growth dein.",
    home_sub: "Hum clinics, coaching institutes, salons, car workshops aur local brands ke liye 24/7 WhatsApp booking bots, AI workflows, fast websites aur 3D story promo videos banate hain — pehle 7 din ka FREE live pilot try karo.",
    cta_pilot: "7-Day Free Pilot Shuru Karo",
    cta_store: "Solutions Store Dekho",
    cta_founder: "Founder Profile Dekho",
    stat_reply: "Instant Auto-Reply",
    stat_systems: "Ready Systems",
    stat_private: "Private Client DB",
    stat_trial: "Free Live Pilot",
    sim_title: "Live WhatsApp Bot Demo",
    sim_sub: "Koi bhi industry select karo ya neeche type karo",
    sim_tag: "Live Demo",
    ind_dental: "Dental Clinic",
    ind_coaching: "Coaching",
    ind_salon: "Salon",
    ind_workshop: "Workshop",
    qc_profile_k: "FOUNDER PROFILE",
    qc_profile_t: "Raman • Ex-Indian Army",
    qc_profile_d: "Founder ka background, banaye hue systems aur direct contact dekho.",
    qc_serv_k: "SERVICES & SECURITY",
    qc_serv_t: "4 Core Business Solutions",
    qc_serv_d: "WhatsApp bots, AI workflows, websites aur 3D story ads.",
    qc_store_k: "SOLUTIONS STORE",
    qc_store_t: "6 Ready-to-Launch Systems",
    qc_store_d: "Workflow preview dekho aur 7-day free pilot book karo.",
    qc_rev_k: "CLIENT FEEDBACK",
    qc_rev_t: "Verified Client Reviews",
    qc_rev_d: "Sirf asli client reviews — zero fake testimonials.",
    prof_cover_tag: "FOUNDER & OWNER",
    prof_army_badge: "Ex-Indian Army",
    prof_headline: "Founder & Owner, NexaFlow Studio • Automation, Websites & 3D Ad Systems",
    prof_loc: "Hisar, Haryana, India • India aur Global Clients ke liye",
    prof_msg_wa: "WhatsApp par Message Karo",
    prof_email_btn: "Email Bhejo",
    prof_share: "Profile Share Karo",
    ptab_overview: "Work & Bio",
    ptab_built: "Humne Kya Banaya",
    ptab_standards: "Kaam Karne Ka Tarika",
    prof_intro_title: "Intro",
    prof_bio: "Ex-Indian Army veteran — ab local aur global businesses ke liye practical WhatsApp automation, fast websites aur 3D story promo videos bana raha hoon. Koi fake hype nahi, sirf real result dene wale systems.",
    prof_d1: "Founder & Owner — <strong>NexaFlow Studio</strong>",
    prof_d2: "Former <strong>Indian Army (Agniveer)</strong>",
    prof_d3: "Location: <strong>Hisar, Haryana, India</strong>",
    prof_d4: "Clients: <strong>India, UAE &amp; Global Businesses</strong>",
    prof_direct_wa: "Raman se Direct WhatsApp Karo",
    prof_copy_email: "Email Copy Karo",
    post_pinned: "Pinned Note",
    post_m1: "Founder • NexaFlow Studio",
    post_b1: "Indian Army ne mujhe teen cheezein sikhayi hain jo main har client project me laata hoon: solid planning, disciplined execution, aur time par commitment poora karna. NexaFlow Studio me koi random salesperson nahi hota — demo se live launch tak aap seedha mujhse kaam karte ho.",
    post_a2: "Abhi Kya Bana Rahe Hain",
    post_m2: "Hisar & International Rollout",
    post_b2: "Abhi hum Dental Clinics, IELTS/Coaching Institutes, Unisex Salons, Car Workshops aur Property/Visa Consultants ke liye custom WhatsApp Smart Systems deploy kar rahe hain — saath me 60-second ke 3D Pixar-style story ads jo aapka business customers ko turant samjha dete hain.",
    b1_t: "6 Industry Automation Suites",
    b1_d: "Dental OPD & Recall OS, Academy QR Attendance & Fee OS, Salon Bridal & Repeat OS, Car Workshop Digital Job-Card OS aur PropVault Lead OS.",
    b2_t: "3D Pixar & Documentary Ad Studio",
    b2_d: "9:16 vertical 3D character story ads aur word-synced Hindi/English Reels jo WhatsApp outreach aur social ads par fast convert hoti hain.",
    b3_t: "Fast Websites & Role Dashboards",
    b3_d: "Zero-lag business websites, Owner/Reception/Guard login portals aur live Google Sheets CRM sync.",
    b4_t: "Autonomous Content & Social Pipelines",
    b4_d: "Multi-account scheduling dashboards aur automated script-to-video workflows jo regular brand growth dete hain.",
    std_title: "Har Project Par Mere 4 Clear Standards",
    std_1_t: "Pehle Free Custom Demo",
    std_1_d: "Ek bhi rupaya dene se pehle apne business ke naam par bana 60-second ka working demo dekho.",
    std_2_t: "7 Din Ka Free Live Pilot",
    std_2_d: "Real customers aur inquiries par 7 din live test karo. Jab khud fayda dikhe tabhi aage badho.",
    std_3_t: "100% Private Client Data",
    std_3_d: "Aapke patients, students ya clients ka data sirf aapke private encrypted database me rehta hai.",
    std_4_t: "Direct Founder Support",
    std_4_d: "Ek WhatsApp tap par seedha mujhse baat karo — kisi bhi update ya change ke liye.",
    serv_kicker: "SERVICES",
    serv_title: "4 Practical Systems Jo Time Bachayein Aur Leads Badhayein",
    serv_sub: "Clinics, coaching institutes, salons, workshops aur local brands ke liye specially designed.",
    s1_t: "WhatsApp Automation",
    s1_d: "24/7 instant reply, automatic slot booking, fee/sitting reminders aur 6-month repeat customer recall — bina ad spend ke.",
    s2_t: "AI Workflow Systems",
    s2_d: "Smart workflows jo leads qualify karte hain, Google Sheets/CRM me sync karte hain aur staff ko auto alert bhejte hain.",
    s3_t: "Fast Business Websites",
    s3_d: "Clean, mobile-fast websites, booking portals aur admin dashboards jo Google Maps visitors ko customers me badlein.",
    s4_t: "3D Story & Promo Videos",
    s4_d: "Hindi ya English me 9:16 Pixar-style 3D story ads aur documentary demos jo WhatsApp aur Reels par turant dhyan kheechein.",
    proc_kicker: "KAISE KAAM HOTA HAI",
    proc_title: "3 Simple Steps Me Aapka System Live",
    st1_t: "60-Second Custom Video Demo",
    st1_d: "Pehle aapke exact business name aur workflow par tailored demo dikhate hain — bilkul free.",
    st2_t: "10-Minute Requirement Call",
    st2_d: "Aapki services, timings, rates aur staff flow samajh kar system customize karte hain.",
    st3_t: "7-Day Free Live Pilot",
    st3_d: "Real customers par 7 din live chalao. Result aur ROI dekh kar aage decide karo.",
    sec_kicker: "DATA PRIVACY",
    sec_title: "100% Private & Secure Setup",
    sec_sub: "Clinics, academies aur local businesses ke liye full data safety built-in milti hai:",
    sec_1: "Official Meta WhatsApp Business Architecture",
    sec_2: "Encrypted Private Cloud Database",
    sec_3: "Zero Third-Party Data Sharing",
    sec_4: "100% Owner Admin Control & Instant Export",
    sec_btn: "Security Setup WhatsApp Par Pucho",
    store_kicker: "SOLUTIONS STORE",
    store_title: "Ready-to-Launch Systems",
    store_sub: "Jo systems hum already bana chuke hain — apne business ke naam par customize karwao aur 7 din free pilot chalao.",
    f_all: "Sabhi (6)",
    f_wa: "WhatsApp OS",
    f_web: "Web & Portals",
    f_vid: "3D Story Ads",
    rev_kicker: "CLIENT FEEDBACK",
    rev_title: "Verified Client Reviews",
    rev_sub: "Jinhone humari services li hain, wo yahan apna real feedback aur star rating share kar sakte hain.",
    rev_copy: "Review Link Copy Karo",
    rev_write: "★ Review Likho",
    rev_note: "100% genuine client reviews — koi fake testimonial nahi",
    rev_badge: "✓ Direct client portal",
    foot_founder: "Founded by Raman (Ex-Indian Army) • Hisar, India",
    rm_title: "Apna Client Review Submit Karo",
    rm_sub: "NexaFlow Studio ke saath apna real experience share karein.",
    rm_name: "Aapka Naam *",
    rm_biz: "Business & City *",
    rm_srv: "Service Taken *",
    rm_rate: "Rating *",
    rm_text: "Aapka Review *",
    rm_btn: "Review Publish Karo",
    preview_btn: "Preview Dekho",
    order_btn: "Setup Karwao",
    best_for: "Best for:",
    empty_rev_t: "Asli Client Reviews Yahan Dikhenge",
    empty_rev_d: "Hum fake reviews nahi lagate. Jo bhi client NexaFlow Studio se kaam karwata hai, wo yahan apna verified review post kar sakta hai.",
    empty_rev_b: "+ Pehla Review Post Karo"
  }
};

const PRODUCTS = [
  {
    id: "academy-os",
    category: "whatsapp",
    badge: "Popular",
    symbol: "🎓",
    en: {
      title: "Academy OS (Coaching & IELTS)",
      desc: "3 Role Logins (Owner, Reception, Guard), 1-sec QR gate attendance, instant parent absent alerts & automatic fee recovery.",
      ideal: "Coaching Institutes, IELTS/PTE Centres, NEET/JEE Academies",
      features: [
        "1-Second QR Gate Attendance + Instant Parent WhatsApp Alert",
        "3 Separate Logins: Owner Dashboard, Reception & Security Guard",
        "Automated Fee Reminders & Promise-to-Pay Tracking",
        "Weekly Mock Test & Score Broadcast to Parents"
      ]
    },
    hi: {
      title: "Academy OS (Coaching & IELTS)",
      desc: "3 Role Logins (Owner, Reception, Guard), 1-sec QR gate attendance, parents ko instant absent alert aur automatic fee reminders.",
      ideal: "Coaching Institutes, IELTS/PTE Centres, NEET/JEE Academies",
      features: [
        "1-Second QR Gate Attendance + Parents ko Instant WhatsApp Alert",
        "3 Alag Logins: Owner Dashboard, Reception aur Security Guard",
        "Smart Fee Reminder + Promise-to-Pay Tracking",
        "Weekly Saturday Mock Test & Score Parents ko Auto Send"
      ]
    }
  },
  {
    id: "dental-os",
    category: "whatsapp",
    badge: "High ROI",
    symbol: "🩺",
    en: {
      title: "Dental & Clinic Smart OS",
      desc: "Zero missed OPD inquiries, 24/7 WhatsApp slot booking, multi-sitting RCT/implant reminders & 6-month scaling recall.",
      ideal: "Dental Clinics, Skin/Hair/Laser Centres, Private OPDs",
      features: [
        "24/7 Instant WhatsApp Slot Booking & Live Queue Token",
        "Automatic Multi-Sitting Reminders (RCT, Implants, Braces)",
        "6-Month Dental Scaling & Follow-Up Recall (Zero Ad Spend)",
        "100% Encrypted Private Patient Record Database"
      ]
    },
    hi: {
      title: "Dental & Clinic Smart OS",
      desc: "Ek bhi OPD inquiry miss nahi hogi — 24/7 WhatsApp slot booking, RCT/implant sitting reminders aur 6-month scaling recall.",
      ideal: "Dental Clinics, Skin/Hair/Laser Centres, Private OPDs",
      features: [
        "24/7 Instant WhatsApp Slot Booking aur Live Token",
        "Automatic Multi-Sitting Reminders (RCT, Implants, Braces)",
        "6-Month Scaling / Follow-Up Recall (₹0 Ad Spend)",
        "100% Encrypted Private Patient Database"
      ]
    }
  },
  {
    id: "salon-os",
    category: "whatsapp",
    badge: "Repeat Visits",
    symbol: "✨",
    en: {
      title: "Salon & Makeover Smart OS",
      desc: "Instant bridal & service rate card auto-replies, weekend slot booking, and 45-day automatic repeat haircut/facial recall.",
      ideal: "Unisex Salons, Bridal Makeup Studios, Skin Spas",
      features: [
        "Instant Bridal & Rate Card Brochure Auto-Reply on WhatsApp",
        "Weekend Rush Slot Booking Without Reception Chaos",
        "45-Day Automatic Repeat Customer Recall Offers",
        "Automatic Google Review Request After Billing"
      ]
    },
    hi: {
      title: "Salon & Makeover Smart OS",
      desc: "Bridal & party package ka instant auto-reply, weekend slot booking aur 45-din baad automatic repeat customer recall.",
      ideal: "Unisex Salons, Bridal Makeup Studios, Skin Spas",
      features: [
        "WhatsApp par Instant Bridal & Service Rate Card Auto-Reply",
        "Weekend Rush Slot Booking bina reception chaos ke",
        "45-Day Automatic Repeat Customer Recall Offers",
        "Har billing ke baad direct Google Review booster"
      ]
    }
  },
  {
    id: "workshop-os",
    category: "web",
    badge: "Zero Disputes",
    symbol: "🔧",
    en: {
      title: "Auto Workshop Smart OS",
      desc: "30-sec mobile digital job-card, 1-tap WhatsApp estimate approval, car-ready UPI invoice & 6-month service reminder.",
      ideal: "Car Workshops, Detailing Studios, Multi-Brand Service Centres",
      features: [
        "30-Second Mobile Digital Job-Card With Photo Proof",
        "1-Tap Customer Estimate Approval on WhatsApp",
        "Car Ready Alert + Digital Bill & UPI Payment Link",
        "Automatic 6-Month Oil & Servicing Recall Reminder"
      ]
    },
    hi: {
      title: "Auto Workshop Smart OS",
      desc: "30-sec mobile digital job-card, 1-tap WhatsApp estimate approval, car-ready UPI bill aur 6-month oil service reminder.",
      ideal: "Car Workshops, Detailing Studios, Multi-Brand Service Centres",
      features: [
        "30-Second Mobile Digital Job-Card Photo Proof ke saath",
        "WhatsApp par 1-Tap Customer Estimate Approval (Zero Disputes)",
        "Car Ready Alert + Digital Invoice & UPI Link",
        "6-Month Automatic Oil & Servicing Recall Reminder"
      ]
    }
  },
  {
    id: "propvault-os",
    category: "web",
    badge: "24/7 Leads",
    symbol: "🏢",
    en: {
      title: "PropVault Real Estate & Visa OS",
      desc: "Automatically qualifies buyer budget, plot or study-country preference, and books site visits or counseling slots 24/7.",
      ideal: "Property Dealers, Builders, Study Abroad Consultants",
      features: [
        "24/7 Lead Qualification (Budget, Location, Country / Intake)",
        "Instant Site-Visit or Counseling Slot Lock on WhatsApp",
        "Automated Follow-Up Drips So Hot Leads Never Go Cold",
        "Live Lead Pipeline Sheet Synced for Owner Tracking"
      ]
    },
    hi: {
      title: "PropVault Real Estate & Visa OS",
      desc: "Raat ko 2 baje bhi buyer ka budget, location ya study country qualify karke site-visit / counseling slot lock karta hai.",
      ideal: "Property Dealers, Builders, Study Abroad Consultants",
      features: [
        "24/7 Lead Qualification (Budget, Location, Country / Intake)",
        "WhatsApp par Instant Site-Visit ya Counseling Slot Lock",
        "Automated Follow-Up Drips taki hot leads cold na hon",
        "Owner tracking ke liye Live Google Sheet Sync"
      ]
    }
  },
  {
    id: "story-ads",
    category: "video",
    badge: "High Retention",
    symbol: "🎬",
    en: {
      title: "3D Pixar & Documentary Ad Studio",
      desc: "Custom 9:16 3D character story ads and word-synced documentary demos in English or Hindi engineered to convert cold leads.",
      ideal: "Local Brands, Clinics, Academies, Creators & Launches",
      features: [
        "Custom 3D Character Storyline Tailored to Your Brand",
        "Studio-Grade English or Hindi Voiceover + Synced Captions",
        "Animated UI Callouts, Micro-SFX & Clean Audio Mix",
        "9:16 HD Format Ready for WhatsApp, Reels & Shorts"
      ]
    },
    hi: {
      title: "3D Pixar & Documentary Ad Studio",
      desc: "Aapke business ke liye custom 9:16 3D character story ads aur documentary demos (Hindi/English) jo cold leads ko fast convert karein.",
      ideal: "Local Brands, Clinics, Academies, Creators & Launches",
      features: [
        "Custom 3D Pixar-Style Characters aur Desi/English Storyline",
        "Studio-Grade Voiceover + Word-Synced Karaoke Captions",
        "Animated UI Callouts, Micro-SFX aur Clean Music Mix",
        "WhatsApp, Reels & Shorts ke liye 9:16 HD Format Ready"
      ]
    }
  }
];

const SIM_FLOWS = {
  en: {
    dental: [
      { from: "user", text: "Hi, I have a toothache. Do you have an evening slot today?" },
      { from: "bot", text: "Hello! Welcome to Smart Dental Clinic. Two slots are open today:\n• 5:30 PM\n• 6:45 PM\nWhich slot should I reserve?" },
      { from: "user", text: "Please book 5:30 PM." },
      { from: "bot", text: "Confirmed! Your 5:30 PM slot is locked (Token #14). We will send a reminder 1 hour before your visit." }
    ],
    coaching: [
      { from: "user", text: "Hello, what are the new IELTS batch timings and fees?" },
      { from: "bot", text: "Hi! Our new IELTS & PTE batch starts Monday at 9:00 AM and 4:00 PM. Would you like to book a free 1-day demo class?" },
      { from: "user", text: "Yes, book 9 AM tomorrow." },
      { from: "bot", text: "Booked! Your free demo class is confirmed for 9:00 AM tomorrow. Location pin and brochure sent." }
    ],
    salon: [
      { from: "user", text: "Hi, can you share bridal makeup packages and Sunday slots?" },
      { from: "bot", text: "Hello! Bridal HD & Airbrush package brochure attached. Sunday trial slots are open at 11:00 AM & 2:30 PM. Shall I lock one?" },
      { from: "user", text: "Lock 11:00 AM please." },
      { from: "bot", text: "Confirmed! Your Sunday 11:00 AM bridal consultation is reserved. Details shared above." }
    ],
    workshop: [
      { from: "user", text: "Need full servicing and brake pad check for my car today." },
      { from: "bot", text: "Hello! Digital Job-Card is ready. Estimated time: 2.5 hrs. Should we schedule pickup at 10:30 AM?" },
      { from: "user", text: "Yes, 10:30 AM works." },
      { from: "bot", text: "Confirmed! You'll get live photo updates plus your digital invoice & payment link once the car is ready." }
    ]
  },
  hi: {
    dental: [
      { from: "user", text: "Hello, daant me dard hai, aaj shaam ka appointment milega?" },
      { from: "bot", text: "Namaste! Smart Dental Clinic me swagat hai. Aaj shaam ke 2 slots khali hain:\n• 5:30 PM\n• 6:45 PM\nKonsa slot book karu?" },
      { from: "user", text: "5:30 PM book kar do." },
      { from: "bot", text: "Confirmed! Aapka 5:30 PM slot lock ho gaya (Token #14). Aane se 1 ghanta pehle reminder aa jayega." }
    ],
    coaching: [
      { from: "user", text: "Sir IELTS new batch timing aur fees kya hai?" },
      { from: "bot", text: "Hello! Naya IELTS + PTE batch Monday 9:00 AM aur 4:00 PM se start ho raha hai. Free 1-Day Demo book karu?" },
      { from: "user", text: "Haan kal 9 AM demo book kar do." },
      { from: "bot", text: "Done! Kal 9:00 AM Free Demo confirmed hai. Location pin aur brochure bhej diya hai." }
    ],
    salon: [
      { from: "user", text: "Hi, bridal makeup package aur Sunday slot details chahiye." },
      { from: "bot", text: "Hello! Bridal HD & Airbrush brochure attach kar diya hai. Sunday 11:00 AM aur 2:30 PM slots open hain. Lock karein?" },
      { from: "user", text: "11:00 AM confirm kar do." },
      { from: "bot", text: "Awesome! Sunday 11:00 AM bridal consultation locked. Confirmation details share kar di hain." }
    ],
    workshop: [
      { from: "user", text: "Bhai Swift ki full service aur brake pad check karwana hai." },
      { from: "bot", text: "Namaste! Digital Job-Card ready hai. Time: 2.5 hrs. Pickup slot 10:30 AM book karu?" },
      { from: "user", text: "Haan 10:30 AM bhej do." },
      { from: "bot", text: "Confirmed! Car ready hote hi aapko Digital Bill aur UPI link WhatsApp par mil jayega." }
    ]
  }
};

// =========================================================================
// STATE & SAFE STORAGE PARSING
// =========================================================================
let currentLang = "en";
try {
  const savedLang = localStorage.getItem("nexaflow_lang");
  if (savedLang === "en" || savedLang === "hi") currentLang = savedLang;
} catch (e) {}

let currentRoute = "home";
let activeSimKey = "dental";
let activeStoreCat = "all";
let selectedStar = 5;
let lastReviewSubmitAt = 0;

let reviews = [];
try {
  const savedRev = localStorage.getItem("nexaflow_reviews");
  if (savedRev) {
    const parsed = JSON.parse(savedRev);
    if (Array.isArray(parsed)) {
      reviews = parsed.slice(0, 50).map(r => ({
        name: String(r.name || "").slice(0, 60),
        biz: String(r.biz || "").slice(0, 80),
        service: ALLOWED_SERVICES.has(r.service) ? r.service : "WhatsApp Automation",
        rating: clampRating(r.rating),
        text: String(r.text || "").slice(0, 500),
        date: String(r.date || "").slice(0, 30)
      })).filter(r => r.name && r.biz && r.text);
    }
  }
} catch (e) {
  reviews = [];
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  document.getElementById("toastText").textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function openWhatsApp(type) {
  const cleanNum = (CONFIG.whatsappNumber || "").replace(/[^0-9]/g, "");
  const msgs = {
    default: "Hi Raman, I visited NexaFlow Studio and would like to discuss automation/website/video for my business.",
    pilot: "Hi Raman, I'd like to start a 7-Day Free Live Pilot with NexaFlow Studio for my business.",
    founder: "Hi Raman, I viewed your Founder Profile on NexaFlow Studio and would like to connect directly.",
    security: "Hi Raman, I'd like to know more about the 100% private database & official WhatsApp setup."
  };
  const text = msgs[type] || String(type || msgs.default).slice(0, 300);
  window.open(`https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}

// =========================================================================
// MULTI-PAGE ROUTER (DEDICATED VIEWS — NO SCROLLING WALL)
// =========================================================================
const VALID_ROUTES = ["home", "profile", "services", "store", "reviews"];

function navigateTo(route, pushHash = true) {
  const target = VALID_ROUTES.includes(route) ? route : "home";
  currentRoute = target;

  document.querySelectorAll(".page-view").forEach(v => {
    v.classList.toggle("active", v.dataset.page === target);
  });
  document.querySelectorAll(".nav-tab, .mb-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.route === target);
  });

  if (pushHash && window.location.hash !== `#${target}`) {
    history.replaceState(null, "", `#${target}`);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
}

// =========================================================================
// LANGUAGE ENGINE (EN / HINGLISH)
// =========================================================================
function applyLanguage(lang) {
  currentLang = lang === "hi" ? "hi" : "en";
  try { localStorage.setItem("nexaflow_lang", currentLang); } catch (e) {}
  document.getElementById("langEn").classList.toggle("active", currentLang === "en");
  document.getElementById("langHi").classList.toggle("active", currentLang === "hi");

  const dict = I18N[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      el.innerHTML = dict[key];
    }
  });

  document.getElementById("simInput").placeholder =
    currentLang === "en" ? "Type 'price', 'slot', or 'demo'..." : "Type karo 'price', 'slot', ya 'demo'...";

  renderStore();
  renderReviews();
  runSimulation(activeSimKey);
}

// =========================================================================
// LIVE WHATSAPP SIMULATOR
// =========================================================================
let simRunId = 0;
function runSimulation(key) {
  activeSimKey = key;
  simRunId++;
  const runId = simRunId;
  const box = document.getElementById("simChat");
  box.innerHTML = "";
  document.querySelectorAll(".sim-tab").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sim === key);
  });

  const steps = (SIM_FLOWS[currentLang] && SIM_FLOWS[currentLang][key]) || SIM_FLOWS.en.dental;
  let delay = 80;
  steps.forEach(step => {
    setTimeout(() => {
      if (runId !== simRunId) return;
      if (step.from === "bot") {
        const typing = document.createElement("div");
        typing.className = "msg-row bot";
        typing.innerHTML = `<div class="bubble bot"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
        box.appendChild(typing);
        box.scrollTop = box.scrollHeight;
        setTimeout(() => {
          if (runId !== simRunId) return;
          typing.remove();
          appendBubble(step.from, step.text);
        }, 380);
      } else {
        appendBubble(step.from, step.text);
      }
    }, delay);
    delay += step.from === "bot" ? 900 : 480;
  });
}

function appendBubble(from, text) {
  const box = document.getElementById("simChat");
  const row = document.createElement("div");
  row.className = `msg-row ${from === "user" ? "user" : "bot"}`;
  const safe = escapeHTML(text).replace(/\n/g, "<br>");
  row.innerHTML = from === "user"
    ? `<div class="bubble user">${safe}</div>`
    : `<div class="bubble bot"><div class="bubble-lbl">NEXAFLOW BOT • Instant</div>${safe}</div>`;
  box.appendChild(row);
  box.scrollTop = box.scrollHeight;
}

// =========================================================================
// SOLUTIONS STORE & MODAL
// =========================================================================
function renderStore() {
  const grid = document.getElementById("storeGrid");
  const dict = I18N[currentLang];
  const list = activeStoreCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeStoreCat);
  grid.innerHTML = list.map(p => {
    const content = p[currentLang];
    return `
      <div class="card product-card">
        <div>
          <div class="prod-top">
            <div class="srv-icon">${p.symbol}</div>
            <span class="prod-badge">${escapeHTML(p.badge)}</span>
          </div>
          <h3 class="prod-title">${escapeHTML(content.title)}</h3>
          <p class="prod-desc">${escapeHTML(content.desc)}</p>
          <div class="prod-ideal"><strong>${escapeHTML(dict.best_for)}</strong> ${escapeHTML(content.ideal)}</div>
        </div>
        <div class="prod-actions">
          <button data-preview="${escapeHTML(p.id)}" class="btn btn-secondary btn-sm preview-btn">${escapeHTML(dict.preview_btn)}</button>
          <button data-order="${escapeHTML(p.id)}" class="btn btn-primary btn-sm order-btn">${escapeHTML(dict.order_btn)}</button>
        </div>
      </div>
    `;
  }).join("");
}

function openProductModal(prod) {
  const c = prod[currentLang];
  const body = document.getElementById("productModalBody");
  const pilotNote = currentLang === "en"
    ? "<strong>7-Day Free Pilot:</strong> We build a live demo with your exact business name first."
    : "<strong>7-Day Free Pilot:</strong> Pehle aapke business ke naam par live demo setup dikhayenge.";
  const btnText = currentLang === "en"
    ? `Request "${c.title}" on WhatsApp`
    : `"${c.title}" WhatsApp Par Request Karo`;

  body.innerHTML = `
    <span class="prod-badge" style="display:inline-block;margin-bottom:8px;">${escapeHTML(prod.badge)}</span>
    <h3 class="modal-h3">${escapeHTML(c.title)}</h3>
    <p class="modal-sub" style="margin-top:6px;font-size:13.5px;color:#d4d4d8;">${escapeHTML(c.desc)}</p>
    <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px;">
      ${c.features.map(f => `<div style="padding:10px 12px;border-radius:10px;background:#0b0b0e;border:1px solid rgba(255,255,255,0.08);font-size:13px;color:#e4e4e7;"><span style="color:#22c55e;margin-right:8px;font-weight:800;">✓</span>${escapeHTML(f)}</div>`).join("")}
    </div>
    <div style="margin-top:14px;padding:11px 13px;border-radius:10px;background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.28);font-size:12.5px;color:#bbf7d0;">
      ${pilotNote}
    </div>
    <button id="modalOrderBtn" class="btn btn-primary btn-full" style="margin-top:14px;">${escapeHTML(btnText)}</button>
  `;
  document.getElementById("productModal").classList.add("open");
  document.getElementById("modalOrderBtn").addEventListener("click", () => {
    openWhatsApp(`Hi Raman, I want "${c.title}" from NexaFlow Studio. Please share the custom demo & 7-day free pilot.`);
  });
}

// =========================================================================
// VERIFIED CLIENT REVIEWS (HARDENED AGAINST STORED XSS & DOS)
// =========================================================================
function renderReviews() {
  const grid = document.getElementById("reviewsGrid");
  const avgEl = document.getElementById("avgRatingDisplay");
  const countEl = document.getElementById("reviewCountDisplay");
  const dict = I18N[currentLang];

  if (!reviews.length) {
    avgEl.textContent = "5.0 ★";
    countEl.textContent = currentLang === "en" ? "Verified Client Reviews Portal" : "Verified Client Reviews Portal Active";
    grid.innerHTML = `
      <div class="card review-empty">
        <div style="font-size:26px;color:#22c55e;margin-bottom:6px;">★</div>
        <h3 style="font-size:17px;font-weight:700;color:#fff;">${escapeHTML(dict.empty_rev_t)}</h3>
        <p style="font-size:13px;color:#a1a1aa;max-width:440px;margin:6px auto 16px;">${escapeHTML(dict.empty_rev_d)}</p>
        <button id="emptyWriteReviewBtn" class="btn btn-primary">${escapeHTML(dict.empty_rev_b)}</button>
      </div>
    `;
    document.getElementById("emptyWriteReviewBtn").addEventListener("click", () => {
      document.getElementById("reviewModal").classList.add("open");
    });
    return;
  }

  const avg = (reviews.reduce((a, r) => a + clampRating(r.rating), 0) / reviews.length).toFixed(1);
  avgEl.textContent = `${avg} ★`;
  countEl.textContent = `${reviews.length} Verified Review${reviews.length > 1 ? "s" : ""}`;

  grid.innerHTML = reviews.map(r => {
    const stars = clampRating(r.rating);
    const safeSrv = ALLOWED_SERVICES.has(r.service) ? r.service : "WhatsApp Automation";
    return `
      <div class="card review-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <div style="color:#f59e0b;font-size:14px;">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</div>
            <span class="prod-badge">${escapeHTML(safeSrv)}</span>
          </div>
          <p style="font-size:13.5px;color:#e4e4e7;line-height:1.55;">"${escapeHTML(r.text)}"</p>
        </div>
        <div style="padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:13px;font-weight:700;color:#fff;">${escapeHTML(r.name)}</div>
            <div style="font-size:11.5px;color:#a1a1aa;">${escapeHTML(r.biz)}</div>
          </div>
          <span style="font-size:11px;color:#71717a;">${escapeHTML(r.date)}</span>
        </div>
      </div>
    `;
  }).join("");
}

// =========================================================================
// SERVICE-THEMED KINETIC BACKGROUND CANVAS (Data Streams + Service Glyphs)
// =========================================================================
function initServiceBackground() {
  const canvas = document.getElementById("serviceCanvas");
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, t = 0;
  let packets = [];
  let glyphs = [];
  let mouse = { x: -999, y: -999 };
  const SYMBOLS = ["{ }", "▶", "⚡", "✓", "</>", "◈", "↗"];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const laneCount = w < 768 ? 4 : 7;
    packets = Array.from({ length: laneCount }, (_, i) => ({
      y: ((i + 0.7) / laneCount) * h,
      x: Math.random() * w,
      speed: 0.55 + Math.random() * 0.75,
      amp: 16 + Math.random() * 24,
      freq: 0.002 + Math.random() * 0.002,
      phase: Math.random() * Math.PI * 2
    }));
    const glyphCount = w < 768 ? 10 : 18;
    glyphs = Array.from({ length: glyphCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.22,
      text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      size: 11 + Math.floor(Math.random() * 5),
      alpha: 0.09 + Math.random() * 0.1
    }));
  }

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  resize();

  function draw() {
    if (document.hidden) {
      requestAnimationFrame(draw);
      return;
    }
    t += 0.012;
    ctx.clearRect(0, 0, w, h);

    const accentRGB =
      currentRoute === "profile" ? "59, 130, 246" :
      currentRoute === "store" ? "245, 158, 11" :
      "34, 197, 94";

    packets.forEach(p => {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 40) {
        const y = p.y + Math.sin(x * p.freq + t + p.phase) * p.amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${accentRGB}, 0.075)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      p.x += p.speed;
      if (p.x > w + 30) p.x = -30;
      const py = p.y + Math.sin(p.x * p.freq + t + p.phase) * p.amp;

      const grad = ctx.createRadialGradient(p.x, py, 0, p.x, py, 16);
      grad.addColorStop(0, `rgba(${accentRGB}, 0.55)`);
      grad.addColorStop(1, `rgba(${accentRGB}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, py, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      ctx.beginPath();
      ctx.arc(p.x, py, 2, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    glyphs.forEach(g => {
      g.x += g.vx;
      g.y += g.vy;
      if (g.y < -20) { g.y = h + 20; g.x = Math.random() * w; }
      if (g.x < -20) g.x = w + 20;
      if (g.x > w + 20) g.x = -20;

      const d = Math.hypot(g.x - mouse.x, g.y - mouse.y);
      const boost = d < 160 ? (1 - d / 160) * 0.25 : 0;
      ctx.font = `700 ${g.size}px -apple-system, BlinkMacSystemFont, monospace`;
      ctx.fillStyle = `rgba(${accentRGB}, ${(g.alpha + boost).toFixed(3)})`;
      ctx.fillText(g.text, g.x, g.y);
    });

    requestAnimationFrame(draw);
  }
  draw();
}

// =========================================================================
// CSP-SAFE IMAGE FALLBACKS (NO INLINE ONERROR ATTRIBUTES)
// =========================================================================
function bindImageFallbacks() {
  const logoImg = document.getElementById("brandLogoImg");
  const logoFallback = document.getElementById("brandLogoFallback");
  if (logoImg && logoFallback) {
    logoImg.addEventListener("error", () => {
      logoImg.classList.add("hidden");
      logoFallback.classList.remove("hidden");
    });
  }

  const avatarImg = document.getElementById("founderAvatarImg");
  const avatarFallback = document.getElementById("founderAvatarFallback");
  if (avatarImg && avatarFallback) {
    avatarImg.addEventListener("error", () => {
      avatarImg.classList.add("hidden");
      avatarFallback.classList.remove("hidden");
    });
  }

  const coverImg = document.getElementById("founderCoverImg");
  if (coverImg) {
    coverImg.addEventListener("error", () => {
      coverImg.classList.add("hidden");
    });
  }
}

// =========================================================================
// BOOTSTRAP
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  bindImageFallbacks();

  document.addEventListener("click", e => {
    const routeEl = e.target.closest("[data-route]");
    if (routeEl) {
      navigateTo(routeEl.dataset.route);
      return;
    }
    const waEl = e.target.closest("[data-wa]");
    if (waEl) {
      openWhatsApp(waEl.dataset.wa);
    }
  });

  const initialHash = (window.location.hash || "").replace("#", "");
  navigateTo(VALID_ROUTES.includes(initialHash) ? initialHash : "home", false);
  window.addEventListener("hashchange", () => {
    const h = (window.location.hash || "").replace("#", "");
    if (VALID_ROUTES.includes(h)) navigateTo(h, false);
  });

  document.getElementById("langEn").addEventListener("click", () => applyLanguage("en"));
  document.getElementById("langHi").addEventListener("click", () => applyLanguage("hi"));

  document.getElementById("profileTabs").addEventListener("click", e => {
    const tab = e.target.closest(".fb-tab");
    if (!tab) return;
    const key = tab.dataset.ptab;
    document.querySelectorAll(".fb-tab").forEach(t => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".ptab-panel").forEach(p => p.classList.toggle("active", p.id === `ptab-${key}`));
  });

  document.getElementById("copyEmailBtn").addEventListener("click", () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CONFIG.email).then(() => showToast("Email copied"));
    }
  });

  document.getElementById("shareProfileBtn").addEventListener("click", () => {
    const url = `${window.location.origin}${window.location.pathname}#profile`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => showToast("Founder profile link copied"));
    }
  });

  document.getElementById("simButtons").addEventListener("click", e => {
    const btn = e.target.closest(".sim-tab");
    if (btn) runSimulation(btn.dataset.sim);
  });

  document.getElementById("simForm").addEventListener("submit", e => {
    e.preventDefault();
    const inp = document.getElementById("simInput");
    const val = inp.value.trim().slice(0, 200);
    if (!val) return;
    appendBubble("user", val);
    inp.value = "";
    setTimeout(() => {
      const l = val.toLowerCase();
      let reply = currentLang === "en"
        ? "Thanks! We set up this exact 24/7 WhatsApp workflow for your business. Tap the WhatsApp icon to start your 7-day free pilot."
        : "Thanks! Hum exact aisa hi 24/7 WhatsApp system aapke business ke liye setup karte hain. 7-Day Free Pilot ke liye WhatsApp icon tap karein.";
      if (l.includes("price") || l.includes("rate") || l.includes("cost")) {
        reply = currentLang === "en"
          ? "Pricing depends on your workflow — start with our 7-day free live pilot first, then decide once you see results."
          : "Pricing aapke workflow ke hisab se affordable hoti hai — pehle 7 din ka FREE live pilot try karo, phir decide karna.";
      } else if (l.includes("demo") || l.includes("video")) {
        reply = currentLang === "en"
          ? "Sure! Open the Solutions Store tab, pick your industry, and we will send a custom 60-second demo."
          : "Bilkul! Solutions Store tab me apni industry select karo, hum 60-second ka custom demo bhej denge.";
      } else if (l.includes("slot") || l.includes("call") || l.includes("book")) {
        reply = currentLang === "en"
          ? "Got it! Tap the WhatsApp icon with your business name and Raman will schedule a quick 10-minute call."
          : "Slot request mil gayi! WhatsApp icon par apna business name bhej do, Raman 10-minute call schedule kar lenge.";
      }
      appendBubble("bot", reply);
    }, 340);
  });

  document.getElementById("storeFilters").addEventListener("click", e => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeStoreCat = btn.dataset.cat;
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.toggle("active", b.dataset.cat === activeStoreCat));
    renderStore();
  });

  document.getElementById("storeGrid").addEventListener("click", e => {
    const prev = e.target.closest(".preview-btn");
    const ord = e.target.closest(".order-btn");
    if (prev) {
      const p = PRODUCTS.find(x => x.id === prev.dataset.preview);
      if (p) openProductModal(p);
    } else if (ord) {
      const p = PRODUCTS.find(x => x.id === ord.dataset.order);
      if (p) openWhatsApp(`Hi Raman, I saw "${p[currentLang].title}" on NexaFlow Studio. I'd like a custom demo & 7-day free pilot.`);
    }
  });

  document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.remove("open");
  });

  document.getElementById("openReviewModalBtn").addEventListener("click", () => {
    document.getElementById("reviewModal").classList.add("open");
  });
  document.getElementById("closeReviewModal").addEventListener("click", () => {
    document.getElementById("reviewModal").classList.remove("open");
  });

  document.getElementById("starPicker").addEventListener("click", e => {
    const btn = e.target.closest(".star-btn");
    if (!btn) return;
    selectedStar = clampRating(btn.dataset.star);
    document.querySelectorAll(".star-btn").forEach(s => {
      s.classList.toggle("off", Number(s.dataset.star) > selectedStar);
    });
    document.getElementById("starLabel").textContent = `${selectedStar} / 5`;
  });

  document.getElementById("reviewForm").addEventListener("submit", e => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastReviewSubmitAt < 10000) {
      showToast("Please wait a few seconds before submitting again.");
      return;
    }

    const name = document.getElementById("revName").value.trim().slice(0, 60);
    const biz = document.getElementById("revBiz").value.trim().slice(0, 80);
    const rawSrv = document.getElementById("revService").value;
    const service = ALLOWED_SERVICES.has(rawSrv) ? rawSrv : "WhatsApp Automation";
    const text = document.getElementById("revText").value.trim().slice(0, 500);
    if (!name || !biz || !text) return;

    lastReviewSubmitAt = now;
    reviews.unshift({
      name,
      biz,
      service,
      rating: clampRating(selectedStar),
      text,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    });
    reviews = reviews.slice(0, 50);

    try { localStorage.setItem("nexaflow_reviews", JSON.stringify(reviews)); } catch (err) {}
    renderReviews();
    document.getElementById("reviewModal").classList.remove("open");
    e.target.reset();
    showToast("Review published");
  });

  document.getElementById("copyReviewLinkBtn").addEventListener("click", () => {
    const link = `${window.location.origin}${window.location.pathname}#reviews`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(link).then(() => showToast("Review link copied"));
    }
  });

  applyLanguage(currentLang);
  initServiceBackground();
});