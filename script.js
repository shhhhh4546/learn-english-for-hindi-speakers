// =====================================================================
// CONTENT DATA
// Each card: english text, hindiMeaning (translation), emoji (visual aid),
// and speak (what gets read aloud by the browser). Pronunciation is taught
// through real audio, not a Hindi-phonetic spelling of the English word —
// that habit teaches an approximation instead of the actual English sound.
// =====================================================================

const MODULES = [
  {
    id: "alphabet",
    emoji: "🔤",
    titleHi: "अंग्रेज़ी वर्णमाला",
    titleEn: "The Alphabet",
    cards: [
      { english: "A", hindiMeaning: "Apple — सेब", emoji: "🍎", speak: "A, Apple" },
      { english: "B", hindiMeaning: "Ball — गेंद", emoji: "⚽", speak: "B, Ball" },
      { english: "C", hindiMeaning: "Cat — बिल्ली", emoji: "🐱", speak: "C, Cat" },
      { english: "D", hindiMeaning: "Dog — कुत्ता", emoji: "🐶", speak: "D, Dog" },
      { english: "E", hindiMeaning: "Elephant — हाथी", emoji: "🐘", speak: "E, Elephant" },
      { english: "F", hindiMeaning: "Fish — मछली", emoji: "🐟", speak: "F, Fish" },
      { english: "G", hindiMeaning: "Goat — बकरी", emoji: "🐐", speak: "G, Goat" },
      { english: "H", hindiMeaning: "Hat — टोपी", emoji: "🎩", speak: "H, Hat" },
      { english: "I", hindiMeaning: "Ice cream — आइसक्रीम", emoji: "🍦", speak: "I, Ice cream" },
      { english: "J", hindiMeaning: "Jug — जग", emoji: "🏺", speak: "J, Jug" },
      { english: "K", hindiMeaning: "Kite — पतंग", emoji: "🪁", speak: "K, Kite" },
      { english: "L", hindiMeaning: "Lion — शेर", emoji: "🦁", speak: "L, Lion" },
      { english: "M", hindiMeaning: "Mango — आम", emoji: "🥭", speak: "M, Mango" },
      { english: "N", hindiMeaning: "Nose — नाक", emoji: "👃", speak: "N, Nose" },
      { english: "O", hindiMeaning: "Orange — संतरा", emoji: "🍊", speak: "O, Orange" },
      { english: "P", hindiMeaning: "Pen — कलम", emoji: "🖊️", speak: "P, Pen" },
      { english: "Q", hindiMeaning: "Queen — रानी", emoji: "👑", speak: "Q, Queen" },
      { english: "R", hindiMeaning: "Rat — चूहा", emoji: "🐀", speak: "R, Rat" },
      { english: "S", hindiMeaning: "Sun — सूरज", emoji: "☀️", speak: "S, Sun" },
      { english: "T", hindiMeaning: "Tree — पेड़", emoji: "🌳", speak: "T, Tree" },
      { english: "U", hindiMeaning: "Umbrella — छाता", emoji: "☂️", speak: "U, Umbrella" },
      { english: "V", hindiMeaning: "Van — वैन", emoji: "🚐", speak: "V, Van" },
      { english: "W", hindiMeaning: "Watch — घड़ी", emoji: "⌚", speak: "W, Watch" },
      { english: "X", hindiMeaning: "X-ray — एक्स-रे", emoji: "🩻", speak: "X, X-ray" },
      { english: "Y", hindiMeaning: "Yak — याक", emoji: "🐂", speak: "Y, Yak" },
      { english: "Z", hindiMeaning: "Zebra — ज़ेबरा", emoji: "🦓", speak: "Z, Zebra" },
    ],
  },
  {
    id: "greetings",
    emoji: "🙏",
    titleHi: "अभिवादन",
    titleEn: "Greetings",
    cards: [
      { english: "Hello", hindiMeaning: "नमस्ते", emoji: "👋", speak: "Hello" },
      { english: "Good morning", hindiMeaning: "सुप्रभात", emoji: "🌅", speak: "Good morning" },
      { english: "Good night", hindiMeaning: "शुभ रात्रि", emoji: "🌙", speak: "Good night" },
      { english: "How are you?", hindiMeaning: "आप कैसे हैं?", emoji: "🙂", speak: "How are you?" },
      { english: "I am fine", hindiMeaning: "मैं ठीक हूँ", emoji: "👍", speak: "I am fine" },
      { english: "Please", hindiMeaning: "कृपया", emoji: "🤲", speak: "Please" },
      { english: "Thank you", hindiMeaning: "धन्यवाद", emoji: "🙏", speak: "Thank you" },
      { english: "Sorry", hindiMeaning: "माफ़ कीजिए", emoji: "😔", speak: "Sorry" },
      { english: "Yes", hindiMeaning: "हाँ", emoji: "✅", speak: "Yes" },
      { english: "No", hindiMeaning: "नहीं", emoji: "❌", speak: "No" },
      { english: "What is your name?", hindiMeaning: "आपका नाम क्या है?", emoji: "❓", speak: "What is your name?" },
      { english: "Goodbye", hindiMeaning: "अलविदा", emoji: "🚶", speak: "Goodbye" },
    ],
  },
  {
    id: "numbers",
    emoji: "🔢",
    titleHi: "गिनती",
    titleEn: "Numbers",
    cards: [
      { english: "One", hindiMeaning: "१ — एक", emoji: "1️⃣", speak: "One" },
      { english: "Two", hindiMeaning: "२ — दो", emoji: "2️⃣", speak: "Two" },
      { english: "Three", hindiMeaning: "३ — तीन", emoji: "3️⃣", speak: "Three" },
      { english: "Four", hindiMeaning: "४ — चार", emoji: "4️⃣", speak: "Four" },
      { english: "Five", hindiMeaning: "५ — पांच", emoji: "5️⃣", speak: "Five" },
      { english: "Six", hindiMeaning: "६ — छह", emoji: "6️⃣", speak: "Six" },
      { english: "Seven", hindiMeaning: "७ — सात", emoji: "7️⃣", speak: "Seven" },
      { english: "Eight", hindiMeaning: "८ — आठ", emoji: "8️⃣", speak: "Eight" },
      { english: "Nine", hindiMeaning: "९ — नौ", emoji: "9️⃣", speak: "Nine" },
      { english: "Ten", hindiMeaning: "१० — दस", emoji: "🔟", speak: "Ten" },
      { english: "Eleven", hindiMeaning: "११ — ग्यारह", emoji: "🔢", speak: "Eleven" },
      { english: "Twelve", hindiMeaning: "१२ — बारह", emoji: "🔢", speak: "Twelve" },
      { english: "Thirteen", hindiMeaning: "१३ — तेरह", emoji: "🔢", speak: "Thirteen" },
      { english: "Fourteen", hindiMeaning: "१४ — चौदह", emoji: "🔢", speak: "Fourteen" },
      { english: "Fifteen", hindiMeaning: "१५ — पंद्रह", emoji: "🔢", speak: "Fifteen" },
      { english: "Sixteen", hindiMeaning: "१६ — सोलह", emoji: "🔢", speak: "Sixteen" },
      { english: "Seventeen", hindiMeaning: "१७ — सत्रह", emoji: "🔢", speak: "Seventeen" },
      { english: "Eighteen", hindiMeaning: "१८ — अठारह", emoji: "🔢", speak: "Eighteen" },
      { english: "Nineteen", hindiMeaning: "१९ — उन्नीस", emoji: "🔢", speak: "Nineteen" },
      { english: "Twenty", hindiMeaning: "२० — बीस", emoji: "🔢", speak: "Twenty" },
    ],
  },
  {
    id: "days",
    emoji: "📅",
    titleHi: "सप्ताह के दिन",
    titleEn: "Days of the Week",
    cards: [
      { english: "Monday", hindiMeaning: "सोमवार", emoji: "📅", speak: "Monday" },
      { english: "Tuesday", hindiMeaning: "मंगलवार", emoji: "📅", speak: "Tuesday" },
      { english: "Wednesday", hindiMeaning: "बुधवार", emoji: "📅", speak: "Wednesday" },
      { english: "Thursday", hindiMeaning: "गुरुवार", emoji: "📅", speak: "Thursday" },
      { english: "Friday", hindiMeaning: "शुक्रवार", emoji: "📅", speak: "Friday" },
      { english: "Saturday", hindiMeaning: "शनिवार", emoji: "📅", speak: "Saturday" },
      { english: "Sunday", hindiMeaning: "रविवार", emoji: "📅", speak: "Sunday" },
    ],
  },
  {
    id: "family",
    emoji: "👨‍👩‍👧",
    titleHi: "परिवार",
    titleEn: "Family",
    cards: [
      { english: "Mother", hindiMeaning: "माँ", emoji: "👩", speak: "Mother" },
      { english: "Father", hindiMeaning: "पिताजी", emoji: "👨", speak: "Father" },
      { english: "Sister", hindiMeaning: "बहन", emoji: "👧", speak: "Sister" },
      { english: "Brother", hindiMeaning: "भाई", emoji: "👦", speak: "Brother" },
      { english: "Son", hindiMeaning: "बेटा", emoji: "👶", speak: "Son" },
      { english: "Daughter", hindiMeaning: "बेटी", emoji: "👧", speak: "Daughter" },
      { english: "Grandmother", hindiMeaning: "दादी / नानी", emoji: "👵", speak: "Grandmother" },
      { english: "Grandfather", hindiMeaning: "दादा / नाना", emoji: "👴", speak: "Grandfather" },
      { english: "Friend", hindiMeaning: "दोस्त", emoji: "🤝", speak: "Friend" },
    ],
  },
  {
    id: "everyday",
    emoji: "🏠",
    titleHi: "रोज़मर्रा के शब्द",
    titleEn: "Everyday Words",
    cards: [
      { english: "Water", hindiMeaning: "पानी", emoji: "💧", speak: "Water" },
      { english: "Food", hindiMeaning: "खाना", emoji: "🍛", speak: "Food" },
      { english: "House", hindiMeaning: "घर", emoji: "🏠", speak: "House" },
      { english: "Money", hindiMeaning: "पैसा", emoji: "💰", speak: "Money" },
      { english: "Time", hindiMeaning: "समय", emoji: "⏰", speak: "Time" },
      { english: "Phone", hindiMeaning: "फ़ोन", emoji: "📱", speak: "Phone" },
      { english: "Book", hindiMeaning: "किताब", emoji: "📖", speak: "Book" },
      { english: "Market", hindiMeaning: "बाज़ार", emoji: "🛒", speak: "Market" },
      { english: "School", hindiMeaning: "स्कूल", emoji: "🏫", speak: "School" },
      { english: "Hospital", hindiMeaning: "अस्पताल", emoji: "🏥", speak: "Hospital" },
    ],
  },
  {
    id: "colors-objects", emoji: "🎨", titleHi: "रंग और घर का सामान", titleEn: "Colors & Household Objects",
    cards: [
      { english: "Red", hindiMeaning: "लाल", emoji: "🔴", speak: "Red" },
      { english: "Blue", hindiMeaning: "नीला", emoji: "🔵", speak: "Blue" },
      { english: "Green", hindiMeaning: "हरा", emoji: "🟢", speak: "Green" },
      { english: "Yellow", hindiMeaning: "पीला", emoji: "🟡", speak: "Yellow" },
      { english: "Black", hindiMeaning: "काला", emoji: "⚫", speak: "Black" },
      { english: "White", hindiMeaning: "सफ़ेद", emoji: "⚪", speak: "White" },
      { english: "Pink", hindiMeaning: "गुलाबी", emoji: "🩷", speak: "Pink" },
      { english: "Orange", hindiMeaning: "नारंगी", emoji: "🟠", speak: "Orange" },
      { english: "Purple", hindiMeaning: "बैंगनी", emoji: "🟣", speak: "Purple" },
      { english: "Brown", hindiMeaning: "भूरा", emoji: "🟤", speak: "Brown" },
      { english: "Chair", hindiMeaning: "कुर्सी", emoji: "🪑", speak: "Chair" },
      { english: "Table", hindiMeaning: "मेज़", emoji: "🍽️", speak: "Table" },
      { english: "Door", hindiMeaning: "दरवाज़ा", emoji: "🚪", speak: "Door" },
      { english: "Bed", hindiMeaning: "बिस्तर", emoji: "🛏️", speak: "Bed" },
      { english: "Plate", hindiMeaning: "थाली", emoji: "🥣", speak: "Plate" },
      { english: "Glass", hindiMeaning: "गिलास", emoji: "🥛", speak: "Glass" },
      { english: "Spoon", hindiMeaning: "चम्मच", emoji: "🥄", speak: "Spoon" },
      { english: "Window", hindiMeaning: "खिड़की", emoji: "🪟", speak: "Window" },
      { english: "Key", hindiMeaning: "चाबी", emoji: "🔑", speak: "Key" },
    ],
  },
  {
    id: "pronouns", emoji: "🙋", titleHi: "सर्वनाम और \"होना\"", titleEn: "Pronouns & \"To Be\"",
    cards: [
      { english: "I", hindiMeaning: "मैं", emoji: "🙋‍♀️", speak: "I" },
      { english: "You", hindiMeaning: "तुम / आप", emoji: "👉", speak: "You" },
      { english: "He", hindiMeaning: "वह (पुरुष)", emoji: "👨", speak: "He" },
      { english: "She", hindiMeaning: "वह (स्त्री)", emoji: "👩", speak: "She" },
      { english: "We", hindiMeaning: "हम", emoji: "👨‍👩‍👧", speak: "We" },
      { english: "They", hindiMeaning: "वे", emoji: "👥", speak: "They" },
      { english: "I am", hindiMeaning: "मैं हूँ", emoji: "🙋‍♀️", speak: "I am" },
      { english: "You are", hindiMeaning: "आप हैं", emoji: "👉", speak: "You are" },
      { english: "He is", hindiMeaning: "वह है (पुरुष)", emoji: "👨", speak: "He is" },
      { english: "She is", hindiMeaning: "वह है (स्त्री)", emoji: "👩", speak: "She is" },
      { english: "This is", hindiMeaning: "यह है", emoji: "👇", speak: "This is" },
      { english: "That is", hindiMeaning: "वह है (दूर की वस्तु)", emoji: "👆", speak: "That is" },
    ],
  },
  {
    id: "questions", emoji: "❓", titleHi: "प्रश्न शब्द", titleEn: "Question Words",
    cards: [
      { english: "What", hindiMeaning: "क्या", emoji: "❓", speak: "What" },
      { english: "Where", hindiMeaning: "कहाँ", emoji: "📍", speak: "Where" },
      { english: "Who", hindiMeaning: "कौन", emoji: "🙋", speak: "Who" },
      { english: "How", hindiMeaning: "कैसे", emoji: "🤔", speak: "How" },
      { english: "When", hindiMeaning: "कब", emoji: "⏰", speak: "When" },
      { english: "Why", hindiMeaning: "क्यों", emoji: "❔", speak: "Why" },
      { english: "How much", hindiMeaning: "कितना", emoji: "💰", speak: "How much" },
      { english: "What is this?", hindiMeaning: "यह क्या है?", emoji: "🧐", speak: "What is this?" },
      { english: "Where are you going?", hindiMeaning: "आप कहाँ जा रहे हैं?", emoji: "🚶", speak: "Where are you going?" },
    ],
  },
  {
    id: "body-health", emoji: "🩺", titleHi: "शरीर के अंग और स्वास्थ्य", titleEn: "Body & Health",
    cards: [
      { english: "Head", hindiMeaning: "सिर", emoji: "🗣️", speak: "Head" },
      { english: "Eye", hindiMeaning: "आँख", emoji: "👁️", speak: "Eye" },
      { english: "Ear", hindiMeaning: "कान", emoji: "👂", speak: "Ear" },
      { english: "Hand", hindiMeaning: "हाथ", emoji: "✋", speak: "Hand" },
      { english: "Leg", hindiMeaning: "पैर", emoji: "🦶", speak: "Leg" },
      { english: "Stomach", hindiMeaning: "पेट", emoji: "🫃", speak: "Stomach" },
      { english: "Tooth", hindiMeaning: "दांत", emoji: "🦷", speak: "Tooth" },
      { english: "Hair", hindiMeaning: "बाल", emoji: "💇", speak: "Hair" },
      { english: "Fever", hindiMeaning: "बुखार", emoji: "🤒", speak: "Fever" },
      { english: "Pain", hindiMeaning: "दर्द", emoji: "😖", speak: "Pain" },
      { english: "Sick", hindiMeaning: "बीमार", emoji: "🤢", speak: "Sick" },
      { english: "Doctor", hindiMeaning: "डॉक्टर", emoji: "🧑‍⚕️", speak: "Doctor" },
      { english: "Medicine", hindiMeaning: "दवा", emoji: "💊", speak: "Medicine" },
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
        <div class="module-title-en">${mod.titleEn}</div>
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

  document.getElementById("cardEmoji").textContent = card.emoji;
  document.getElementById("cardEnglish").textContent = card.english;
  document.getElementById("cardHindiMeaning").textContent = card.hindiMeaning;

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
  speak(card.speak);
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

  document.getElementById("quizEmoji").textContent = q.card.emoji;
  document.getElementById("quizPrompt").textContent = q.card.hindiMeaning;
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
    speak(q.card.speak);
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
