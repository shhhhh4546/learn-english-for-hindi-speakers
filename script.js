// =====================================================================
// CONTENT DATA
// Each card: english text, translit (how to SAY the English word, written
// in Devanagari), meaning (what it means in Hindi — pure Hindi, never
// mixed with English), and emoji (visual aid, optional). translit and
// meaning are different things and must never be merged into one field.
// Real audio (via the english field) remains the primary pronunciation
// source; translit is a reading-support aid alongside it, not instead of it.
// =====================================================================

const MODULES = [
  {
    id: "m0-script",
    emoji: "🔤",
    titleHi: "अंग्रेज़ी के अक्षर",
    subtitleHi: "पहले अक्षर पहचानें",
    introHi: "अंग्रेज़ी में 26 अक्षर होते हैं। हर अक्षर का एक नाम है। नीचे हर अक्षर के साथ लिखा है कि उसे कैसे बोलते हैं।",
    cards: [
      { english: "A", translit: "ए", meaning: "पहला अक्षर", emoji: "" },
      { english: "B", translit: "बी", meaning: "दूसरा अक्षर", emoji: "" },
      { english: "C", translit: "सी", meaning: "तीसरा अक्षर", emoji: "" },
      { english: "D", translit: "डी", meaning: "चौथा अक्षर", emoji: "" },
      { english: "E", translit: "ई", meaning: "पाँचवाँ अक्षर", emoji: "" },
      { english: "F", translit: "एफ़", meaning: "छठा अक्षर", emoji: "" },
      { english: "G", translit: "जी", meaning: "सातवाँ अक्षर", emoji: "" },
      { english: "H", translit: "एच", meaning: "आठवाँ अक्षर", emoji: "" },
      { english: "I", translit: "आई", meaning: "नौवाँ अक्षर", emoji: "" },
      { english: "J", translit: "जे", meaning: "दसवाँ अक्षर", emoji: "" },
      { english: "K", translit: "के", meaning: "ग्यारहवाँ अक्षर", emoji: "" },
      { english: "L", translit: "एल", meaning: "बारहवाँ अक्षर", emoji: "" },
      { english: "M", translit: "एम", meaning: "तेरहवाँ अक्षर", emoji: "" },
      { english: "N", translit: "एन", meaning: "चौदहवाँ अक्षर", emoji: "" },
      { english: "O", translit: "ओ", meaning: "पंद्रहवाँ अक्षर", emoji: "" },
      { english: "P", translit: "पी", meaning: "सोलहवाँ अक्षर", emoji: "" },
      { english: "Q", translit: "क्यू", meaning: "सत्रहवाँ अक्षर", emoji: "" },
      { english: "R", translit: "आर", meaning: "अठारहवाँ अक्षर", emoji: "" },
      { english: "S", translit: "एस", meaning: "उन्नीसवाँ अक्षर", emoji: "" },
      { english: "T", translit: "टी", meaning: "बीसवाँ अक्षर", emoji: "" },
      { english: "U", translit: "यू", meaning: "इक्कीसवाँ अक्षर", emoji: "" },
      { english: "V", translit: "वी", meaning: "बाईसवाँ अक्षर", emoji: "" },
      { english: "W", translit: "डब्ल्यू", meaning: "तेईसवाँ अक्षर", emoji: "" },
      { english: "X", translit: "एक्स", meaning: "चौबीसवाँ अक्षर", emoji: "" },
      { english: "Y", translit: "वाय", meaning: "पच्चीसवाँ अक्षर", emoji: "" },
      { english: "Z", translit: "ज़ेड", meaning: "छब्बीसवाँ अक्षर", emoji: "" },
    ],
  },
  {
    id: "m1-screen",
    emoji: "📱",
    titleHi: "फ़ोन पर दिखने वाले शब्द",
    subtitleHi: "जो आप रोज़ स्क्रीन पर देखते हैं",
    introHi: "ये वो शब्द हैं जो आपके फ़ोन में बार-बार आते हैं। इन्हें पहचान लेंगे तो फ़ोन ख़ुद चला पाएँगे।",
    cards: [
      { english: "OK", translit: "ओके", meaning: "ठीक है", emoji: "✔️" },
      { english: "Cancel", translit: "कैंसिल", meaning: "रद्द करें", emoji: "❌" },
      { english: "Yes", translit: "यस", meaning: "हाँ", emoji: "👍" },
      { english: "No", translit: "नो", meaning: "नहीं", emoji: "👎" },
      { english: "Next", translit: "नेक्स्ट", meaning: "आगे", emoji: "➡️" },
      { english: "Back", translit: "बैक", meaning: "पीछे", emoji: "⬅️" },
      { english: "Open", translit: "ओपन", meaning: "खोलें", emoji: "🔓" },
      { english: "Close", translit: "क्लोज़", meaning: "बंद करें", emoji: "🔒" },
      { english: "Send", translit: "सेंड", meaning: "भेजें", emoji: "📤" },
      { english: "Search", translit: "सर्च", meaning: "खोजें", emoji: "🔍" },
      { english: "Save", translit: "सेव", meaning: "सहेजें", emoji: "💾" },
      { english: "Delete", translit: "डिलीट", meaning: "मिटाएँ", emoji: "🗑️" },
      { english: "Share", translit: "शेयर", meaning: "साझा करें", emoji: "📤" },
      { english: "Download", translit: "डाउनलोड", meaning: "फ़ोन में उतारें", emoji: "⬇️" },
      { english: "Settings", translit: "सेटिंग्स", meaning: "व्यवस्था", emoji: "⚙️" },
      { english: "Home", translit: "होम", meaning: "मुख्य पन्ना", emoji: "🏠" },
      { english: "Menu", translit: "मेन्यू", meaning: "सूची", emoji: "☰" },
      { english: "Call", translit: "कॉल", meaning: "फ़ोन करें", emoji: "📞" },
      { english: "Message", translit: "मैसेज", meaning: "संदेश", emoji: "💬" },
      { english: "Photo", translit: "फ़ोटो", meaning: "तस्वीर", emoji: "🖼️" },
      { english: "Camera", translit: "कैमरा", meaning: "कैमरा", emoji: "📷" },
      { english: "Password", translit: "पासवर्ड", meaning: "गुप्त शब्द", emoji: "🔑" },
      { english: "Continue", translit: "कंटिन्यू", meaning: "जारी रखें", emoji: "▶️" },
      { english: "Update", translit: "अपडेट", meaning: "नया करें", emoji: "🔄" },
      { english: "Battery", translit: "बैटरी", meaning: "बैटरी", emoji: "🔋" },
      { english: "Name", translit: "नेम", meaning: "नाम", emoji: "📛" },
    ],
  },
  {
    id: "m2-numbers-money",
    emoji: "💰",
    titleHi: "गिनती और पैसा",
    subtitleHi: "दाम, गिनती, लेन-देन",
    introHi: "गिनती के शब्द सबसे ज़्यादा काम आते हैं — दुकान पर, बस में, अस्पताल में।",
    cards: [
      { english: "One", translit: "वन", meaning: "एक", emoji: "1️⃣" },
      { english: "Two", translit: "टू", meaning: "दो", emoji: "2️⃣" },
      { english: "Three", translit: "थ्री", meaning: "तीन", emoji: "3️⃣" },
      { english: "Four", translit: "फ़ोर", meaning: "चार", emoji: "4️⃣" },
      { english: "Five", translit: "फ़ाइव", meaning: "पाँच", emoji: "5️⃣" },
      { english: "Six", translit: "सिक्स", meaning: "छह", emoji: "6️⃣" },
      { english: "Seven", translit: "सेवन", meaning: "सात", emoji: "7️⃣" },
      { english: "Eight", translit: "एट", meaning: "आठ", emoji: "8️⃣" },
      { english: "Nine", translit: "नाइन", meaning: "नौ", emoji: "9️⃣" },
      { english: "Ten", translit: "टेन", meaning: "दस", emoji: "🔟" },
      { english: "Hundred", translit: "हंड्रेड", meaning: "सौ", emoji: "💯" },
      { english: "Thousand", translit: "थाउज़ेंड", meaning: "हज़ार", emoji: "" },
      { english: "Money", translit: "मनी", meaning: "पैसा", emoji: "💵" },
      { english: "Rupees", translit: "रुपीज़", meaning: "रुपये", emoji: "💰" },
      { english: "Price", translit: "प्राइस", meaning: "दाम", emoji: "🏷️" },
      { english: "Free", translit: "फ़्री", meaning: "मुफ़्त", emoji: "🎁" },
      { english: "Total", translit: "टोटल", meaning: "कुल", emoji: "🧮" },
      { english: "Pay", translit: "पे", meaning: "भुगतान करें", emoji: "💳" },
    ],
  },
  {
    id: "m3-health",
    emoji: "🏥",
    titleHi: "सेहत और दवाई",
    subtitleHi: "अस्पताल और दवा की दुकान पर",
    introHi: "दवा के पत्ते और अस्पताल के बोर्ड अक्सर अंग्रेज़ी में होते हैं। ये शब्द पहचानना ज़रूरी है।",
    cards: [
      { english: "Doctor", translit: "डॉक्टर", meaning: "डॉक्टर", emoji: "👨‍⚕️" },
      { english: "Hospital", translit: "हॉस्पिटल", meaning: "अस्पताल", emoji: "🏥" },
      { english: "Medicine", translit: "मेडिसिन", meaning: "दवा", emoji: "💊" },
      { english: "Tablet", translit: "टैबलेट", meaning: "गोली", emoji: "💊" },
      { english: "Pain", translit: "पेन", meaning: "दर्द", emoji: "🩹" },
      { english: "Fever", translit: "फ़ीवर", meaning: "बुख़ार", emoji: "🌡️" },
      { english: "Water", translit: "वॉटर", meaning: "पानी", emoji: "💧" },
      { english: "Food", translit: "फ़ूड", meaning: "खाना", emoji: "🍛" },
      { english: "Morning", translit: "मॉर्निंग", meaning: "सुबह", emoji: "🌅" },
      { english: "Night", translit: "नाइट", meaning: "रात", emoji: "🌙" },
      { english: "Daily", translit: "डेली", meaning: "रोज़", emoji: "📅" },
      { english: "Blood pressure", translit: "ब्लड प्रेशर", meaning: "ब्लड प्रेशर", emoji: "🩺" },
      { english: "Sugar", translit: "शुगर", meaning: "शुगर / चीनी", emoji: "🍬" },
      { english: "Report", translit: "रिपोर्ट", meaning: "जाँच का काग़ज़", emoji: "📄" },
    ],
  },
];

