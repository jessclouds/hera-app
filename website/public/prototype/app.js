/*
  Hera Prototype
  Static mobile-style prototype for postpartum emotional support.
  Data is stored locally in the browser with localStorage.
*/
const STORE_KEY = "hera-prototype-state-v1";
const DEMO_MODE = true;
const app = document.getElementById("app");
const modalRoot = document.getElementById("modalRoot");
const toastEl = document.getElementById("toast");
const headerSubtitle = document.getElementById("headerSubtitle");

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

const moodOptions = [
  {
    label: "Numb",
    emoji: "😶",
    tone: "Let us start with one tiny feeling, not the whole day.",
    gradient: "linear-gradient(135deg, rgba(220,201,255,.74), rgba(255,250,244,.84))",
    rec: "Try grounding or write one private line."
  },
  {
    label: "Low",
    emoji: "😔",
    tone: "A low day still deserves gentleness.",
    gradient: "linear-gradient(135deg, rgba(220,201,255,.66), rgba(255,230,239,.72))",
    rec: "Open the Soft Room or message a mentor."
  },
  {
    label: "Overwhelmed",
    emoji: "😩",
    tone: "That sounds heavy. Let us make this moment smaller together.",
    gradient: "linear-gradient(135deg, rgba(255,215,194,.82), rgba(255,241,245,.9))",
    rec: "Try a 2-minute breathing reset."
  },
  {
    label: "Exhausted",
    emoji: "😴",
    tone: "You are carrying a lot on very little rest.",
    gradient: "linear-gradient(135deg, rgba(242,236,255,.82), rgba(255,215,194,.7))",
    rec: "Open night feed survival mode."
  },
  {
    label: "Anxious",
    emoji: "😟",
    tone: "Your body may be asking for safety and softness.",
    gradient: "linear-gradient(135deg, rgba(255,230,239,.88), rgba(220,201,255,.62))",
    rec: "Try emergency calming or a mentor check-in."
  },
  {
    label: "Okay",
    emoji: "😐",
    tone: "Okay is allowed. You do not have to force joy.",
    gradient: "linear-gradient(135deg, rgba(255,250,244,.9), rgba(255,241,245,.8))",
    rec: "Save a small note for your future self."
  },
  {
    label: "Hopeful",
    emoji: "🙂",
    tone: "A small light counts, even if the day was complicated.",
    gradient: "linear-gradient(135deg, rgba(255,215,194,.72), rgba(169,203,183,.45))",
    rec: "Celebrate a tiny win in your journal."
  },
  {
    label: "Calm",
    emoji: "😌",
    tone: "Let this calm moment be enough for now.",
    gradient: "linear-gradient(135deg, rgba(169,203,183,.52), rgba(255,250,244,.88))",
    rec: "Save what helped so you can find it again."
  },
  {
    label: "Supported",
    emoji: "🫶",
    tone: "Being supported is part of mothering too.",
    gradient: "linear-gradient(135deg, rgba(245,139,168,.52), rgba(220,201,255,.62))",
    rec: "Send encouragement to another mother."
  }
];

const moodTags = [
  "Baby won't sleep",
  "Feeding stress",
  "Lonely",
  "Relationship stress",
  "Overstimulated",
  "No rest",
  "Body changes",
  "Guilt",
  "Work pressure",
  "I do not know"
];

const supportTools = [
  { id: "breathing", icon: "○", title: "Breathe with me", desc: "A soft 2-minute nervous system reset." },
  { id: "grounding", icon: "✋", title: "Grounding", desc: "Come back to this room, this breath." },
  { id: "journal", icon: "✎", title: "Private journal", desc: "Text, prompt, or voice-style reflection." },
  { id: "cbt", icon: "☾", title: "Soften a thought", desc: "CBT-style reframing without judgment." },
  { id: "sleep", icon: "☁", title: "Sleep support", desc: "Night feed mode and tiny recovery ideas." },
  { id: "helplines", icon: "♡", title: "Immediate support", desc: "Crisis pathway and trusted contacts." }
];

const epdsQuestions = [
  {
    text: "I have been able to notice small moments of warmth, humor, or joy.",
    options: ["As much as usual", "A little less", "Much less", "Not at all lately"]
  },
  {
    text: "When things go wrong, I blame myself even when I am doing my best.",
    options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"]
  },
  {
    text: "Worry or panic has felt difficult to settle.",
    options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"]
  },
  {
    text: "I have felt scared, tense, or on edge without a clear reason.",
    options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"]
  },
  {
    text: "Tasks have felt so much heavier than usual that I struggled to cope.",
    options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"]
  },
  {
    text: "Sleep has felt difficult because my mind would not settle, even when I had the chance to rest.",
    options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"]
  },
  {
    text: "Sadness or heaviness has stayed with me for much of the day.",
    options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"]
  },
  {
    text: "Crying or feeling close to tears has happened more than usual.",
    options: ["Rarely or never", "Sometimes", "Often", "Almost all the time"]
  },
  {
    text: "Frightening thoughts about my own safety have felt present.",
    safety: true,
    options: ["Never", "Rarely", "Sometimes", "Often"]
  },
  {
    text: "I have felt able to reach for support when I needed it.",
    options: ["Often", "Sometimes", "Rarely", "Not at all"]
  }
];

const communityCategories = [
  "All",
  "PPD support",
  "Sleep deprivation",
  "Breastfeeding",
  "Marriage stress",
  "Body image",
  "First-time mums",
  "Working mums",
  "Single mums",
  "NICU mums",
  "Toddlers"
];

const nearbyFilters = ["Mothers", "Events", "Mentors"];

const defaultPosts = [
  {
    id: uid("post"),
    author: "Anonymous Rose",
    anonymous: true,
    category: "PPD support",
    title: "I miss the version of me before motherhood",
    body: "I love my baby, but I feel like I disappeared. Reading your stories makes me feel less ashamed.",
    need: "I just need to be heard",
    warning: false,
    reactions: { feel: 38, love: 64, helpful: 12, alone: 77 },
    comments: 18,
    createdAt: minutesAgo(36)
  },
  {
    id: uid("post"),
    author: "Mum of two",
    anonymous: false,
    category: "Sleep deprivation",
    title: "Night feeds are making me feel like a ghost",
    body: "What helped you survive weeks where sleep came in tiny pieces? I need practical and gentle ideas.",
    need: "I want practical tips",
    warning: false,
    reactions: { feel: 22, love: 31, helpful: 19, alone: 44 },
    comments: 9,
    createdAt: minutesAgo(122)
  },
  {
    id: uid("post"),
    author: "Lina",
    anonymous: false,
    category: "Marriage stress",
    title: "My partner and I feel like roommates",
    body: "We are both tired and snapping. I want to repair things without feeling like everything is my job.",
    need: "I want encouragement",
    warning: true,
    reactions: { feel: 19, love: 42, helpful: 8, alone: 39 },
    comments: 14,
    createdAt: minutesAgo(220)
  }
];

const defaultTopics = [
  { id: uid("topic"), name: "Overstimulated mothers", votes: 128, status: "Voting" },
  { id: uid("topic"), name: "Returning to work after baby", votes: 96, status: "Voting" },
  { id: uid("topic"), name: "Quiet evening circle", votes: 74, status: "Review" }
];

const defaultMothers = [
  {
    id: "mom-aisha",
    name: "Aisha",
    age: 32,
    baby: "5-month-old",
    location: "2.1 km away",
    photo: "🌷",
    match: 94,
    tags: ["First-time mum", "Quiet cafes", "English / Malay", "Evenings"],
    bio: "Looking for gentle stroller walks and honest chats about the emotional side of motherhood."
  },
  {
    id: "mom-sara",
    name: "Sara",
    age: 29,
    baby: "3-month-old twins",
    location: "3.8 km away",
    photo: "🪻",
    match: 88,
    tags: ["Twins", "Sleep support", "Weekends", "Coffee chats"],
    bio: "Trying to build a tiny village. Loves slow mornings and baby-friendly spaces."
  },
  {
    id: "mom-mei",
    name: "Mei",
    age: 35,
    baby: "Toddler + newborn",
    location: "5.4 km away",
    photo: "🌸",
    match: 83,
    tags: ["Experienced mum", "Mandarin / English", "Walks", "Practical tips"],
    bio: "Happy to share what helped me during second-baby overwhelm."
  }
];

const defaultEvents = [
  {
    id: "event-walk",
    day: "11",
    month: "May",
    title: "Blush Morning Stroller Walk",
    type: "Walk group",
    time: "Saturday, 9:30 AM",
    place: "Botanic Gardens, main gate",
    host: "Verified community host",
    seats: 8,
    capacity: 12,
    tags: ["Outdoor", "Slow pace", "Baby-friendly", "Anxiety-friendly"],
    description: "A gentle walk with no pressure to talk constantly. Come as you are."
  },
  {
    id: "event-yoga",
    day: "13",
    month: "May",
    title: "Baby Yoga + Tea Circle",
    type: "Wellness class",
    time: "Monday, 10:00 AM",
    place: "Hera partner studio",
    host: "Postpartum movement coach",
    seats: 10,
    capacity: 10,
    tags: ["Waitlist", "Gentle movement", "Tea after", "Verified host"],
    description: "Low-pressure movement and a short motherhood reflection circle."
  },
  {
    id: "event-circle",
    day: "15",
    month: "May",
    title: "Evening Loneliness Support Circle",
    type: "Support circle",
    time: "Wednesday, 8:30 PM",
    place: "Online, small group",
    host: "Lived experience mentor",
    seats: 5,
    capacity: 7,
    tags: ["Online", "Small group", "Anonymous optional"],
    description: "A quiet facilitated space for mothers who feel lonely at night."
  }
];

const defaultMentors = [
  {
    id: "mentor-aisha",
    name: "Aisha",
    badge: "PPD Survivor Mentor",
    match: 92,
    photo: "🌹",
    languages: "English / Malay",
    focus: ["Loneliness", "Guilt", "Identity changes", "Night anxiety"],
    bio: "Recovered after PPD with her first baby. Gentle listener, not a fixer. Available evenings."
  },
  {
    id: "mentor-claire",
    name: "Claire",
    badge: "Verified Mentor",
    match: 87,
    photo: "🌙",
    languages: "English",
    focus: ["C-section recovery", "Body image", "Partner stress"],
    bio: "Mum of two. Warm and practical. Likes voice notes and scheduled weekly check-ins."
  },
  {
    id: "mentor-mei",
    name: "Mei",
    badge: "Lived Experience Mentor",
    match: 84,
    photo: "🌺",
    languages: "Mandarin / English",
    focus: ["Second baby", "Burnout", "Sleep deprivation"],
    bio: "Experienced mum who supports mothers through overwhelm and loss of routine."
  }
];

let breathingInterval = null;
let breathingSeconds = 120;
let groundingStep = 0;
let onboardingStep = 0;
let onboardingDraft = null;
let voiceTimer = null;
let voiceSeconds = 0;

const defaultState = () => ({
  activeTab: "care",
  onboardingComplete: DEMO_MODE,
  user: {
    name: "Maya",
    anonymousName: "BlushMoon",
    motherhoodStage: "0-3 months postpartum",
    supportIntent: ["private tools", "mentor"],
    role: "mentee",
    languages: ["English"],
    visibility: "Soft public",
    country: "Demo region"
  },
  moodValue: 5,
  selectedMoodTags: [],
  moodCheckins: [],
  journalEntries: [],
  epds: {
    current: 0,
    answers: {},
    completed: false,
    score: null,
    band: null,
    selfHarmFlag: false,
    completedAt: null
  },
  posts: cloneData(defaultPosts),
  userReactions: {},
  communityFilter: "All",
  communitySearch: "",
  topics: cloneData(defaultTopics),
  nearbyFilter: "Mothers",
  rsvps: {},
  waitlists: {},
  waves: {},
  savedMatches: {},
  savedPosts: {},
  mentorRequests: {},
  mentorProfile: {
    applied: false,
    verified: false,
    topics: []
  },
  menteeProfile: {
    completed: false,
    needs: []
  },
  privacy: {
    anonymousPosting: true,
    nearbyMatching: true,
    hideExactLocation: true,
    lockJournal: true,
    personalization: true,
    safetyMonitoring: false
  },
  notifications: {
    mood: true,
    journal: true,
    mentor: true,
    community: true,
    meetups: true,
    gentleDecline: true
  }
});