// Modules planned but not yet built — shown on the home screen as a
// gentle "coming soon" note so the roadmap is visible without dead links.
const PLANNED_MODULES = [
  { id: "m4-travel", titleHi: "आना-जाना" },
  { id: "m5-documents", titleHi: "काग़ज़ात और फ़ॉर्म" },
  { id: "m6-greetings", titleHi: "बातचीत की शुरुआत" },
  { id: "m7-work", titleHi: "काम और दुकान" },
];

// Short lessons on why English spelling and sound don't match — each has
// either single-word examples (with a note on what's tricky) or minimal
// pairs (two words that contrast the sound being taught).
const PRONUNCIATION_NOTES = [
  {
    id: "spelling-is-not-sound",
    emoji: "🔤",
    titleHi: "अंग्रेज़ी जैसी लिखी जाती है, वैसी बोली नहीं जाती",
    bodyHi: "हिंदी में जो लिखा है वही बोला जाता है। अंग्रेज़ी में ऐसा नहीं है। इसलिए हर शब्द के साथ उसका उच्चारण अलग से दिया गया है। इसे याद करना पड़ता है, समझना नहीं।",
    examples: [
      { english: "know", translit: "नो", note: "K चुप है" },
      { english: "hour", translit: "आवर", note: "H चुप है" },
      { english: "write", translit: "राइट", note: "W चुप है" },
    ],
  },
  {
    id: "v-vs-w",
    emoji: "👄",
    titleHi: "V और W का फ़र्क़",
    bodyHi: "हिंदी में दोनों के लिए 'व' है, पर अंग्रेज़ी में ये अलग आवाज़ें हैं। V में ऊपर के दाँत नीचे के होंठ को छूते हैं। W में होंठ गोल होते हैं, दाँत नहीं लगते।",
    pairs: [
      ["vet", "wet"],
      ["vine", "wine"],
      ["very", "worry"],
    ],
  },
  {
    id: "th-sound",
    emoji: "👅",
    titleHi: "TH की आवाज़",
    bodyHi: "TH की आवाज़ हिंदी में नहीं है। जीभ दाँतों के बीच हल्की सी आती है। 'थ' नहीं, कुछ और।",
    examples: [
      { english: "this", note: "भारी TH" },
      { english: "think", note: "हल्की TH" },
    ],
  },
];

// =====================================================================
// APP STATE
// =====================================================================

const state = {
  currentModule: null,
  currentIndex: 0,
};

// Rotating Duolingo-style module colors — cycles through 8 hues by module order.
const COLOR_KEYS = ["mod-1", "mod-2", "mod-3", "mod-4", "mod-5", "mod-6", "mod-7", "mod-8"];

function colorKeyForModule(moduleId) {
  const index = MODULES.findIndex((m) => m.id === moduleId);
  return COLOR_KEYS[index % COLOR_KEYS.length];
}

const MASCOT_MESSAGES = [
  "आइए, आज थोड़ी अंग्रेज़ी सीखते हैं!",
  "बहुत बढ़िया चल रहा है, ऐसे ही सीखते रहें!",
  "जल्दी नहीं है — अपनी गति से सीखें।",
  "आपने अब तक बहुत कुछ सीख लिया है!",
  "चलिए, आज एक नया शब्द सीखते हैं।",
  "मैं यहाँ हूँ, जब भी आप तैयार हों!",
];

const screens = {
  home: document.getElementById("screen-home"),
  lesson: document.getElementById("screen-lesson"),
  complete: document.getElementById("screen-complete"),
  quiz: document.getElementById("screen-quiz"),
  quizResult: document.getElementById("screen-quiz-result"),
  pronotes: document.getElementById("screen-pronotes"),
  pronoteDetail: document.getElementById("screen-pronote-detail"),
};

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo(0, 0);
}