let state = loadState();

function loadState() {
  try {
    const raw = window.localStorage?.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const merged = mergeDefaults(defaultState(), parsed);
    if (DEMO_MODE) {
      merged.onboardingComplete = true;
      merged.activeTab = "care";
    }
    return merged;
  } catch (error) {
    return defaultState();
  }
}

function mergeDefaults(base, saved) {
  if (!saved || typeof saved !== "object") return base;
  const result = Array.isArray(base) ? [...base] : { ...base };
  Object.keys(saved).forEach((key) => {
    if (
      saved[key] &&
      typeof saved[key] === "object" &&
      !Array.isArray(saved[key]) &&
      base[key] &&
      typeof base[key] === "object" &&
      !Array.isArray(base[key])
    ) {
      result[key] = mergeDefaults(base[key], saved[key]);
    } else {
      result[key] = saved[key];
    }
  });
  return result;
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function saveState() {
  try {
    window.localStorage?.setItem(STORE_KEY, JSON.stringify(state));
  } catch (error) {
    // The prototype should continue to work even if browser storage is blocked.
  }
}

function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function minutesAgo(minutes) {
  return new Date(Date.now() - minutes * 60 * 1000).toISOString();
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatTime(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.max(1, Math.round(diff / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function currentMood() {
  return moodOptions[Number(state.moodValue)] || moodOptions[5];
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 2300);
}

function normalizePrototypeButtons(root = document) {
  root.querySelectorAll("button:not([type])").forEach((button) => {
    button.type = "button";
  });
}

function syncMoodTagButtons() {
  app.querySelectorAll("[data-action='toggle-mood-tag']").forEach((button) => {
    button.classList.toggle("selected", state.selectedMoodTags.includes(button.dataset.tag));
  });
}

function toggleMoodTag(tag) {
  state.selectedMoodTags = state.selectedMoodTags.includes(tag)
    ? state.selectedMoodTags.filter(item => item !== tag)
    : [...state.selectedMoodTags, tag];
  saveState();
  syncMoodTagButtons();
}

function setTab(tab) {
  state.activeTab = tab;
  saveState();
  renderApp({ preserveScroll: false });
}

function renderApp(options = {}) {
  const previousScrollTop = app.scrollTop;
  const shouldPreserveScroll = options.preserveScroll !== false;
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.tab === state.activeTab);
  });

  const subtitles = {
    care: "Your private care space",
    circle: "Your supportive mother circle",
    nearby: "Real-life support and mentors"
  };
  headerSubtitle.textContent = subtitles[state.activeTab] || "A softer place to feel supported";

  if (state.activeTab === "care") app.innerHTML = renderCareScreen();
  if (state.activeTab === "circle") app.innerHTML = renderCircleScreen();
  if (state.activeTab === "nearby") app.innerHTML = renderNearbyScreen();

  normalizePrototypeButtons(app);

  requestAnimationFrame(() => {
    app.scrollTop = shouldPreserveScroll ? previousScrollTop : 0;
  });
}

function renderCareScreen() {
  const mood = currentMood();
  const firstName = escapeHTML(state.user.name || "Mama");
  const epdsProgress = epdsProgressPercent();
  const epdsLabel = state.epds.completed
    ? `${state.epds.score}/30 - ${state.epds.band}`
    : epdsProgress > 0
      ? `${epdsProgress}% complete`
      : "Private 10-question check";

  return `
    <section class="screen care-screen">
      <article class="hero-card">
        <span class="eyebrow">✦ Today in Care</span>
        <h1>How is your heart today, ${firstName}?</h1>
        <p>You can check in privately. Nothing is shared unless you choose to share it.</p>
      </article>

      <article class="soft-card mood-card" id="moodCard" style="background:${mood.gradient}">
        <div class="card-row">
          <div>
            <span class="kicker">Daily mood check-in</span>
            <h2 class="screen-title">Name the feeling</h2>
          </div>
          <span class="pill safe">Private</span>
        </div>
        <div class="mood-label">
          <span class="mood-emoji" id="moodEmoji">${mood.emoji}</span>
          <div>
            <strong id="moodName">${mood.label}</strong>
            <small id="moodTone">${mood.tone}</small>
          </div>
        </div>
        <div class="slider-wrap">
          <input id="moodRange" type="range" min="0" max="8" value="${state.moodValue}" aria-label="Mood slider" />
          <div class="slider-labels"><span>Numb</span><span>Okay</span><span>Supported</span></div>
        </div>
        <div class="tag-grid" aria-label="Mood tags">
          ${moodTags.map(tag => `<button class="tag-btn ${state.selectedMoodTags.includes(tag) ? "selected" : ""}" data-action="toggle-mood-tag" data-tag="${escapeHTML(tag)}">${escapeHTML(tag)}</button>`).join("")}
        </div>
        <div class="btn-row stretch" style="margin-top:14px">
          <button class="btn primary" data-action="save-mood">Save check-in</button>
          <button class="btn secondary" data-action="open-tool" data-tool="breathing">2-min reset</button>
        </div>
      </article>

      <article class="insight-card">
        <div class="card-row">
          <div>
            <span class="kicker">Your week in feelings</span>
            <p class="text-muted small">Gentle pattern detection, never judgment.</p>
          </div>
          <button class="btn secondary" data-action="open-insights">View</button>
        </div>
        ${renderFlowerChart()}
        <p class="text-muted small">${renderMoodInsightCopy()}</p>
      </article>

      <article class="soft-card">
        <div class="card-row">
          <div>
            <span class="kicker">EPDS-style screening</span>
            <h2 class="screen-title">A gentle wellbeing check</h2>
          </div>
          <span class="pill ${state.epds.completed ? "safe" : ""}">${epdsLabel}</span>
        </div>
        <p class="text-muted">A private, guided screening-style flow with calm language, save-and-exit, and supportive next steps.</p>
        <div class="progress-wrap" aria-label="EPDS progress"><div class="progress-bar" style="width:${state.epds.completed ? 100 : epdsProgress}%"></div></div>
        <div class="btn-row stretch">
          <button class="btn primary" data-action="open-epds">${state.epds.completed ? "View results" : epdsProgress > 0 ? "Continue screening" : "Start screening"}</button>
          <button class="btn secondary" data-action="open-tool" data-tool="helplines">Helplines</button>
        </div>
      </article>

      <div class="section-title">
        <div>
          <h2>Gentle tools</h2>
          <p>Small exercises for hard moments.</p>
        </div>
      </div>
      <div class="tool-grid">
        ${supportTools.map(tool => `
          <button class="tool-card" data-action="open-tool" data-tool="${tool.id}">
            <span class="tool-icon">${tool.icon}</span>
            <span>
              <strong>${tool.title}</strong>
              <small>${tool.desc}</small>
            </span>
          </button>
        `).join("")}
      </div>

      <article class="soft-card">
        <div class="card-row">
          <div>
            <span class="kicker">Private journal</span>
            <h2 class="screen-title">A place to leave the day</h2>
          </div>
          <button class="btn secondary" data-action="open-tool" data-tool="journal">Write</button>
        </div>
        ${renderJournalPreview()}
      </article>

      <article class="notice-card">
        <span class="kicker">Smart recommendation</span>
        <p>${renderRecommendation()}</p>
        <div class="btn-row">
          <button class="btn secondary" data-action="switch-tab" data-tab="circle">Open Circle</button>
          <button class="btn secondary" data-action="switch-tab" data-tab="nearby">Find support</button>
        </div>
      </article>
    </section>
  `;
}

function renderFlowerChart() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const checkins = state.moodCheckins.slice(-7);
  const values = Array.from({ length: 7 }, (_, index) => {
    const item = checkins[index];
    return item ? Number(item.value) : null;
  });
  return `
    <div class="flower-chart" aria-label="Mood trend flower chart">
      ${days.map((day, index) => {
        const value = values[index];
        const height = value === null ? 18 : 20 + value * 6;
        const opacity = value === null ? .24 : .85;
        return `<div class="petal-col"><div class="petal" style="height:${height}px;opacity:${opacity}"></div><span>${day}</span></div>`;
      }).join("")}
    </div>
  `;
}

function renderMoodInsightCopy() {
  if (!state.moodCheckins.length) {
    return "Your first check-in will start a soft trend view. No pressure to be consistent.";
  }
  const recent = state.moodCheckins.slice(-5);
  const avg = recent.reduce((sum, item) => sum + Number(item.value), 0) / recent.length;
  if (avg <= 2.5) return "You have logged more heavy moments recently. Extra support may feel helpful tonight.";
  if (avg <= 4.5) return "Your recent check-ins look mixed. A short grounding exercise could help you notice what you need.";
  return "You have had some steadier moments. Saving what helped can make future hard days easier.";
}

function renderJournalPreview() {
  if (!state.journalEntries.length) {
    return `
      <div class="empty-state" style="margin-top:12px">
        <div class="empty-icon">✎</div>
        <h3>Your private space is ready</h3>
        <p>Write one line, record a voice-style note, or choose a prompt.</p>
        <button class="btn primary" data-action="open-tool" data-tool="journal">Write my first note</button>
      </div>
    `;
  }
  const latest = state.journalEntries[state.journalEntries.length - 1];
  return `
    <div class="notice-card" style="margin-top:12px">
      <span class="kicker">Latest entry - ${formatTime(latest.createdAt)}</span>
      <p>${escapeHTML(latest.content.slice(0, 140))}${latest.content.length > 140 ? "..." : ""}</p>
      <div class="btn-row">
        <button class="btn secondary" data-action="open-tool" data-tool="journal">Add another</button>
        <button class="btn ghost" data-action="open-journal-list">View all</button>
      </div>
    </div>
  `;
}

function renderRecommendation() {
  const mood = currentMood();
  if (state.epds.selfHarmFlag) {
    return "Because you shared a safety-related answer, Hera keeps immediate support one tap away. You deserve real-time help.";
  }
  if (state.epds.completed && state.epds.score >= 13) {
    return "Your screening suggests extra support could matter. Consider a professional conversation, mentor check-in, and a moderated support circle.";
  }
  if (["Lonely", "Overwhelmed", "No rest"].some(tag => state.selectedMoodTags.includes(tag))) {
    return "Hera noticed themes of loneliness or exhaustion. The Soft Room and evening mentor matches may be especially relevant.";
  }
  return `${mood.rec} Hera will keep suggestions soft and optional.`;
}

function epdsProgressPercent() {
  const count = Object.keys(state.epds.answers || {}).length;
  return Math.round((count / epdsQuestions.length) * 100);
}