// ---- progress persistence ----
function getProgress() {
  try {
    return JSON.parse(localStorage.getItem("learnEnglishProgress")) || {};
  } catch (e) {
    return {};
  }
}

function saveProgress(moduleId, index, completed) {
  const progress = getProgress();
  progress[moduleId] = { index, completed: !!completed };
  localStorage.setItem("learnEnglishProgress", JSON.stringify(progress));
}

// ---- streak + XP persistence ----
function getTodayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function dateStringDaysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

// Called on every home render — idempotent within a day, only advances the
// streak the first time the app is opened on a new calendar day.
function updateStreak() {
  const today = getTodayString();
  let data;
  try {
    data = JSON.parse(localStorage.getItem("learnEnglishStreak")) || { count: 0, lastDate: null };
  } catch (e) {
    data = { count: 0, lastDate: null };
  }
  if (data.lastDate !== today) {
    const yesterday = dateStringDaysAgo(1);
    data.count = data.lastDate === yesterday ? data.count + 1 : 1;
    data.lastDate = today;
    localStorage.setItem("learnEnglishStreak", JSON.stringify(data));
  }
  return data;
}

function getXP() {
  return parseInt(localStorage.getItem("learnEnglishXP") || "0", 10);
}

function addXP(amount) {
  const newXP = getXP() + amount;
  localStorage.setItem("learnEnglishXP", String(newXP));
  renderStats();
  return newXP;
}

function renderStats() {
  const streak = updateStreak();
  const xp = getXP();
  const streakEl = document.getElementById("streakCount");
  const xpEl = document.getElementById("xpCount");
  if (streakEl) streakEl.textContent = streak.count;
  if (xpEl) xpEl.textContent = xp;
}

// =====================================================================
// HOME SCREEN — build module cards
// =====================================================================

function renderHome() {
  renderStats();

  const grid = document.getElementById("moduleGrid");
  grid.innerHTML = "";
  const progress = getProgress();

  document.getElementById("mascotMessage").textContent =
    MASCOT_MESSAGES[Math.floor(Math.random() * MASCOT_MESSAGES.length)];

  MODULES.forEach((mod) => {
    const p = progress[mod.id];
    const done = p && p.completed;
    const startIndex = p && !p.completed ? p.index : 0;
    const key = colorKeyForModule(mod.id);

    const card = document.createElement("button");
    card.className = "module-card";
    card.style.setProperty("--card-tint", `var(--${key}-tint)`);
    card.style.setProperty("--card-shadow", `var(--${key})`);
    card.innerHTML = `
      <div class="module-icon-badge">${mod.emoji}</div>
      <div class="module-info">
        <div class="module-title-hi">${mod.titleHi}</div>
        <div class="module-subtitle">${mod.subtitleHi}</div>
        <div class="module-progress">${
          done
            ? "पूरा हुआ ✓"
            : p
            ? `जारी रखें (${p.index + 1}/${mod.cards.length})`
            : `${mod.cards.length} शब्द`
        }</div>
      </div>
      ${done ? '<div class="module-check">✅</div>' : ""}
    `;
    card.addEventListener("click", () => startModule(mod.id, startIndex));
    grid.appendChild(card);
  });

  const plannedEl = document.getElementById("plannedModulesList");
  if (plannedEl) {
    plannedEl.textContent = PLANNED_MODULES.map((m) => m.titleHi).join(" · ");
  }
}

// =====================================================================
// LESSON SCREEN
// =====================================================================

function startModule(moduleId, startIndex) {
  state.currentModule = MODULES.find((m) => m.id === moduleId);
  state.currentIndex = startIndex || 0;

  const key = colorKeyForModule(moduleId);
  document.documentElement.style.setProperty("--lesson-color", `var(--${key})`);
  document.documentElement.style.setProperty("--lesson-color-dark", `var(--${key}-dark)`);

  showScreen("lesson");
  renderCard();
}

function renderCard() {
  const mod = state.currentModule;
  const card = mod.cards[state.currentIndex];

  const emojiEl = document.getElementById("cardEmoji");
  emojiEl.textContent = card.emoji;
  emojiEl.style.display = card.emoji ? "" : "none";

  document.getElementById("cardEnglish").textContent = card.english;
  document.getElementById("cardHindiPron").textContent = card.translit ? `(${card.translit})` : "";
  document.getElementById("cardHindiMeaning").textContent = card.meaning;

  const introEl = document.getElementById("lessonIntro");
  if (state.currentIndex === 0 && mod.introHi) {
    introEl.textContent = mod.introHi;
    introEl.style.display = "";
  } else {
    introEl.style.display = "none";
  }

  document.getElementById("progressText").textContent = `${state.currentIndex + 1} / ${mod.cards.length}`;
  const pct = ((state.currentIndex + 1) / mod.cards.length) * 100;
  document.getElementById("progressFill").style.width = pct + "%";

  document.getElementById("prevBtn").disabled = state.currentIndex === 0;
  document.getElementById("nextBtn").textContent =
    state.currentIndex === mod.cards.length - 1 ? "पूरा करें ✓" : "अगला →";

  saveProgress(mod.id, state.currentIndex, false);
}

function speakCurrentCard() {
  const mod = state.currentModule;
  const card = mod.cards[state.currentIndex];
  speak(card.english);
}

// ---- voice selection ----
// getVoices() can return an empty list on first call (voices load async in
// Chrome/Android); onvoiceschanged fires once they're ready. We prefer named
// higher-quality voices over whatever the browser defaults to, since the
// default is often a low-quality robotic one on some devices.
let preferredVoice = null;