function renderCircleScreen() {
  const query = state.communitySearch.trim().toLowerCase();
  const filteredPosts = state.posts.filter((post) => {
    const categoryMatch = state.communityFilter === "All" || post.category === state.communityFilter;
    const queryMatch = !query || `${post.title} ${post.body} ${post.category}`.toLowerCase().includes(query);
    return categoryMatch && queryMatch;
  });

  return `
    <section class="screen circle-screen">
      <article class="hero-card">
        <span class="eyebrow">☁ Community Support</span>
        <h1>You are not the only one</h1>
        <p>Read, post anonymously, and find mothers who understand the emotional side of motherhood.</p>
      </article>

      <div class="search-wrap">
        <input id="communitySearch" value="${escapeHTML(state.communitySearch)}" placeholder="Search sleep, guilt, loneliness..." aria-label="Search community" />
      </div>

      <div class="chip-row" aria-label="Community categories">
        ${communityCategories.map(category => `<button class="chip ${state.communityFilter === category ? "active" : ""}" data-action="set-community-filter" data-filter="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("")}
      </div>

      <article class="soft-card" style="background:linear-gradient(135deg, rgba(255,230,239,.92), rgba(242,236,255,.76))">
        <div class="card-row">
          <div>
            <span class="kicker">The Soft Room</span>
            <h2 class="screen-title">A moderated space for tender truths</h2>
          </div>
          <span class="pill safe">Heavily moderated</span>
        </div>
        <p class="text-muted">For feeling disconnected, lonely, guilty, changed, angry, or unlike yourself. Honest, hopeful, never shaming.</p>
        <div class="btn-row stretch">
          <button class="btn primary" data-action="create-post" data-safe-room="true">Post anonymously</button>
          <button class="btn secondary" data-action="open-soft-room-rules">Rules</button>
        </div>
      </article>

      <div class="section-title">
        <div>
          <h2>Today in Circle</h2>
          <p>${filteredPosts.length} supportive discussions</p>
        </div>
        <button class="btn secondary" data-action="create-post">New post</button>
      </div>

      <div class="card-stack">
        ${filteredPosts.length ? filteredPosts.map(renderPostCard).join("") : renderNoPostsState()}
      </div>

      <article class="soft-card">
        <div class="card-row">
          <div>
            <span class="kicker">Create together</span>
            <h2 class="screen-title">Topic voting</h2>
          </div>
          <button class="btn secondary" data-action="suggest-topic">Suggest</button>
        </div>
        <div class="card-stack" style="margin-top:12px">
          ${state.topics.map(topic => `
            <div class="card-row soft-card compact">
              <div>
                <strong>${escapeHTML(topic.name)}</strong>
                <div class="small text-muted">${topic.votes} mothers need this too - ${topic.status}</div>
              </div>
              <button class="btn secondary" data-action="vote-topic" data-id="${topic.id}">Vote</button>
            </div>
          `).join("")}
        </div>
      </article>
    </section>
  `;
}

function renderPostCard(post) {
  const reacted = state.userReactions[post.id] || {};
  return `
    <article class="post-card">
      <div class="post-top">
        <div class="author">
          <span class="avatar">${post.anonymous ? "♡" : post.author.slice(0, 1).toUpperCase()}</span>
          <div>
            <strong>${escapeHTML(post.anonymous ? "Anonymous mother" : post.author)}</strong>
            <small>${escapeHTML(post.category)} - ${formatTime(post.createdAt)}</small>
          </div>
        </div>
        <button class="icon-btn" data-action="report-content" data-id="${post.id}" aria-label="Report post">⋯</button>
      </div>
      <div class="chip-row">
        ${post.warning ? `<span class="pill warning">Trigger warning</span>` : ""}
        <span class="pill">${escapeHTML(post.need)}</span>
      </div>
      <h3>${escapeHTML(post.title)}</h3>
      <p>${escapeHTML(post.body)}</p>
      <div class="reaction-row">
        <button class="reaction-btn ${reacted.feel ? "active" : ""}" data-action="react-post" data-id="${post.id}" data-reaction="feel">I feel this ${post.reactions.feel}</button>
        <button class="reaction-btn ${reacted.love ? "active" : ""}" data-action="react-post" data-id="${post.id}" data-reaction="love">Sending love ${post.reactions.love}</button>
        <button class="reaction-btn ${reacted.alone ? "active" : ""}" data-action="react-post" data-id="${post.id}" data-reaction="alone">Not alone ${post.reactions.alone}</button>
      </div>
      <div class="btn-row">
        <button class="btn secondary" data-action="open-comments" data-id="${post.id}">${post.comments} replies</button>
        <button class="btn ghost" data-action="save-post" data-id="${post.id}">${state.savedPosts[post.id] ? "Saved" : "Save"}</button>
      </div>
    </article>
  `;
}

function renderNoPostsState() {
  return `
    <div class="empty-state">
      <div class="empty-icon">☁</div>
      <h3>This circle is quiet</h3>
      <p>You can be the first to open the door with a gentle post.</p>
      <button class="btn primary" data-action="create-post">Start a gentle post</button>
    </div>
  `;
}

function renderNearbyScreen() {
  return `
    <section class="screen nearby-screen">
      <article class="hero-card">
        <span class="eyebrow">✦ Active Support</span>
        <h1>Find gentle support near you</h1>
        <p>Mother matching, small meetups, and lived-experience mentors with safety built in.</p>
      </article>

      <div class="chip-row" aria-label="Nearby sections">
        ${nearbyFilters.map(filter => `<button class="chip ${state.nearbyFilter === filter ? "active" : ""}" data-action="set-nearby-filter" data-filter="${filter}">${filter}</button>`).join("")}
      </div>

      ${state.nearbyFilter === "Mothers" ? renderMothersNearby() : ""}
      ${state.nearbyFilter === "Events" ? renderEventsNearby() : ""}
      ${state.nearbyFilter === "Mentors" ? renderMentorsNearby() : ""}

      <article class="notice-card">
        <span class="kicker">Safety built in</span>
        <p>Exact locations are hidden by default. Meetups encourage public places, verified hosts, trusted-contact sharing, and easy reporting.</p>
        <button class="btn secondary" data-action="open-safety-checklist">View checklist</button>
      </article>
    </section>
  `;
}

function renderMothersNearby() {
  return `
    <div class="section-title">
      <div>
        <h2>Mothers nearby</h2>
        <p>Sorted by emotional support fit, not popularity.</p>
      </div>
      <button class="btn secondary" data-action="open-match-preferences">Filters</button>
    </div>
    <div class="card-stack">
      ${defaultMothers.map(mom => `
        <article class="match-card">
          <div class="profile-line">
            <div class="author">
              <span class="match-photo">${mom.photo}</span>
              <div>
                <h3 style="margin:0 0 4px">${mom.name}, ${mom.age}</h3>
                <small class="text-muted">${mom.baby} - ${mom.location}</small>
              </div>
            </div>
            <span class="score-badge">${mom.match}%</span>
          </div>
          <p class="text-muted" style="margin:0;line-height:1.45">${mom.bio}</p>
          <div class="chip-row">${mom.tags.map(tag => `<span class="pill">${tag}</span>`).join("")}</div>
          <div class="btn-row stretch">
            <button class="btn primary" data-action="wave-mother" data-id="${mom.id}">${state.waves[mom.id] ? "Waved" : "Wave"}</button>
            <button class="btn secondary" data-action="message-user" data-name="${mom.name}">Message</button>
            <button class="btn ghost" data-action="save-match" data-id="${mom.id}">${state.savedMatches[mom.id] ? "Saved" : "Save"}</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderEventsNearby() {
  return `
    <div class="section-title">
      <div>
        <h2>Baby-friendly meetups</h2>
        <p>Low-pressure activities with gentle reminders.</p>
      </div>
      <button class="btn secondary" data-action="create-event">Host</button>
    </div>
    <div class="card-stack">
      ${defaultEvents.map(event => {
        const isFull = event.seats >= event.capacity;
        const joined = state.rsvps[event.id];
        const waitlisted = state.waitlists[event.id];
        return `
          <article class="event-card">
            <div class="profile-line">
              <div class="author">
                <div class="event-date"><strong>${event.day}</strong><span>${event.month}</span></div>
                <div>
                  <h3 style="margin:0 0 4px">${event.title}</h3>
                  <small class="text-muted">${event.time} - ${event.place}</small>
                </div>
              </div>
              <span class="pill ${isFull ? "warning" : "safe"}">${event.seats}/${event.capacity}</span>
            </div>
            <p class="text-muted" style="margin:0;line-height:1.45">${event.description}</p>
            <div class="chip-row">${event.tags.map(tag => `<span class="pill">${tag}</span>`).join("")}</div>
            <div class="btn-row stretch">
              <button class="btn primary" data-action="rsvp-event" data-id="${event.id}" ${isFull ? "data-full='true'" : ""}>${joined ? "Going" : waitlisted ? "Waitlisted" : isFull ? "Join waitlist" : "RSVP"}</button>
              <button class="btn secondary" data-action="event-details" data-id="${event.id}">Details</button>
              <button class="btn ghost" data-action="event-chat" data-id="${event.id}">Chat</button>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;
}

function renderMentorsNearby() {
  return `
    <div class="section-title">
      <div>
        <h2>Mentor matches</h2>
        <p>Recovered and experienced mothers offering lived-experience support.</p>
      </div>
      <button class="btn secondary" data-action="mentee-survey">Survey</button>
    </div>
    <article class="soft-card">
      <div class="card-row">
        <div>
          <span class="kicker">Mentorship philosophy</span>
          <p class="text-muted" style="margin:4px 0 0">Mentors listen, encourage, share lived experience, and help you feel less alone. They do not diagnose.</p>
        </div>
      </div>
      <div class="btn-row" style="margin-top:12px">
        <button class="btn secondary" data-action="mentor-application">Become a mentor</button>
        <button class="btn ghost" data-action="mentor-dashboard">Mentor dashboard</button>
      </div>
    </article>
    <div class="card-stack">
      ${defaultMentors.map(mentor => `
        <article class="match-card">
          <div class="profile-line">
            <div class="author">
              <span class="match-photo">${mentor.photo}</span>
              <div>
                <h3 style="margin:0 0 4px">${mentor.name}</h3>
                <small class="text-muted">${mentor.badge} - ${mentor.languages}</small>
              </div>
            </div>
            <span class="score-badge">${mentor.match}%</span>
          </div>
          <p class="text-muted" style="margin:0;line-height:1.45">${mentor.bio}</p>
          <div class="chip-row">${mentor.focus.map(tag => `<span class="pill">${tag}</span>`).join("")}</div>
          <div class="btn-row stretch">
            <button class="btn primary" data-action="request-mentor" data-id="${mentor.id}">${state.mentorRequests[mentor.id] ? "Requested" : "Request"}</button>
            <button class="btn secondary" data-action="message-user" data-name="${mentor.name}">Message</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function openModal(html, options = {}) {
  clearBreathingTimer();
  clearVoiceTimer();
  const previousPanel = modalRoot.querySelector(".modal-panel, .bottom-sheet");
  const previousScrollTop = previousPanel?.scrollTop || 0;
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="${options.locked ? "" : "close-modal"}">
      <section class="modal-panel" role="dialog" aria-modal="true">
        ${html}
      </section>
    </div>
  `;
  normalizePrototypeButtons(modalRoot);
  if (options.preserveScroll) {
    requestAnimationFrame(() => {
      const panel = modalRoot.querySelector(".modal-panel");
      if (panel) panel.scrollTop = previousScrollTop;
    });
  }
}

function openBottomSheet(html) {
  modalRoot.innerHTML = `
    <div class="modal-backdrop" data-action="close-modal">
      <section class="bottom-sheet" role="dialog" aria-modal="true">
        ${html}
      </section>
    </div>
  `;
  normalizePrototypeButtons(modalRoot);
}

function closeModal() {
  clearBreathingTimer();
  clearVoiceTimer();
  modalRoot.innerHTML = "";
}

function modalHeader(title, subtitle = "", close = true) {
  return `
    <div class="modal-header">
      <div>
        <h2>${title}</h2>
        ${subtitle ? `<p>${subtitle}</p>` : ""}
      </div>
      ${close ? `<button class="close-btn" data-action="close-modal" aria-label="Close">×</button>` : ""}
    </div>
  `;
}

function openSupportSheet() {
  openBottomSheet(`
    ${modalHeader("What kind of support would help?", "Choose the smallest next step. Nothing here is too little.")}
    <div class="modal-body">
      <button class="card-button" data-action="open-tool" data-tool="breathing"><span>○ Calm my body</span><span class="arrow">›</span></button>
      <button class="card-button" data-action="switch-tab" data-tab="nearby"><span>♡ Find a mentor</span><span class="arrow">›</span></button>
      <button class="card-button" data-action="create-post" data-safe-room="true"><span>☁ Post anonymously</span><span class="arrow">›</span></button>
      <button class="card-button" data-action="open-tool" data-tool="journal"><span>✎ Write privately</span><span class="arrow">›</span></button>
      <button class="card-button" data-action="open-tool" data-tool="helplines"><span>☎ Show helplines</span><span class="arrow">›</span></button>
      <button class="btn danger full" data-action="crisis-support">I feel unsafe</button>
    </div>
  `);
}

function openPrivacyModal() {
  openModal(`
    ${modalHeader("Privacy controls", "Hera is private by default. You choose what becomes visible.")}
    <div class="modal-body">
      ${privacyToggle("anonymousPosting", "Anonymous posting", "Use your anonymous name in communities.")}
      ${privacyToggle("nearbyMatching", "Nearby matching", "Allow mother and meetup matching in your area.")}
      ${privacyToggle("hideExactLocation", "Hide exact location", "Show city or approximate distance only.")}
      ${privacyToggle("lockJournal", "Lock journal", "Prototype setting for Face ID / passcode lock.")}
      ${privacyToggle("personalization", "Personalized recommendations", "Use mood and preferences for soft suggestions.")}
      ${privacyToggle("safetyMonitoring", "Opt-in journal safety monitoring", "Private journal stays private unless this is turned on.")}
      <button class="btn secondary full" data-action="reset-demo">Reset demo data</button>
    </div>
  `);
}

function privacyToggle(key, label, desc) {
  return `
    <label class="toggle-row">
      <div><strong>${label}</strong><span>${desc}</span></div>
      <span class="switch"><input type="checkbox" data-action="toggle-privacy" data-key="${key}" ${state.privacy[key] ? "checked" : ""}><i></i></span>
    </label>
  `;
}

function openNotificationsModal() {
  openModal(`
    ${modalHeader("Gentle notifications", "No shame streaks. No pressure. Just soft reminders when support may help.")}
    <div class="modal-body">
      ${notificationToggle("mood", "Mood check-in", "A gentle daily question, never a demand.")}
      ${notificationToggle("journal", "Evening journal", "Leave one feeling here instead of carrying it all night.")}
      ${notificationToggle("mentor", "Mentor check-ins", "Notes, scheduled calls, and kind replies.")}
      ${notificationToggle("community", "Community replies", "When someone responds with support.")}
      ${notificationToggle("meetups", "Meetup reminders", "RSVP, waitlist, and safety checklist reminders.")}
      ${notificationToggle("gentleDecline", "Tender trend support", "If check-ins look heavier, suggest extra support.")}
      <div class="notice-card">
        <span class="kicker">Example</span>
        <p>You have seemed tender lately. Would extra support feel helpful tonight?</p>
        <div class="btn-row"><button class="btn secondary" data-action="open-tool" data-tool="breathing">Open calming tool</button><button class="btn secondary" data-action="switch-tab" data-tab="nearby">Message mentor</button></div>
      </div>
    </div>
  `);
}

function notificationToggle(key, label, desc) {
  return `
    <label class="toggle-row">
      <div><strong>${label}</strong><span>${desc}</span></div>
      <span class="switch"><input type="checkbox" data-action="toggle-notification" data-key="${key}" ${state.notifications[key] ? "checked" : ""}><i></i></span>
    </label>
  `;
}

function openOnboarding() {
  onboardingStep = 0;
  onboardingDraft = {
    name: state.user.name || "Maya",
    anonymousName: state.user.anonymousName || "BlushMoon",
    motherhoodStage: state.user.motherhoodStage || "0-3 months postpartum",
    emotions: [],
    supportIntent: [],
    role: state.user.role || "mentee",
    privacy: { ...state.privacy }
  };
  renderOnboardingStep();
}

function renderOnboardingStep() {
  const steps = [
    renderOnboardingWelcome,
    renderOnboardingSafety,
    renderOnboardingStage,
    renderOnboardingEmotions,
    renderOnboardingSupport,
    renderOnboardingMentor,
    renderOnboardingPrivacy
  ];
  openModal(steps[onboardingStep](), { locked: true });
}

function onboardingProgress() {
  const pct = Math.round(((onboardingStep + 1) / 7) * 100);
  return `<div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>`;
}

function renderOnboardingWelcome() {
  return `
    ${modalHeader("Welcome to Hera", "A softer space for the emotional side of motherhood.", false)}
    <div class="modal-body">
      <div class="hero-card" style="min-height:190px">
        <span class="eyebrow">♡ Soft, private, mother-led</span>
        <h1>You deserve care too.</h1>
        <p>Track feelings, find your circle, connect with mentors, and build real-life support.</p>
      </div>
      <button class="btn primary full" data-action="onboarding-next">Get started</button>
      <button class="btn secondary full" data-action="crisis-support">I need support now</button>
    </div>
  `;
}

function renderOnboardingSafety() {
  return `
    ${modalHeader("Support, not diagnosis", "Hera offers emotional tools, peer support, mentor connection, and screening guidance. It does not replace emergency care, therapy, or medical advice.", false)}
    <div class="modal-body">
      ${onboardingProgress()}
      <div class="notice-card">
        <span class="kicker">Gentle safety promise</span>
        <p>If you share that you may be unsafe, Hera will show immediate support options before anything else.</p>
      </div>
      <button class="btn primary full" data-action="onboarding-next">I understand</button>
      <button class="btn secondary full" data-action="crisis-support">Show urgent resources</button>
    </div>
  `;
}

function renderOnboardingStage() {
  const stages = ["Pregnant", "0-3 months postpartum", "3-6 months postpartum", "6-12 months postpartum", "1-3 years postpartum", "Toddler stage", "Preschool stage", "Supporting a mother"];
  return `
    ${modalHeader("Where are you in motherhood?", "This helps Hera suggest relevant support.", false)}
    <div class="modal-body">
      ${onboardingProgress()}
      <div class="form-grid">
        ${stages.map(stage => `<button class="option-card ${onboardingDraft.motherhoodStage === stage ? "selected" : ""}" data-action="onboarding-select" data-key="motherhoodStage" data-value="${stage}"><span><strong>${stage}</strong><small>${stage.includes("postpartum") ? "Postpartum support and emotional care" : "Personalized community and resources"}</small></span><span>♡</span></button>`).join("")}
      </div>
      <div class="btn-row stretch"><button class="btn secondary" data-action="onboarding-back">Back</button><button class="btn primary" data-action="onboarding-next">Continue</button></div>
    </div>
  `;
}

function renderOnboardingEmotions() {
  const emotions = ["Beautiful but hard", "Lonely", "Exhausting", "Overwhelming", "Numb", "Anxious", "Sad", "Angry", "Disconnected", "Hopeful", "I do not know"];
  return `
    ${modalHeader("What has motherhood felt like lately?", "Choose as many as feel true. No judgment.", false)}
    <div class="modal-body">
      ${onboardingProgress()}
      <div class="chip-row">
        ${emotions.map(emotion => `<button class="chip ${onboardingDraft.emotions.includes(emotion) ? "active" : ""}" data-action="onboarding-toggle" data-key="emotions" data-value="${emotion}">${emotion}</button>`).join("")}
      </div>
      <div class="btn-row stretch"><button class="btn secondary" data-action="onboarding-back">Back</button><button class="btn primary" data-action="onboarding-next">Continue</button></div>
    </div>
  `;
}

function renderOnboardingSupport() {
  const support = ["Private tools", "Talk to mothers", "Find a mentor", "Nearby mum friends", "Calming exercises", "Understand PPD", "Sleep and burnout support", "I am not sure"];
  return `
    ${modalHeader("What support would feel best?", "Hera will start with what feels safest, then grow with you.", false)}
    <div class="modal-body">
      ${onboardingProgress()}
      <div class="chip-row">
        ${support.map(item => `<button class="chip ${onboardingDraft.supportIntent.includes(item) ? "active" : ""}" data-action="onboarding-toggle" data-key="supportIntent" data-value="${item}">${item}</button>`).join("")}
      </div>
      <div class="btn-row stretch"><button class="btn secondary" data-action="onboarding-back">Back</button><button class="btn primary" data-action="onboarding-next">Continue</button></div>
    </div>
  `;
}

function renderOnboardingMentor() {
  const roles = [
    { value: "mentee", title: "I am looking for support", desc: "Find mentors, circles, and nearby mothers." },
    { value: "mentor", title: "I want to become a mentor", desc: "Offer lived-experience companionship." },
    { value: "both", title: "Both", desc: "Receive support and offer support later." },
    { value: "later", title: "Not right now", desc: "You can set this up anytime." }
  ];
  return `
    ${modalHeader("Mentor or mentee?", "Recovered mothers can become hope-filled mentors for mothers still struggling.", false)}
    <div class="modal-body">
      ${onboardingProgress()}
      ${roles.map(role => `<button class="option-card ${onboardingDraft.role === role.value ? "selected" : ""}" data-action="onboarding-select" data-key="role" data-value="${role.value}"><span><strong>${role.title}</strong><small>${role.desc}</small></span><span>✦</span></button>`).join("")}
      <div class="btn-row stretch"><button class="btn secondary" data-action="onboarding-back">Back</button><button class="btn primary" data-action="onboarding-next">Continue</button></div>
    </div>
  `;
}

function renderOnboardingPrivacy() {
  return `
    ${modalHeader("You control what others see", "Private by default. Softly social only when you choose.", false)}
    <div class="modal-body">
      ${onboardingProgress()}
      <div class="form-grid">
        <div class="field"><label>Display name</label><input id="onboardName" value="${escapeHTML(onboardingDraft.name)}" placeholder="Maya" /></div>
        <div class="field"><label>Anonymous name</label><input id="onboardAnon" value="${escapeHTML(onboardingDraft.anonymousName)}" placeholder="BlushMoon" /></div>
      </div>
      ${privacyToggleDraft("anonymousPosting", "Allow anonymous posting", "Post in Circle without showing your profile.")}
      ${privacyToggleDraft("nearbyMatching", "Show me in nearby matching", "Approximate location only.")}
      ${privacyToggleDraft("hideExactLocation", "Hide exact location", "Recommended for safety.")}
      ${privacyToggleDraft("lockJournal", "Lock private journal", "Prototype lock setting.")}
      <div class="btn-row stretch"><button class="btn secondary" data-action="onboarding-back">Back</button><button class="btn primary" data-action="finish-onboarding">Enter Hera</button></div>
    </div>
  `;
}

function privacyToggleDraft(key, label, desc) {
  return `
    <label class="toggle-row">
      <div><strong>${label}</strong><span>${desc}</span></div>
      <span class="switch"><input type="checkbox" data-action="onboarding-privacy" data-key="${key}" ${onboardingDraft.privacy[key] ? "checked" : ""}><i></i></span>
    </label>
  `;
}

function openEPDS() {
  if (state.epds.completed) {
    openEPDSResults();
    return;
  }
  if (epdsProgressPercent() === 0) {
    openModal(`
      ${modalHeader("A gentle wellbeing check", "This prototype uses EPDS-style scoring structure with non-official placeholder wording. Replace with licensed/approved EPDS text before production.")}
      <div class="modal-body">
        <div class="notice-card">
          <span class="kicker">Private and optional</span>
          <p>One question per screen, calming language, save-and-exit, and supportive results. This is not a diagnosis.</p>
        </div>
        <button class="btn primary full" data-action="epds-start">Start screening</button>
        <button class="btn secondary full" data-action="close-modal">Maybe later</button>
      </div>
    `);
  } else {
    renderEPDSQuestion();
  }
}

function renderEPDSQuestion() {
  const index = Number(state.epds.current || 0);
  const question = epdsQuestions[index];
  const currentAnswer = state.epds.answers[index];
  const progress = Math.round(((index + 1) / epdsQuestions.length) * 100);
  openModal(`
    ${modalHeader(`Question ${index + 1} of ${epdsQuestions.length}`, "Choose what feels closest. You can save and exit anytime.")}
    <div class="modal-body">
      <div class="progress-wrap"><div class="progress-bar" style="width:${progress}%"></div></div>
      ${question.safety ? `<div class="notice-card danger"><span class="kicker">Safety question</span><p>If anything here feels present, Hera will make immediate support easy to reach.</p></div>` : ""}
      <h3 style="margin:4px 0 0;font-size:20px;line-height:1.28">${question.text}</h3>
      <div class="form-grid">
        ${question.options.map((option, score) => `<button class="option-card ${Number(currentAnswer) === score ? "selected" : ""}" data-action="epds-answer" data-index="${index}" data-score="${score}"><span><strong>${option}</strong><small>Score ${score}</small></span><span>${Number(currentAnswer) === score ? "✓" : ""}</span></button>`).join("")}
      </div>
      <div class="btn-row stretch">
        <button class="btn secondary" data-action="epds-back" ${index === 0 ? "disabled" : ""}>Back</button>
        <button class="btn ghost" data-action="close-modal">Save and exit</button>
      </div>
    </div>
  `, { preserveScroll: true });
}

function answerEPDS(index, score) {
  state.epds.answers[index] = Number(score);
  if (epdsQuestions[index].safety && Number(score) > 0) {
    state.epds.selfHarmFlag = true;
    saveState();
    openCrisisModal("Thank you for answering honestly. Your safety matters right now.", true);
    return;
  }
  if (index < epdsQuestions.length - 1) {
    state.epds.current = index + 1;
    saveState();
    renderEPDSQuestion();
  } else {
    completeEPDS();
  }
}

function completeEPDS() {
  const score = Object.values(state.epds.answers).reduce((sum, value) => sum + Number(value), 0);
  state.epds.score = score;
  state.epds.completed = true;
  state.epds.completedAt = new Date().toISOString();
  if (state.epds.selfHarmFlag) {
    state.epds.band = "Immediate support recommended";
  } else if (score <= 8) {
    state.epds.band = "Light support";
  } else if (score <= 12) {
    state.epds.band = "Extra support may help";
  } else {
    state.epds.band = "Stronger support recommended";
  }
  saveState();
  openEPDSResults();
  renderApp();
}

function openEPDSResults() {
  const score = state.epds.score || 0;
  const supportCopy = state.epds.selfHarmFlag
    ? "Your answers included a safety concern. Hera recommends immediate real-time support and a trusted person or emergency service if you may be unsafe."
    : score <= 8
      ? "Your answers suggest lighter support may be enough right now, while still honoring hard days."
      : score <= 12
        ? "Your answers suggest you may deserve extra emotional support right now. A mentor, support circle, or healthcare conversation may help."
        : "Your answers suggest stronger support could matter. Consider speaking with a GP, OB-GYN, midwife, therapist, or local maternal mental health service.";
  const recs = state.epds.selfHarmFlag
    ? ["Show urgent support", "Contact trusted person", "Open calming mode"]
    : score <= 8
      ? ["Breathing exercise", "Journal prompt", "Sleep support"]
      : score <= 12
        ? ["Mentor match", "CBT reflection", "Soft Room post"]
        : ["Professional support", "Mentor companion", "Helplines"];
  openModal(`
    ${modalHeader("Your wellbeing check", "Supportive explanation, not a diagnosis.")}
    <div class="modal-body">
      <article class="hero-card" style="min-height:150px">
        <span class="eyebrow">Result</span>
        <h1>${score}/30</h1>
        <p>${escapeHTML(state.epds.band || "Saved result")}</p>
      </article>
      <p>${supportCopy}</p>
      <div class="chip-row">${recs.map(item => `<span class="pill safe">${item}</span>`).join("")}</div>
      <div class="btn-row stretch">
        <button class="btn primary" data-action="open-tool" data-tool="${state.epds.selfHarmFlag ? "helplines" : score <= 8 ? "breathing" : score <= 12 ? "cbt" : "helplines"}">${state.epds.selfHarmFlag ? "Show support" : "Try recommended tool"}</button>
        <button class="btn secondary" data-action="switch-tab" data-tab="nearby">Find mentor</button>
      </div>
      <button class="btn ghost full" data-action="reset-epds">Retake screening</button>
    </div>
  `);
}

function openTool(tool) {
  closeModal();
  if (tool === "breathing") openBreathingModal();
  if (tool === "grounding") openGroundingModal();
  if (tool === "journal") openJournalModal();
  if (tool === "cbt") openCBTModal();
  if (tool === "sleep") openSleepModal();
  if (tool === "helplines") openHelplinesModal();
}

function openBreathingModal() {
  breathingSeconds = 120;
  openModal(`
    ${modalHeader("Breathe with me", "A soft 2-minute reset. Follow the glow and let your shoulders drop.")}
    <div class="modal-body">
      <div class="breathe-scene"><div class="breathe-orb" id="breatheOrb">Breathe</div></div>
      <div class="timer" id="breathTimer">2:00</div>
      <div class="btn-row stretch">
        <button class="btn primary" data-action="breath-start">Start</button>
        <button class="btn secondary" data-action="breath-pause">Pause</button>
        <button class="btn ghost" data-action="breath-reset">Reset</button>
      </div>
      <button class="btn secondary full" data-action="open-tool" data-tool="journal">Journal what changed</button>
    </div>
  `);
}

function updateBreathTimer() {
  const el = document.getElementById("breathTimer");
  if (!el) return;
  const mins = Math.floor(breathingSeconds / 60);
  const secs = String(breathingSeconds % 60).padStart(2, "0");
  el.textContent = `${mins}:${secs}`;
}

function clearBreathingTimer() {
  if (breathingInterval) clearInterval(breathingInterval);
  breathingInterval = null;
}

function startBreathing() {
  const orb = document.getElementById("breatheOrb");
  if (orb) orb.classList.add("running");
  if (breathingInterval) return;
  breathingInterval = setInterval(() => {
    breathingSeconds = Math.max(0, breathingSeconds - 1);
    updateBreathTimer();
    if (breathingSeconds === 0) {
      clearBreathingTimer();
      if (orb) orb.classList.remove("running");
      showToast("You gave your body a moment of care.");
    }
  }, 1000);
}

function openGroundingModal() {
  groundingStep = 0;
  renderGroundingStep();
}

function renderGroundingStep() {
  const steps = [
    { title: "5 things you can see", prompt: "Look around softly. Name five things, even tiny ones." },
    { title: "4 things you can feel", prompt: "Notice fabric, floor, air, your own hands." },
    { title: "3 things you can hear", prompt: "Let sounds arrive without needing to fix them." },
    { title: "2 things you can smell", prompt: "Or two scents you remember if nothing is obvious." },
    { title: "1 kind thing", prompt: "Say one kind sentence to yourself as a mother." }
  ];
  const step = steps[groundingStep];
  openModal(`
    ${modalHeader("Come back to this moment", `Step ${groundingStep + 1} of ${steps.length}`)}
    <div class="modal-body">
      <div class="progress-wrap"><div class="progress-bar" style="width:${((groundingStep + 1) / steps.length) * 100}%"></div></div>
      <article class="hero-card" style="min-height:150px">
        <span class="eyebrow">Grounding</span>
        <h1>${step.title}</h1>
        <p>${step.prompt}</p>
      </article>
      <textarea id="groundingText" placeholder="Optional: type what you notice..."></textarea>
      <div class="btn-row stretch">
        <button class="btn secondary" data-action="grounding-back" ${groundingStep === 0 ? "disabled" : ""}>Back</button>
        <button class="btn primary" data-action="grounding-next">${groundingStep === steps.length - 1 ? "Finish" : "Next"}</button>
      </div>
      <button class="btn danger full" data-action="crisis-support">I need urgent help</button>
    </div>
  `);
}

function openJournalModal() {
  const prompts = [
    "What made today difficult?",
    "What is one thing you did well today?",
    "What support do you wish you had today?",
    "What do you need permission to feel?",
    "What would you say to another mother feeling this way?",
    "What did you survive today?"
  ];
  openModal(`
    ${modalHeader("Your private journal", "Only you can see this unless you choose to share.")}
    <div class="modal-body">
      <div class="chip-row">
        ${prompts.map(prompt => `<button class="chip" data-action="use-journal-prompt" data-prompt="${escapeHTML(prompt)}">${escapeHTML(prompt)}</button>`).join("")}
      </div>
      <textarea id="journalText" placeholder="Write freely. One sentence is enough."></textarea>
      <div class="btn-row stretch">
        <button class="btn primary" data-action="save-journal">Save private entry</button>
        <button class="btn secondary" data-action="voice-journal">Voice-style note</button>
      </div>
      <button class="btn ghost full" data-action="open-journal-list">View past entries</button>
    </div>
  `);
}

function openVoiceJournalModal() {
  voiceSeconds = 0;
  openModal(`
    ${modalHeader("Voice-style journal", "Prototype recording simulation. In production this would use secure audio storage and transcription.")}
    <div class="modal-body">
      <div class="breathe-scene"><div class="breathe-orb" id="voiceOrb">Speak</div></div>
      <div class="timer" id="voiceTimer">0:00</div>
      <textarea id="voiceTranscript" placeholder="Optional transcript or summary..."></textarea>
      <div class="btn-row stretch">
        <button class="btn primary" data-action="voice-start">Start</button>
        <button class="btn secondary" data-action="voice-stop">Stop</button>
        <button class="btn ghost" data-action="voice-save">Save</button>
      </div>
    </div>
  `);
}

function updateVoiceTimer() {
  const el = document.getElementById("voiceTimer");
  if (!el) return;
  const mins = Math.floor(voiceSeconds / 60);
  const secs = String(voiceSeconds % 60).padStart(2, "0");
  el.textContent = `${mins}:${secs}`;
}

function clearVoiceTimer() {
  if (voiceTimer) clearInterval(voiceTimer);
  voiceTimer = null;
}

function openJournalList() {
  openModal(`
    ${modalHeader("Past journal entries", "Private reflections saved on this device for the prototype.")}
    <div class="modal-body">
      ${state.journalEntries.length ? state.journalEntries.slice().reverse().map(entry => `
        <article class="notice-card">
          <span class="kicker">${formatTime(entry.createdAt)} - ${escapeHTML(entry.type || "text")}</span>
          <p>${escapeHTML(entry.content)}</p>
        </article>
      `).join("") : `
        <div class="empty-state"><div class="empty-icon">✎</div><h3>No entries yet</h3><p>Your private space is ready when you are.</p><button class="btn primary" data-action="open-tool" data-tool="journal">Write my first note</button></div>
      `}
    </div>
  `);
}

function openCBTModal() {
  openModal(`
    ${modalHeader("Soften the thought", "A CBT-style reflection to make a heavy thought less absolute.")}
    <div class="modal-body">
      <div class="field"><label>What thought feels heaviest?</label><textarea id="cbtThought" placeholder="Example: I am a terrible mother."></textarea></div>
      <div class="field"><label>What happened?</label><textarea id="cbtContext" placeholder="Name the moment without judging yourself."></textarea></div>
      <div class="field"><label>What would you say to another mother?</label><textarea id="cbtFriend" placeholder="Write with the kindness you would offer someone else."></textarea></div>
      <button class="btn primary full" data-action="generate-reframe">Generate softer reflection</button>
      <div id="reframeOutput"></div>
    </div>
  `);
}

function generateReframe() {
  const thought = document.getElementById("cbtThought")?.value.trim() || "I am failing";
  const friend = document.getElementById("cbtFriend")?.value.trim() || "You are overwhelmed, not broken";
  const output = `
    <article class="notice-card">
      <span class="kicker">Kinder, more balanced thought</span>
      <p>I am having the thought that "${escapeHTML(thought)}." This thought may be coming from exhaustion and pressure. A softer truth could be: ${escapeHTML(friend)}. I can need support and still be a loving mother.</p>
      <div class="btn-row"><button class="btn secondary" data-action="save-reframe">Save to journal</button><button class="btn ghost" data-action="switch-tab" data-tab="nearby">Share with mentor</button></div>
    </article>
  `;
  document.getElementById("reframeOutput").innerHTML = output;
  normalizePrototypeButtons(document.getElementById("reframeOutput"));
}

function openSleepModal() {
  openModal(`
    ${modalHeader("Sleep support", "For nights when rest comes in tiny pieces.")}
    <div class="modal-body">
      <button class="card-button" data-action="sleep-tip" data-tip="night"><span>☾ Night feed survival mode</span><span class="arrow">›</span></button>
      <button class="card-button" data-action="sleep-tip" data-tip="rest"><span>☁ Rest when sleep is impossible</span><span class="arrow">›</span></button>
      <button class="card-button" data-action="sleep-tip" data-tip="script"><span>♡ Ask for help script</span><span class="arrow">›</span></button>
      <div id="sleepTip" class="notice-card">
        <span class="kicker">Tiny recovery</span>
        <p>Choose one support card. Hera keeps this low-brightness and one-handed for tired nights.</p>
      </div>
    </div>
  `);
}

function showSleepTip(tip) {
  const copy = {
    night: "Lower the screen brightness, start breathing mode, and write one note: what is one thing I can stop trying to solve tonight?",
    rest: "If sleep is not possible, try horizontal rest: eyes closed, one hand on chest, no productivity. Rest still counts.",
    script: "Try: I am running on empty. Can you take the next feed / bottle wash / 30-minute baby shift so I can recover?"
  };
  const sleepTipEl = document.getElementById("sleepTip");
  sleepTipEl.innerHTML = `<span class="kicker">${tip === "night" ? "Night feed" : tip === "rest" ? "Rest" : "Help script"}</span><p>${copy[tip]}</p><div class="btn-row"><button class="btn secondary" data-action="open-tool" data-tool="breathing">Start breathing</button><button class="btn secondary" data-action="open-tool" data-tool="journal">Save note</button></div>`;
  normalizePrototypeButtons(sleepTipEl);
}

function openHelplinesModal() {
  openModal(`
    ${modalHeader("Immediate support", "For moments that need real-time help. Replace prototype placeholders with verified country-specific resources before launch.")}
    <div class="modal-body">
      <article class="notice-card danger">
        <span class="kicker">If you may be unsafe</span>
        <p>Call your local emergency number or go to the nearest emergency department. If there is any risk of harm to you or your baby, choose real-time help now.</p>
        <button class="btn danger full" data-action="fake-call" data-label="local emergency services">Call local emergency services</button>
      </article>
      <button class="card-button" data-action="fake-call" data-label="crisis line"><span>☎ Crisis line placeholder</span><span class="arrow">Call</span></button>
      <button class="card-button" data-action="fake-call" data-label="maternal mental health line"><span>♡ Maternal mental health line</span><span class="arrow">Call</span></button>
      <button class="card-button" data-action="trusted-contact"><span>✦ Contact trusted person</span><span class="arrow">Message</span></button>
      <button class="card-button" data-action="open-tool" data-tool="breathing"><span>○ Stay with calming exercise</span><span class="arrow">Start</span></button>
    </div>
  `);
}

function openCrisisModal(message = "You deserve immediate support. You do not have to handle this alone.", fromEpds = false) {
  openModal(`
    ${modalHeader("You deserve immediate support", message)}
    <div class="modal-body">
      <article class="notice-card danger">
        <span class="kicker">Safety first</span>
        <p>If you might hurt yourself, your baby, or someone else, contact emergency services now or move near another adult immediately.</p>
      </article>
      <button class="btn danger full" data-action="fake-call" data-label="local emergency services">Call emergency services</button>
      <button class="btn primary full" data-action="open-tool" data-tool="helplines">Show crisis helplines</button>
      <button class="btn secondary full" data-action="trusted-contact">Contact trusted person</button>
      <button class="btn ghost full" data-action="open-tool" data-tool="breathing">Stay with calming exercise</button>
      ${fromEpds ? `<button class="btn secondary full" data-action="epds-continue-after-safety">I am safe right now - continue screening</button>` : ""}
    </div>
  `);
}

function openInsightsModal() {
  openModal(`
    ${modalHeader("Mood insights", "Patterns are shown gently, never as judgment.")}
    <div class="modal-body">
      ${renderFlowerChart()}
      <article class="notice-card"><span class="kicker">Insight</span><p>${renderMoodInsightCopy()}</p></article>
      <article class="notice-card"><span class="kicker">Possible pattern</span><p>${state.moodCheckins.some(c => c.tags?.includes("Lonely")) ? "Loneliness appears in recent check-ins. Evening support circles may help." : "Once you log more check-ins, Hera can suggest times of day, support tools, and communities."}</p></article>
      <button class="btn primary full" data-action="open-tool" data-tool="journal">Journal about this</button>
    </div>
  `);
}

function openCreatePostModal(safeRoom = false) {
  openModal(`
    ${modalHeader(safeRoom ? "Post in The Soft Room" : "Create a gentle post", "Choose what kind of support you want so replies meet you well.")}
    <div class="modal-body">
      <div class="field"><label>Title</label><input id="postTitle" placeholder="What are you carrying today?" /></div>
      <div class="field"><label>Your post</label><textarea id="postBody" placeholder="You can be honest here. Use trigger warnings if needed."></textarea></div>
      <div class="field"><label>Category</label><select id="postCategory">${communityCategories.filter(c => c !== "All").map(c => `<option ${safeRoom && c === "PPD support" ? "selected" : ""}>${c}</option>`).join("")}</select></div>
      <div class="field"><label>What do you need?</label><select id="postNeed"><option>I just need to be heard</option><option>I want advice</option><option>I want encouragement</option><option>I want practical tips</option><option>I want similar stories</option><option>I need urgent support</option></select></div>
      <label class="toggle-row"><div><strong>Post anonymously</strong><span>Use your anonymous community identity.</span></div><span class="switch"><input id="postAnon" type="checkbox" checked><i></i></span></label>
      <label class="toggle-row"><div><strong>Add trigger warning</strong><span>Softly prepares readers for tender content.</span></div><span class="switch"><input id="postWarning" type="checkbox"><i></i></span></label>
      <button class="btn primary full" data-action="submit-post">Post to Circle</button>
      <button class="btn secondary full" data-action="save-post-as-journal">Save as private journal instead</button>
    </div>
  `);
}

function detectSafetyLanguage(text) {
  const unsafeWords = ["suicide", "kill myself", "hurt myself", "harm myself", "hurt my baby", "harm my baby", "end my life", "unsafe"];
  const lower = text.toLowerCase();
  return unsafeWords.some(word => lower.includes(word));
}

function submitPost() {
  const title = document.getElementById("postTitle")?.value.trim();
  const body = document.getElementById("postBody")?.value.trim();
  const category = document.getElementById("postCategory")?.value || "PPD support";
  const need = document.getElementById("postNeed")?.value || "I just need to be heard";
  const anonymous = document.getElementById("postAnon")?.checked ?? true;
  const warning = document.getElementById("postWarning")?.checked ?? false;

  if (!title || !body) {
    showToast("Add a title and a few words first.");
    return;
  }

  if (need === "I need urgent support" || detectSafetyLanguage(`${title} ${body}`)) {
    openModal(`
      ${modalHeader("This sounds really heavy", "Before posting, would immediate support help?")}
      <div class="modal-body">
        <article class="notice-card danger"><span class="kicker">Safety check</span><p>Hera can still save your words, but real-time support should be easy to reach if you may be unsafe.</p></article>
        <button class="btn danger full" data-action="crisis-support">Show urgent support</button>
        <button class="btn primary full" data-action="confirm-sensitive-post" data-title="${escapeHTML(title)}" data-body="${escapeHTML(body)}" data-category="${escapeHTML(category)}" data-need="${escapeHTML(need)}" data-anonymous="${anonymous}" data-warning="true">Post with support warning</button>
        <button class="btn secondary full" data-action="save-sensitive-journal" data-body="${escapeHTML(body)}">Save as private journal</button>
      </div>
    `);
    return;
  }

  addPost({ title, body, category, need, anonymous, warning });
}

function addPost({ title, body, category, need, anonymous, warning }) {
  state.posts.unshift({
    id: uid("post"),
    author: anonymous ? state.user.anonymousName : state.user.name,
    anonymous,
    category,
    title,
    body,
    need,
    warning,
    reactions: { feel: 0, love: 0, helpful: 0, alone: 0 },
    comments: 0,
    createdAt: new Date().toISOString()
  });
  saveState();
  closeModal();
  state.activeTab = "circle";
  renderApp();
  showToast("Posted gently to Circle.");
}

function openComments(postId) {
  const post = state.posts.find(p => p.id === postId);
  if (!post) return;
  openModal(`
    ${modalHeader("Supportive replies", "Prototype comment view with moderation actions.")}
    <div class="modal-body">
      ${renderPostCard(post)}
      <article class="notice-card"><span class="kicker">Pinned reminder</span><p>Offer empathy first. No shaming, fear-based advice, or medical claims.</p></article>
      <div class="timeline">
        <div class="timeline-step"><span>♡</span><div><strong>Anonymous mother</strong><p class="text-muted" style="margin:4px 0 0">I felt this too. You are not a bad mother for missing your old self.</p></div></div>
        <div class="timeline-step"><span>✦</span><div><strong>Verified mentor</strong><p class="text-muted" style="margin:4px 0 0">Would comfort or practical support feel better tonight?</p></div></div>
      </div>
      <textarea id="commentText" placeholder="Reply with support..."></textarea>
      <button class="btn primary full" data-action="submit-comment" data-id="${post.id}">Send supportive reply</button>
    </div>
  `);
}

function openSoftRoomRules() {
  openModal(`
    ${modalHeader("The Soft Room rules", "Honest vulnerability, hopeful framing, strong safety moderation.")}
    <div class="modal-body timeline">
      ${["No shaming about feeding, birth, parenting style, bodies, or emotions.", "Use trigger warnings for tender or intense topics.", "Do not give medical instructions or dismiss professional care.", "Graphic harm content is routed to crisis support and human review.", "Replies should ask: comfort, advice, or companionship?"].map((item, index) => `<div class="timeline-step"><span>${index + 1}</span><div><strong>${item}</strong></div></div>`).join("")}
      <button class="btn primary full" data-action="create-post" data-safe-room="true">Post anonymously</button>
    </div>
  `);
}

function openSuggestTopic() {
  openModal(`
    ${modalHeader("Suggest a topic", "Mothers can vote before a new community is opened.")}
    <div class="modal-body">
      <div class="field"><label>Topic name</label><input id="topicName" placeholder="Example: Formula feeding without shame" /></div>
      <div class="field"><label>Why it matters</label><textarea id="topicWhy" placeholder="What need would this community meet?"></textarea></div>
      <button class="btn primary full" data-action="submit-topic">Submit for voting</button>
    </div>
  `);
}

function openReportModal(targetId) {
  openModal(`
    ${modalHeader("Report or save boundaries", "Moderators review safety, shaming, misinformation, and predatory behavior.")}
    <div class="modal-body">
      ${["Self-harm or harm to baby", "Medical misinformation", "Shaming or bullying", "Graphic content", "Spam or predatory behavior"].map(reason => `<button class="option-card" data-action="submit-report" data-id="${targetId}" data-reason="${reason}"><span><strong>${reason}</strong><small>Send to moderation queue</small></span><span>›</span></button>`).join("")}
      <button class="btn secondary full" data-action="block-user">Block this user</button>
    </div>
  `);
}

function openMessageModal(name) {
  openModal(`
    ${modalHeader(`Message ${escapeHTML(name)}`, "Safe messaging with voice notes, check-ins, and reporting tools.")}
    <div class="modal-body">
      <article class="notice-card"><span class="kicker">Icebreaker</span><p>Do you want comfort, advice, or company today?</p></article>
      <div class="timeline">
        <div class="timeline-step"><span>♡</span><div><strong>${escapeHTML(name)}</strong><p class="text-muted" style="margin:4px 0 0">Hi, I am glad you reached out. What kind of support would feel best?</p></div></div>
      </div>
      <textarea id="dmText" placeholder="Write a gentle message..."></textarea>
      <div class="btn-row stretch">
        <button class="btn primary" data-action="send-dm">Send</button>
        <button class="btn secondary" data-action="voice-journal">Voice note</button>
      </div>
      <button class="btn ghost full" data-action="report-content" data-id="dm">Report safety concern</button>
    </div>
  `);
}

function openMatchPreferences() {
  openModal(`
    ${modalHeader("Match preferences", "Choose what feels safe and realistic for your energy.")}
    <div class="modal-body">
      <div class="field"><label>Preferred availability</label><select><option>Evenings</option><option>Mornings</option><option>Weekends</option><option>Flexible</option></select></div>
      <div class="field"><label>Communication style</label><select><option>Gentle texting</option><option>Voice notes</option><option>Quiet walks</option><option>Practical advice</option></select></div>
      ${privacyToggle("nearbyMatching", "Allow nearby matching", "Turn off anytime.")}
      ${privacyToggle("hideExactLocation", "Hide exact location", "Recommended.")}
      <button class="btn primary full" data-action="close-modal">Save preferences</button>
    </div>
  `);
}

function openEventDetails(eventId) {
  const event = defaultEvents.find(e => e.id === eventId);
  if (!event) return;
  openModal(`
    ${modalHeader(event.title, `${event.type} - ${event.time}`)}
    <div class="modal-body">
      <article class="hero-card" style="min-height:150px">
        <span class="eyebrow">${event.host}</span>
        <h1>${event.place}</h1>
        <p>${event.description}</p>
      </article>
      <div class="chip-row">${event.tags.map(tag => `<span class="pill">${tag}</span>`).join("")}</div>
      <div class="timeline">
        <div class="timeline-step"><span>1</span><div><strong>RSVP</strong><p class="text-muted" style="margin:4px 0 0">Join, waitlist, or save for later.</p></div></div>
        <div class="timeline-step"><span>2</span><div><strong>Event chat</strong><p class="text-muted" style="margin:4px 0 0">Coordinate gently before arrival.</p></div></div>
        <div class="timeline-step"><span>3</span><div><strong>Safety checklist</strong><p class="text-muted" style="margin:4px 0 0">Public location, trusted contact, no pressure to stay.</p></div></div>
      </div>
      <div class="btn-row stretch"><button class="btn primary" data-action="rsvp-event" data-id="${event.id}" ${event.seats >= event.capacity ? "data-full='true'" : ""}>${event.seats >= event.capacity ? "Join waitlist" : "RSVP"}</button><button class="btn secondary" data-action="event-chat" data-id="${event.id}">Open chat</button></div>
    </div>
  `);
}

function openEventChat(eventId) {
  const event = defaultEvents.find(e => e.id === eventId);
  openModal(`
    ${modalHeader(`${event ? event.title : "Event"} chat`, "For coordination and gentle support only.")}
    <div class="modal-body">
      <article class="notice-card"><span class="kicker">Chat rules</span><p>No judgment, spam, unsafe advice, or pressure. Report anything that feels off.</p></article>
      <div class="timeline">
        <div class="timeline-step"><span>H</span><div><strong>Host</strong><p class="text-muted" style="margin:4px 0 0">We will meet near the main entrance. Strollers and late arrivals welcome.</p></div></div>
        <div class="timeline-step"><span>M</span><div><strong>Mother nearby</strong><p class="text-muted" style="margin:4px 0 0">I may be quiet at first, but I am coming.</p></div></div>
      </div>
      <textarea placeholder="Ask the host or say hello..."></textarea>
      <div class="btn-row stretch"><button class="btn primary" data-action="send-dm">Send</button><button class="btn secondary" data-action="open-safety-checklist">Safety checklist</button></div>
    </div>
  `);
}

function openSafetyChecklist() {
  openModal(`
    ${modalHeader("Meetup safety checklist", "Designed for tired mothers and real-world trust.")}
    <div class="modal-body timeline">
      ${["Meet in public or verified partner spaces.", "Hide exact home location and use approximate distance.", "Share event details with a trusted person.", "Use event chat before meeting.", "Leave anytime without explaining.", "Report unsafe behavior immediately."].map((item, index) => `<div class="timeline-step"><span>${index + 1}</span><div><strong>${item}</strong></div></div>`).join("")}
      <button class="btn primary full" data-action="trusted-contact">Share with trusted contact</button>
    </div>
  `);
}

function openMenteeSurvey() {
  openModal(`
    ${modalHeader("Mentee support survey", "Help Hera match you with someone who fits your needs.")}
    <div class="modal-body">
      <div class="field"><label>What support are you looking for?</label><select id="menteeNeed"><option>Emotional support</option><option>Advice</option><option>Companionship</option><option>Practical motherhood tips</option></select></div>
      <div class="field"><label>Biggest struggle right now</label><textarea id="menteeStruggle" placeholder="Loneliness, guilt, sleep, anxiety, identity changes..."></textarea></div>
      <div class="field"><label>Preferred mentor personality</label><select id="menteePersonality"><option>Gentle listener</option><option>Practical encourager</option><option>Warm big-sister energy</option><option>Calm and structured</option></select></div>
      <button class="btn primary full" data-action="save-mentee-survey">Find my mentor matches</button>
    </div>
  `);
}

function openMentorApplication() {
  openModal(`
    ${modalHeader("Become a mentor", "For mothers who can offer empathy, listening, encouragement, and lived experience.")}
    <div class="modal-body">
      <div class="field"><label>Challenges you have overcome</label><textarea id="mentorChallenges" placeholder="PPD, anxiety, loneliness, burnout, NICU, breastfeeding stress..."></textarea></div>
      <div class="field"><label>Topics you are comfortable supporting</label><textarea id="mentorTopics" placeholder="Guilt, identity changes, sleep deprivation..."></textarea></div>
      <div class="field"><label>Preferred communication style</label><select id="mentorStyle"><option>Text check-ins</option><option>Voice notes</option><option>Scheduled calls</option><option>Video calls</option></select></div>
      <label class="toggle-row"><div><strong>I agree to mentor safety training</strong><span>Mentors do not diagnose or replace clinical care.</span></div><span class="switch"><input id="mentorTraining" type="checkbox"><i></i></span></label>
      <button class="btn primary full" data-action="submit-mentor-application">Submit mentor application</button>
    </div>
  `);
}

function openMentorDashboard() {
  const hasApplied = state.mentorProfile.applied;
  openModal(`
    ${modalHeader("Mentor dashboard", "Browse support requests, manage check-ins, and respect capacity.")}
    <div class="modal-body">
      ${hasApplied ? `<span class="pill safe">Application saved</span>` : `<article class="notice-card"><span class="kicker">Not active yet</span><p>Complete a mentor application and safety training before accepting mentees.</p></article>`}
      <article class="soft-card compact">
        <div class="card-row"><div><strong>New support request</strong><div class="small text-muted">Compatibility 91% - loneliness, guilt, 3-month postpartum</div></div><span class="score-badge">91%</span></div>
        <p class="text-muted">Prefers gentle texting and a mentor who has experienced PPD recovery.</p>
        <div class="btn-row"><button class="btn primary" data-action="accept-mentee" ${!hasApplied ? "disabled" : ""}>Accept</button><button class="btn secondary" data-action="decline-mentee">Decline gently</button></div>
      </article>
      <article class="soft-card compact">
        <div class="card-row"><div><strong>Scheduled check-in</strong><div class="small text-muted">Tomorrow, 8:30 PM</div></div><span class="pill">Voice note</span></div>
        <button class="btn secondary full" data-action="message-user" data-name="Mentee">Open conversation</button>
      </article>
    </div>
  `);
}

function simulateLoading(message, done) {
  openModal(`
    <div class="loading-card">
      <div class="loading-petals"><i></i><i></i><i></i><i></i></div>
      <div>
        <h2 style="margin:0 0 8px">${message}</h2>
        <p class="text-muted">Hera is preparing this gently.</p>
      </div>
    </div>
  `, { locked: true });
  setTimeout(done, 850);
}

function resetDemo() {
  localStorage.removeItem(STORE_KEY);
  state = defaultState();
  closeModal();
  renderApp({ preserveScroll: false });
  openOnboarding();
  showToast("Demo reset.");
}

function saveMoodCheckin() {
  const mood = currentMood();
  state.moodCheckins.push({
    id: uid("mood"),
    value: Number(state.moodValue),
    label: mood.label,
    emoji: mood.emoji,
    tags: [...state.selectedMoodTags],
    createdAt: new Date().toISOString()
  });
  state.selectedMoodTags = [];
  saveState();
  syncMoodTagButtons();
  showToast("Mood check-in saved privately.");
}

function updateMoodUI(value) {
  state.moodValue = Number(value);
  const mood = currentMood();
  const card = document.getElementById("moodCard");
  const emoji = document.getElementById("moodEmoji");
  const name = document.getElementById("moodName");
  const tone = document.getElementById("moodTone");
  if (card) card.style.background = mood.gradient;
  if (emoji) emoji.textContent = mood.emoji;
  if (name) name.textContent = mood.label;
  if (tone) tone.textContent = mood.tone;
  saveState();
}

function saveJournal(content, type = "text") {
  const clean = content.trim();
  if (!clean) {
    showToast("Write one line first.");
    return false;
  }
  state.journalEntries.push({
    id: uid("journal"),
    type,
    content: clean,
    mood: currentMood().label,
    createdAt: new Date().toISOString(),
    private: true
  });
  saveState();
  renderApp();
  showToast("Saved privately to journal.");
  return true;
}

function trustedContact() {
  showToast("Prototype: trusted contact flow would open SMS/contact picker.");
}

function fakeCall(label) {
  showToast(`Prototype: would connect to ${label}.`);
}

function handleClick(event) {
  const nav = event.target.closest(".nav-item");
  if (nav?.dataset.tab) {
    event.preventDefault();
    event.stopPropagation();
    setTab(nav.dataset.tab);
    return;
  }

  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;
  event.preventDefault();
  event.stopPropagation();

  if (actionEl.classList.contains("modal-backdrop") && event.target !== actionEl) {
    return;
  }

  const action = actionEl.dataset.action;
  if (!action) return;

  if (action === "close-modal") closeModal();
  if (action === "switch-tab") {
    closeModal();
    setTab(actionEl.dataset.tab);
  }
  if (action === "open-tool") openTool(actionEl.dataset.tool);
  if (action === "save-mood") saveMoodCheckin();
  if (action === "toggle-mood-tag") {
    toggleMoodTag(actionEl.dataset.tag);
  }
  if (action === "open-insights") openInsightsModal();
  if (action === "open-epds") openEPDS();
  if (action === "epds-start") {
    state.epds.current = Number(Object.keys(state.epds.answers).sort((a, b) => Number(a) - Number(b)).find((key, idx) => Number(key) !== idx) || Object.keys(state.epds.answers).length || 0);
    saveState();
    renderEPDSQuestion();
  }
  if (action === "epds-answer") answerEPDS(Number(actionEl.dataset.index), Number(actionEl.dataset.score));
  if (action === "epds-back") {
    state.epds.current = Math.max(0, Number(state.epds.current || 0) - 1);
    saveState();
    renderEPDSQuestion();
  }
  if (action === "epds-continue-after-safety") {
    const answered = Object.keys(state.epds.answers).map(Number);
    const next = Math.min(epdsQuestions.length - 1, Math.max(...answered, 0) + 1);
    state.epds.current = next;
    saveState();
    if (next >= epdsQuestions.length - 1 && state.epds.answers[next] !== undefined) completeEPDS();
    else renderEPDSQuestion();
  }
  if (action === "reset-epds") {
    state.epds = defaultState().epds;
    saveState();
    closeModal();
    renderApp();
    showToast("Screening reset.");
  }

  if (action === "breath-start") startBreathing();
  if (action === "breath-pause") {
    clearBreathingTimer();
    document.getElementById("breatheOrb")?.classList.remove("running");
  }
  if (action === "breath-reset") {
    clearBreathingTimer();
    breathingSeconds = 120;
    updateBreathTimer();
    document.getElementById("breatheOrb")?.classList.remove("running");
  }
  if (action === "grounding-next") {
    if (groundingStep >= 4) {
      showToast("Grounding complete. You came back to the moment.");
      closeModal();
      return;
    }
    groundingStep += 1;
    renderGroundingStep();
  }
  if (action === "grounding-back") {
    groundingStep = Math.max(0, groundingStep - 1);
    renderGroundingStep();
  }
  if (action === "use-journal-prompt") {
    const textarea = document.getElementById("journalText");
    if (textarea) textarea.value = `${actionEl.dataset.prompt}\n\n`;
    textarea?.focus();
  }
  if (action === "save-journal") {
    const textarea = document.getElementById("journalText");
    if (saveJournal(textarea?.value || "")) closeModal();
  }
  if (action === "voice-journal") openVoiceJournalModal();
  if (action === "voice-start") {
    const orb = document.getElementById("voiceOrb");
    if (orb) orb.classList.add("running");
    if (!voiceTimer) {
      voiceTimer = setInterval(() => {
        voiceSeconds += 1;
        updateVoiceTimer();
      }, 1000);
    }
  }
  if (action === "voice-stop") {
    clearVoiceTimer();
    document.getElementById("voiceOrb")?.classList.remove("running");
  }
  if (action === "voice-save") {
    const transcript = document.getElementById("voiceTranscript")?.value.trim();
    const content = transcript || `Voice-style journal note, ${voiceSeconds} seconds. In production this would save encrypted audio and optional transcript.`;
    if (saveJournal(content, "voice")) closeModal();
  }
  if (action === "open-journal-list") openJournalList();
  if (action === "generate-reframe") generateReframe();
  if (action === "save-reframe") {
    const output = document.getElementById("reframeOutput")?.innerText || "Kinder reflection saved.";
    if (saveJournal(output, "cbt")) closeModal();
  }
  if (action === "sleep-tip") showSleepTip(actionEl.dataset.tip);

  if (action === "set-community-filter") {
    state.communityFilter = actionEl.dataset.filter;
    saveState();
    renderApp();
  }
  if (action === "create-post") openCreatePostModal(actionEl.dataset.safeRoom === "true");
  if (action === "submit-post") submitPost();
  if (action === "confirm-sensitive-post") addPost({
    title: actionEl.dataset.title,
    body: actionEl.dataset.body,
    category: actionEl.dataset.category,
    need: actionEl.dataset.need,
    anonymous: actionEl.dataset.anonymous === "true",
    warning: actionEl.dataset.warning === "true"
  });
  if (action === "save-sensitive-journal") {
    if (saveJournal(actionEl.dataset.body || "", "support draft")) closeModal();
  }
  if (action === "save-post-as-journal") {
    const body = document.getElementById("postBody")?.value || "";
    if (saveJournal(body, "community draft")) closeModal();
  }
  if (action === "react-post") {
    const id = actionEl.dataset.id;
    const reaction = actionEl.dataset.reaction;
    const post = state.posts.find(p => p.id === id);
    state.userReactions[id] = state.userReactions[id] || {};
    const hadReacted = state.userReactions[id][reaction];
    state.userReactions[id][reaction] = !hadReacted;
    if (post) {
      post.reactions[reaction] = Math.max(0, Number(post.reactions[reaction] || 0) + (hadReacted ? -1 : 1));
    }
    saveState();
    renderApp();
  }
  if (action === "save-post") {
    const id = actionEl.dataset.id;
    state.savedPosts[id] = !state.savedPosts[id];
    saveState();
    renderApp();
    showToast(state.savedPosts[id] ? "Post saved." : "Post removed from saved.");
  }
  if (action === "open-comments") openComments(actionEl.dataset.id);
  if (action === "submit-comment") {
    const post = state.posts.find(p => p.id === actionEl.dataset.id);
    if (post) post.comments += 1;
    saveState();
    closeModal();
    renderApp();
    showToast("Supportive reply sent.");
  }
  if (action === "open-soft-room-rules") openSoftRoomRules();
  if (action === "suggest-topic") openSuggestTopic();
  if (action === "submit-topic") {
    const name = document.getElementById("topicName")?.value.trim();
    if (!name) return showToast("Add a topic name first.");
    state.topics.unshift({ id: uid("topic"), name, votes: 1, status: "Voting" });
    saveState();
    closeModal();
    renderApp();
    showToast("Topic submitted for voting.");
  }
  if (action === "vote-topic") {
    const topic = state.topics.find(t => t.id === actionEl.dataset.id);
    if (topic) topic.votes += 1;
    saveState();
    renderApp();
    showToast("Vote added: I need this too.");
  }
  if (action === "report-content") openReportModal(actionEl.dataset.id);
  if (action === "submit-report") {
    closeModal();
    showToast(`Report sent: ${actionEl.dataset.reason}`);
  }
  if (action === "block-user") {
    closeModal();
    showToast("User blocked in prototype.");
  }

  if (action === "set-nearby-filter") {
    state.nearbyFilter = actionEl.dataset.filter;
    saveState();
    renderApp();
  }
  if (action === "wave-mother") {
    const id = actionEl.dataset.id;
    state.waves[id] = true;
    saveState();
    renderApp();
    showToast("Gentle wave sent.");
  }
  if (action === "message-user") openMessageModal(actionEl.dataset.name || "Mother");
  if (action === "send-dm") {
    showToast("Message sent in prototype.");
    closeModal();
  }
  if (action === "save-match") {
    const id = actionEl.dataset.id;
    state.savedMatches[id] = !state.savedMatches[id];
    saveState();
    renderApp();
  }
  if (action === "open-match-preferences") openMatchPreferences();
  if (action === "rsvp-event") {
    const id = actionEl.dataset.id;
    const full = actionEl.dataset.full === "true";
    simulateLoading(full ? "Adding you to the waitlist" : "Saving your RSVP", () => {
      if (full) state.waitlists[id] = true;
      else state.rsvps[id] = true;
      saveState();
      closeModal();
      renderApp();
      showToast(full ? "You joined the waitlist." : "RSVP saved. Event chat unlocked.");
    });
  }
  if (action === "event-details") openEventDetails(actionEl.dataset.id);
  if (action === "event-chat") openEventChat(actionEl.dataset.id);
  if (action === "create-event") showToast("Prototype: host event creation would open organizer tools.");
  if (action === "open-safety-checklist") openSafetyChecklist();
  if (action === "mentee-survey") openMenteeSurvey();
  if (action === "save-mentee-survey") {
    state.menteeProfile.completed = true;
    state.menteeProfile.needs = [document.getElementById("menteeNeed")?.value || "Emotional support"];
    saveState();
    simulateLoading("Finding mentor matches", () => {
      closeModal();
      state.nearbyFilter = "Mentors";
      renderApp();
      showToast("Mentor matches refreshed.");
    });
  }
  if (action === "mentor-application") openMentorApplication();
  if (action === "submit-mentor-application") {
    const agreed = document.getElementById("mentorTraining")?.checked;
    if (!agreed) return showToast("Please agree to mentor safety training.");
    state.mentorProfile.applied = true;
    state.mentorProfile.topics = (document.getElementById("mentorTopics")?.value || "").split(",").map(item => item.trim()).filter(Boolean);
    saveState();
    closeModal();
    renderApp();
    showToast("Mentor application saved.");
  }
  if (action === "mentor-dashboard") openMentorDashboard();
  if (action === "request-mentor") {
    const id = actionEl.dataset.id;
    state.mentorRequests[id] = true;
    saveState();
    simulateLoading("Sending mentor request", () => {
      closeModal();
      renderApp();
      showToast("Mentor request sent softly.");
    });
  }
  if (action === "accept-mentee") {
    closeModal();
    showToast("Mentee accepted. Check-in scheduled.");
  }
  if (action === "decline-mentee") {
    closeModal();
    showToast("Declined gently. Mentee will see other matches.");
  }

  if (action === "crisis-support") openCrisisModal();
  if (action === "fake-call") fakeCall(actionEl.dataset.label || "support");
  if (action === "trusted-contact") trustedContact();
  if (action === "toggle-privacy") {
    const key = actionEl.dataset.key;
    state.privacy[key] = actionEl.checked;
    saveState();
  }
  if (action === "toggle-notification") {
    const key = actionEl.dataset.key;
    state.notifications[key] = actionEl.checked;
    saveState();
  }
  if (action === "reset-demo") resetDemo();

  if (action === "onboarding-next") {
    onboardingStep = Math.min(6, onboardingStep + 1);
    renderOnboardingStep();
  }
  if (action === "onboarding-back") {
    onboardingStep = Math.max(0, onboardingStep - 1);
    renderOnboardingStep();
  }
  if (action === "onboarding-select") {
    onboardingDraft[actionEl.dataset.key] = actionEl.dataset.value;
    renderOnboardingStep();
  }
  if (action === "onboarding-toggle") {
    const key = actionEl.dataset.key;
    const value = actionEl.dataset.value;
    onboardingDraft[key] = onboardingDraft[key] || [];
    onboardingDraft[key] = onboardingDraft[key].includes(value)
      ? onboardingDraft[key].filter(item => item !== value)
      : [...onboardingDraft[key], value];
    renderOnboardingStep();
  }
  if (action === "onboarding-privacy") {
    onboardingDraft.privacy[actionEl.dataset.key] = actionEl.checked;
  }
  if (action === "finish-onboarding") {
    onboardingDraft.name = document.getElementById("onboardName")?.value.trim() || "Maya";
    onboardingDraft.anonymousName = document.getElementById("onboardAnon")?.value.trim() || "BlushMoon";
    state.user.name = onboardingDraft.name;
    state.user.anonymousName = onboardingDraft.anonymousName;
    state.user.motherhoodStage = onboardingDraft.motherhoodStage;
    state.user.supportIntent = onboardingDraft.supportIntent;
    state.user.role = onboardingDraft.role;
    state.privacy = { ...state.privacy, ...onboardingDraft.privacy };
    state.onboardingComplete = true;
    saveState();
    closeModal();
    renderApp();
    showToast("Welcome to Hera.");
  }
}

function handleInput(event) {
  if (event.target.id === "moodRange") {
    updateMoodUI(event.target.value);
  }
  if (event.target.id === "communitySearch") {
    state.communitySearch = event.target.value;
    saveState();
    renderApp();
    const input = document.getElementById("communitySearch");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
}

function handleChange(event) {
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;

  const action = actionEl.dataset.action;
  if (action === "toggle-privacy") {
    state.privacy[actionEl.dataset.key] = actionEl.checked;
    saveState();
  }
  if (action === "toggle-notification") {
    state.notifications[actionEl.dataset.key] = actionEl.checked;
    saveState();
  }
  if (action === "onboarding-privacy" && onboardingDraft) {
    onboardingDraft.privacy[actionEl.dataset.key] = actionEl.checked;
  }
}

document.addEventListener("click", handleClick);
document.addEventListener("submit", (event) => event.preventDefault());
document.addEventListener("input", handleInput);
document.addEventListener("change", handleChange);
document.getElementById("supportFab").addEventListener("click", (event) => {
  event.preventDefault();
  openSupportSheet();
});
document.getElementById("privacyButton").addEventListener("click", (event) => {
  event.preventDefault();
  openPrivacyModal();
});
document.getElementById("notificationButton").addEventListener("click", (event) => {
  event.preventDefault();
  openNotificationsModal();
});

normalizePrototypeButtons(document);
renderApp({ preserveScroll: false });
if (!state.onboardingComplete) {
  setTimeout(openOnboarding, 250);
}