const PREFERRED_VOICE_NAMES = [
  "Google US English",
  "Samantha",
  "Microsoft Aria Online (Natural) - English (United States)",
  "Microsoft Jenny Online (Natural) - English (United States)",
  "Microsoft Guy Online (Natural) - English (United States)",
  "Microsoft Zira Desktop - English (United States)",
  "Karen",
  "Daniel",
];

function pickBestVoice(voices) {
  if (!voices || !voices.length) return null;
  for (const name of PREFERRED_VOICE_NAMES) {
    const match = voices.find((v) => v.name === name);
    if (match) return match;
  }
  return (
    voices.find((v) => v.lang === "en-US") ||
    voices.find((v) => v.lang && v.lang.startsWith("en")) ||
    voices[0]
  );
}

function refreshPreferredVoice() {
  preferredVoice = pickBestVoice(window.speechSynthesis.getVoices());
}

if ("speechSynthesis" in window) {
  refreshPreferredVoice();
  window.speechSynthesis.onvoiceschanged = refreshPreferredVoice;
}

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.8;
  if (preferredVoice) utterance.voice = preferredVoice;
  window.speechSynthesis.speak(utterance);
}

function goNext() {
  const mod = state.currentModule;
  if (state.currentIndex < mod.cards.length - 1) {
    state.currentIndex++;
    renderCard();
  } else {
    const progress = getProgress();
    const alreadyCompleted = !!(progress[mod.id] && progress[mod.id].completed);
    saveProgress(mod.id, state.currentIndex, true);

    document.getElementById("completeModuleName").textContent =
      `आपने "${mod.titleHi}" पूरा कर लिया।`;

    const xpEl = document.getElementById("completeXPEarned");
    if (!alreadyCompleted) {
      const earned = mod.cards.length * 2;
      addXP(earned);
      xpEl.textContent = `+${earned} XP मिले! ⭐`;
    } else {
      xpEl.textContent = "";
    }

    showScreen("complete");
    launchConfetti();
  }
}

// =====================================================================
// CONFETTI — small celebratory burst on finishing a module
// =====================================================================

function launchConfetti() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#0E9594", "#FF9F1C", "#FF4D8D", "#3AA6FF", "#58B547", "#FFC93C"];
  const particles = Array.from({ length: 70 }, () => ({
    x: canvas.width / 2,
    y: canvas.height / 3,
    vx: (Math.random() - 0.5) * 12,
    vy: Math.random() * -10 - 4,
    size: Math.random() * 8 + 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 20,
  }));

  const gravity = 0.35;
  let frame = 0;

  function animate() {
    frame++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.vy += gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    if (frame < 90) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

function goPrev() {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderCard();
  }
}

// =====================================================================
// QUIZ MODE — multiple-choice practice with hearts, unlocked after a
// module's flashcards are completed. Wrong answers cost a heart; running
// out ends the round early (no lockout — retry is immediate).
// =====================================================================

const QUIZ_LENGTH = 8;
const QUIZ_MAX_HEARTS = 5;
const QUIZ_XP_PER_CORRECT = 5;

const quizState = {
  module: null,
  questions: [],
  index: 0,
  hearts: QUIZ_MAX_HEARTS,
  correctCount: 0,
  answered: false,
};

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildQuizQuestions(mod) {
  const pool = shuffle(mod.cards);
  const count = Math.min(QUIZ_LENGTH, mod.cards.length);
  return pool.slice(0, count).map((card) => {
    const distractorPool = mod.cards.filter((c) => c.english !== card.english);
    const distractors = shuffle(distractorPool).slice(0, 3);
    const options = shuffle([card, ...distractors]);
    return { card, options };
  });
}

function startQuiz(moduleId) {
  const mod = MODULES.find((m) => m.id === moduleId);
  quizState.module = mod;
  quizState.questions = buildQuizQuestions(mod);
  quizState.index = 0;
  quizState.hearts = QUIZ_MAX_HEARTS;
  quizState.correctCount = 0;
  quizState.answered = false;

  const key = colorKeyForModule(moduleId);
  document.documentElement.style.setProperty("--lesson-color", `var(--${key})`);
  document.documentElement.style.setProperty("--lesson-color-dark", `var(--${key}-dark)`);

  showScreen("quiz");
  renderQuizQuestion();
}

function renderHearts() {
  const row = document.getElementById("heartsRow");
  row.innerHTML = "";
  for (let i = 0; i < QUIZ_MAX_HEARTS; i++) {
    const span = document.createElement("span");
    span.textContent = i < quizState.hearts ? "❤️" : "🤍";
    row.appendChild(span);
  }
}

function renderQuizQuestion() {
  quizState.answered = false;
  const q = quizState.questions[quizState.index];

  const quizEmojiEl = document.getElementById("quizEmoji");
  quizEmojiEl.textContent = q.card.emoji;
  quizEmojiEl.style.display = q.card.emoji ? "" : "none";
  document.getElementById("quizPrompt").textContent = q.card.meaning;
  document.getElementById("quizProgressText").textContent =
    `${quizState.index + 1} / ${quizState.questions.length}`;
  document.getElementById("quizProgressFill").style.width =
    `${((quizState.index + 1) / quizState.questions.length) * 100}%`;
  renderHearts();

  const optionsEl = document.getElementById("quizOptions");
  optionsEl.innerHTML = "";
  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt.english;
    btn.addEventListener("click", () => handleQuizAnswer(opt, btn));
    optionsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selected, btnEl) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.index];
  const correct = selected.english === q.card.english;
  const allButtons = document.querySelectorAll("#quizOptions .quiz-option");
  allButtons.forEach((b) => (b.disabled = true));

  if (correct) {
    btnEl.classList.add("correct");
    quizState.correctCount++;
    addXP(QUIZ_XP_PER_CORRECT);
    speak(q.card.english);
  } else {
    btnEl.classList.add("wrong");
    quizState.hearts--;
    renderHearts();
    allButtons.forEach((b) => {
      if (b.textContent === q.card.english) b.classList.add("correct");
    });
  }

  setTimeout(() => {
    if (quizState.hearts <= 0) {
      endQuiz(false);
    } else if (quizState.index < quizState.questions.length - 1) {
      quizState.index++;
      renderQuizQuestion();
    } else {
      endQuiz(true);
    }
  }, 1100);
}

function endQuiz(completed) {
  const heading = document.getElementById("quizResultHeading");
  const text = document.getElementById("quizResultText");
  const earnedXP = quizState.correctCount * QUIZ_XP_PER_CORRECT;

  if (completed) {
    heading.textContent = "बहुत बढ़िया!";
    text.textContent =
      `आपने ${quizState.correctCount} / ${quizState.questions.length} सही किए। कुल ${earnedXP} XP मिले!`;
    launchConfetti();
  } else {
    heading.textContent = "कोई बात नहीं!";
    text.textContent = `आपने ${quizState.correctCount} सही किए। फिर कोशिश करें — आप कर सकते हैं!`;
  }
  showScreen("quizResult");
}

// =====================================================================
// PRONUNCIATION NOTES
// =====================================================================

function renderPronotesList() {
  const grid = document.getElementById("pronotesList");
  grid.innerHTML = "";

  PRONUNCIATION_NOTES.forEach((note, i) => {
    const key = COLOR_KEYS[i % COLOR_KEYS.length];
    const card = document.createElement("button");
    card.className = "module-card";
    card.style.setProperty("--card-tint", `var(--${key}-tint)`);
    card.style.setProperty("--card-shadow", `var(--${key})`);
    card.innerHTML = `
      <div class="module-icon-badge">${note.emoji}</div>
      <div class="module-info">
        <div class="module-title-hi">${note.titleHi}</div>
      </div>
    `;
    card.addEventListener("click", () => renderPronoteDetail(note.id));
    grid.appendChild(card);
  });
}

function renderPronoteDetail(noteId) {
  const noteIndex = PRONUNCIATION_NOTES.findIndex((n) => n.id === noteId);
  const note = PRONUNCIATION_NOTES[noteIndex];
  document.getElementById("pronoteTitle").textContent = note.titleHi;
  document.getElementById("pronoteBody").textContent = note.bodyHi;

  const key = COLOR_KEYS[noteIndex % COLOR_KEYS.length];
  document.documentElement.style.setProperty("--lesson-color", `var(--${key})`);
  document.documentElement.style.setProperty("--lesson-color-dark", `var(--${key}-dark)`);

  const examplesEl = document.getElementById("pronoteExamples");
  examplesEl.innerHTML = "";

  if (note.examples) {
    note.examples.forEach((ex) => {
      const row = document.createElement("button");
      row.className = "pronote-example";
      row.innerHTML = `
        <span class="pronote-example-word">${ex.english}${ex.translit ? ` (${ex.translit})` : ""}</span>
        <span class="pronote-example-note">${ex.note}</span>
        <span class="pronote-example-listen">🔊</span>
      `;
      row.addEventListener("click", () => speak(ex.english));
      examplesEl.appendChild(row);
    });
  }

  if (note.pairs) {
    note.pairs.forEach((pair) => {
      const row = document.createElement("div");
      row.className = "pronote-pair";
      pair.forEach((word) => {
        const btn = document.createElement("button");
        btn.className = "pronote-pair-word";
        btn.textContent = `🔊 ${word}`;
        btn.addEventListener("click", () => speak(word));
        row.appendChild(btn);
      });
      examplesEl.appendChild(row);
    });
  }

  showScreen("pronoteDetail");
}

// =====================================================================
// FONT SIZE CONTROLS
// =====================================================================

function applyFontScale() {
  const scale = parseFloat(localStorage.getItem("learnEnglishFontScale")) || 1;
  document.documentElement.style.setProperty("--font-scale", scale);
}

function changeFontScale(delta) {
  let scale = parseFloat(localStorage.getItem("learnEnglishFontScale")) || 1;
  scale = Math.min(1.4, Math.max(0.85, scale + delta));
  localStorage.setItem("learnEnglishFontScale", scale);
  applyFontScale();
}

// =====================================================================
// EVENT WIRING
// =====================================================================

document.getElementById("homeBtn").addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

document.getElementById("backToHome").addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

document.getElementById("listenBtn").addEventListener("click", speakCurrentCard);
document.getElementById("nextBtn").addEventListener("click", goNext);
document.getElementById("prevBtn").addEventListener("click", goPrev);

document.getElementById("completeHomeBtn").addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

document.getElementById("completeReplayBtn").addEventListener("click", () => {
  state.currentIndex = 0;
  showScreen("lesson");
  renderCard();
});

document.getElementById("completeQuizBtn").addEventListener("click", () => {
  startQuiz(state.currentModule.id);
});

document.getElementById("quizExitBtn").addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

document.getElementById("quizRetryBtn").addEventListener("click", () => {
  startQuiz(quizState.module.id);
});

document.getElementById("quizResultHomeBtn").addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

document.getElementById("pronotesBtn").addEventListener("click", () => {
  renderPronotesList();
  showScreen("pronotes");
});

document.getElementById("pronotesBack").addEventListener("click", () => {
  renderHome();
  showScreen("home");
});

document.getElementById("pronoteDetailBack").addEventListener("click", () => {
  renderPronotesList();
  showScreen("pronotes");
});

document.getElementById("fontUp").addEventListener("click", () => changeFontScale(0.1));
document.getElementById("fontDown").addEventListener("click", () => changeFontScale(-0.1));

// =====================================================================
// PWA — offline support + install prompt
// =====================================================================

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

let deferredInstallPrompt = null;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installBtn.classList.add("visible");
});

installBtn.addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBtn.classList.remove("visible");
});

window.addEventListener("appinstalled", () => {
  installBtn.classList.remove("visible");
});

// =====================================================================
// INIT
// =====================================================================

applyFontScale();
renderHome();
