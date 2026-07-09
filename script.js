// =====================================================================
// CONTENT DATA
// Each card: english text, hindiMeaning (translation), hindiPron (how to
// say the English word, written in Devanagari for reading support),
// emoji (visual aid), and speak (what gets read aloud by the browser).
// =====================================================================

const MODULES = [
  {
    id: "alphabet",
    emoji: "🔤",
    titleHi: "अंग्रेज़ी वर्णमाला",
    titleEn: "The Alphabet",
    cards: [
      { english: "A", hindiPron: "ए", hindiMeaning: "Apple — सेब", emoji: "🍎", speak: "A, Apple" },
      { english: "B", hindiPron: "बी", hindiMeaning: "Ball — गेंद", emoji: "⚽", speak: "B, Ball" },
      { english: "C", hindiPron: "सी", hindiMeaning: "Cat — बिल्ली", emoji: "🐱", speak: "C, Cat" },
      { english: "D", hindiPron: "डी", hindiMeaning: "Dog — कुत्ता", emoji: "🐶", speak: "D, Dog" },
      { english: "E", hindiPron: "ई", hindiMeaning: "Elephant — हाथी", emoji: "🐘", speak: "E, Elephant" },
      { english: "F", hindiPron: "एफ़", hindiMeaning: "Fish — मछली", emoji: "🐟", speak: "F, Fish" },
      { english: "G", hindiPron: "जी", hindiMeaning: "Goat — बकरी", emoji: "🐐", speak: "G, Goat" },
      { english: "H", hindiPron: "एच", hindiMeaning: "Hat — टोपी", emoji: "🎩", speak: "H, Hat" },
      { english: "I", hindiPron: "आई", hindiMeaning: "Ice cream — आइसक्रीम", emoji: "🍦", speak: "I, Ice cream" },
      { english: "J", hindiPron: "जे", hindiMeaning: "Jug — जग", emoji: "🏺", speak: "J, Jug" },
      { english: "K", hindiPron: "के", hindiMeaning: "Kite — पतंग", emoji: "🪁", speak: "K, Kite" },
      { english: "L", hindiPron: "एल", hindiMeaning: "Lion — शेर", emoji: "🦁", speak: "L, Lion" },
      { english: "M", hindiPron: "एम", hindiMeaning: "Mango — आम", emoji: "🥭", speak: "M, Mango" },
      { english: "N", hindiPron: "एन", hindiMeaning: "Nose — नाक", emoji: "👃", speak: "N, Nose" },
      { english: "O", hindiPron: "ओ", hindiMeaning: "Orange — संतरा", emoji: "🍊", speak: "O, Orange" },
      { english: "P", hindiPron: "पी", hindiMeaning: "Pen — कलम", emoji: "🖊️", speak: "P, Pen" },
      { english: "Q", hindiPron: "क्यू", hindiMeaning: "Queen — रानी", emoji: "👑", speak: "Q, Queen" },
      { english: "R", hindiPron: "आर", hindiMeaning: "Rat — चूहा", emoji: "🐀", speak: "R, Rat" },
      { english: "S", hindiPron: "एस", hindiMeaning: "Sun — सूरज", emoji: "☀️", speak: "S, Sun" },
      { english: "T", hindiPron: "टी", hindiMeaning: "Tree — पेड़", emoji: "🌳", speak: "T, Tree" },
      { english: "U", hindiPron: "यू", hindiMeaning: "Umbrella — छाता", emoji: "☂️", speak: "U, Umbrella" },
      { english: "V", hindiPron: "वी", hindiMeaning: "Van — वैन", emoji: "🚐", speak: "V, Van" },
      { english: "W", hindiPron: "डबल्यू", hindiMeaning: "Watch — घड़ी", emoji: "⌚", speak: "W, Watch" },
      { english: "X", hindiPron: "एक्स", hindiMeaning: "X-ray — एक्स-रे", emoji: "🩻", speak: "X, X-ray" },
      { english: "Y", hindiPron: "वाई", hindiMeaning: "Yak — याक", emoji: "🐂", speak: "Y, Yak" },
      { english: "Z", hindiPron: "ज़ेड", hindiMeaning: "Zebra — ज़ेबरा", emoji: "🦓", speak: "Z, Zebra" },
    ],
  },
  {
    id: "greetings",
    emoji: "🙏",
    titleHi: "अभिवादन",
    titleEn: "Greetings",
    cards: [
      { english: "Hello", hindiPron: "हैलो", hindiMeaning: "नमस्ते", emoji: "👋", speak: "Hello" },
      { english: "Good morning", hindiPron: "गुड मॉर्निंग", hindiMeaning: "सुप्रभात", emoji: "🌅", speak: "Good morning" },
      { english: "Good night", hindiPron: "गुड नाइट", hindiMeaning: "शुभ रात्रि", emoji: "🌙", speak: "Good night" },
      { english: "How are you?", hindiPron: "हाउ आर यू", hindiMeaning: "आप कैसे हैं?", emoji: "🙂", speak: "How are you?" },
      { english: "I am fine", hindiPron: "आई एम फाइन", hindiMeaning: "मैं ठीक हूँ", emoji: "👍", speak: "I am fine" },
      { english: "Please", hindiPron: "प्लीज़", hindiMeaning: "कृपया", emoji: "🤲", speak: "Please" },
      { english: "Thank you", hindiPron: "थैंक यू", hindiMeaning: "धन्यवाद", emoji: "🙏", speak: "Thank you" },
      { english: "Sorry", hindiPron: "सॉरी", hindiMeaning: "माफ़ कीजिए", emoji: "😔", speak: "Sorry" },
      { english: "Yes", hindiPron: "येस", hindiMeaning: "हाँ", emoji: "✅", speak: "Yes" },
      { english: "No", hindiPron: "नो", hindiMeaning: "नहीं", emoji: "❌", speak: "No" },
      { english: "What is your name?", hindiPron: "व्हाट इज़ योर नेम", hindiMeaning: "आपका नाम क्या है?", emoji: "❓", speak: "What is your name?" },
      { english: "Goodbye", hindiPron: "गुडबाय", hindiMeaning: "अलविदा", emoji: "🚶", speak: "Goodbye" },
    ],
  },
  {
    id: "numbers",
    emoji: "🔢",
    titleHi: "गिनती",
    titleEn: "Numbers",
    cards: [
      { english: "One", hindiPron: "वन", hindiMeaning: "१ — एक", emoji: "1️⃣", speak: "One" },
      { english: "Two", hindiPron: "टू", hindiMeaning: "२ — दो", emoji: "2️⃣", speak: "Two" },
      { english: "Three", hindiPron: "थ्री", hindiMeaning: "३ — तीन", emoji: "3️⃣", speak: "Three" },
      { english: "Four", hindiPron: "फोर", hindiMeaning: "४ — चार", emoji: "4️⃣", speak: "Four" },
      { english: "Five", hindiPron: "फाइव", hindiMeaning: "५ — पांच", emoji: "5️⃣", speak: "Five" },
      { english: "Six", hindiPron: "सिक्स", hindiMeaning: "६ — छह", emoji: "6️⃣", speak: "Six" },
      { english: "Seven", hindiPron: "सेवन", hindiMeaning: "७ — सात", emoji: "7️⃣", speak: "Seven" },
      { english: "Eight", hindiPron: "एट", hindiMeaning: "८ — आठ", emoji: "8️⃣", speak: "Eight" },
      { english: "Nine", hindiPron: "नाइन", hindiMeaning: "९ — नौ", emoji: "9️⃣", speak: "Nine" },
      { english: "Ten", hindiPron: "टेन", hindiMeaning: "१० — दस", emoji: "🔟", speak: "Ten" },
      { english: "Eleven", hindiPron: "इलेवन", hindiMeaning: "११ — ग्यारह", emoji: "🔢", speak: "Eleven" },
      { english: "Twelve", hindiPron: "ट्वेल्व", hindiMeaning: "१२ — बारह", emoji: "🔢", speak: "Twelve" },
      { english: "Thirteen", hindiPron: "थर्टीन", hindiMeaning: "१३ — तेरह", emoji: "🔢", speak: "Thirteen" },
      { english: "Fourteen", hindiPron: "फोर्टीन", hindiMeaning: "१४ — चौदह", emoji: "🔢", speak: "Fourteen" },
      { english: "Fifteen", hindiPron: "फिफ्टीन", hindiMeaning: "१५ — पंद्रह", emoji: "🔢", speak: "Fifteen" },
      { english: "Sixteen", hindiPron: "सिक्सटीन", hindiMeaning: "१६ — सोलह", emoji: "🔢", speak: "Sixteen" },
      { english: "Seventeen", hindiPron: "सेवनटीन", hindiMeaning: "१७ — सत्रह", emoji: "🔢", speak: "Seventeen" },
      { english: "Eighteen", hindiPron: "एटीन", hindiMeaning: "१८ — अठारह", emoji: "🔢", speak: "Eighteen" },
      { english: "Nineteen", hindiPron: "नाइनटीन", hindiMeaning: "१९ — उन्नीस", emoji: "🔢", speak: "Nineteen" },
      { english: "Twenty", hindiPron: "ट्वेंटी", hindiMeaning: "२० — बीस", emoji: "🔢", speak: "Twenty" },
    ],
  },
  {
    id: "days",
    emoji: "📅",
    titleHi: "सप्ताह के दिन",
    titleEn: "Days of the Week",
    cards: [
      { english: "Monday", hindiPron: "मंडे", hindiMeaning: "सोमवार", emoji: "📅", speak: "Monday" },
      { english: "Tuesday", hindiPron: "ट्यूज़डे", hindiMeaning: "मंगलवार", emoji: "📅", speak: "Tuesday" },
      { english: "Wednesday", hindiPron: "वेन्ज़डे", hindiMeaning: "बुधवार", emoji: "📅", speak: "Wednesday" },
      { english: "Thursday", hindiPron: "थर्सडे", hindiMeaning: "गुरुवार", emoji: "📅", speak: "Thursday" },
      { english: "Friday", hindiPron: "फ्राइडे", hindiMeaning: "शुक्रवार", emoji: "📅", speak: "Friday" },
      { english: "Saturday", hindiPron: "सैटरडे", hindiMeaning: "शनिवार", emoji: "📅", speak: "Saturday" },
      { english: "Sunday", hindiPron: "संडे", hindiMeaning: "रविवार", emoji: "📅", speak: "Sunday" },
    ],
  },
  {
    id: "family",
    emoji: "👨‍👩‍👧",
    titleHi: "परिवार",
    titleEn: "Family",
    cards: [
      { english: "Mother", hindiPron: "मदर", hindiMeaning: "माँ", emoji: "👩", speak: "Mother" },
      { english: "Father", hindiPron: "फादर", hindiMeaning: "पिताजी", emoji: "👨", speak: "Father" },
      { english: "Sister", hindiPron: "सिस्टर", hindiMeaning: "बहन", emoji: "👧", speak: "Sister" },
      { english: "Brother", hindiPron: "ब्रदर", hindiMeaning: "भाई", emoji: "👦", speak: "Brother" },
      { english: "Son", hindiPron: "सन", hindiMeaning: "बेटा", emoji: "👶", speak: "Son" },
      { english: "Daughter", hindiPron: "डॉटर", hindiMeaning: "बेटी", emoji: "👧", speak: "Daughter" },
      { english: "Grandmother", hindiPron: "ग्रैंडमदर", hindiMeaning: "दादी / नानी", emoji: "👵", speak: "Grandmother" },
      { english: "Grandfather", hindiPron: "ग्रैंडफादर", hindiMeaning: "दादा / नाना", emoji: "👴", speak: "Grandfather" },
      { english: "Friend", hindiPron: "फ्रेंड", hindiMeaning: "दोस्त", emoji: "🤝", speak: "Friend" },
    ],
  },
  {
    id: "everyday",
    emoji: "🏠",
    titleHi: "रोज़मर्रा के शब्द",
    titleEn: "Everyday Words",
    cards: [
      { english: "Water", hindiPron: "वाटर", hindiMeaning: "पानी", emoji: "💧", speak: "Water" },
      { english: "Food", hindiPron: "फूड", hindiMeaning: "खाना", emoji: "🍛", speak: "Food" },
      { english: "House", hindiPron: "हाउस", hindiMeaning: "घर", emoji: "🏠", speak: "House" },
      { english: "Money", hindiPron: "मनी", hindiMeaning: "पैसा", emoji: "💰", speak: "Money" },
      { english: "Time", hindiPron: "टाइम", hindiMeaning: "समय", emoji: "⏰", speak: "Time" },
      { english: "Phone", hindiPron: "फोन", hindiMeaning: "फ़ोन", emoji: "📱", speak: "Phone" },
      { english: "Book", hindiPron: "बुक", hindiMeaning: "किताब", emoji: "📖", speak: "Book" },
      { english: "Market", hindiPron: "मार्केट", hindiMeaning: "बाज़ार", emoji: "🛒", speak: "Market" },
      { english: "School", hindiPron: "स्कूल", hindiMeaning: "स्कूल", emoji: "🏫", speak: "School" },
      { english: "Hospital", hindiPron: "हॉस्पिटल", hindiMeaning: "अस्पताल", emoji: "🏥", speak: "Hospital" },
    ],
  },
  {
    id: "colors-objects", emoji: "🎨", titleHi: "रंग और घर का सामान", titleEn: "Colors & Household Objects",
    cards: [
      { english: "Red", hindiPron: "रेड", hindiMeaning: "लाल", emoji: "🔴", speak: "Red" },
      { english: "Blue", hindiPron: "ब्लू", hindiMeaning: "नीला", emoji: "🔵", speak: "Blue" },
      { english: "Green", hindiPron: "ग्रीन", hindiMeaning: "हरा", emoji: "🟢", speak: "Green" },
      { english: "Yellow", hindiPron: "येलो", hindiMeaning: "पीला", emoji: "🟡", speak: "Yellow" },
      { english: "Black", hindiPron: "ब्लैक", hindiMeaning: "काला", emoji: "⚫", speak: "Black" },
      { english: "White", hindiPron: "व्हाइट", hindiMeaning: "सफ़ेद", emoji: "⚪", speak: "White" },
      { english: "Pink", hindiPron: "पिंक", hindiMeaning: "गुलाबी", emoji: "🩷", speak: "Pink" },
      { english: "Orange", hindiPron: "ऑरेंज", hindiMeaning: "नारंगी", emoji: "🟠", speak: "Orange" },
      { english: "Purple", hindiPron: "पर्पल", hindiMeaning: "बैंगनी", emoji: "🟣", speak: "Purple" },
      { english: "Brown", hindiPron: "ब्राउन", hindiMeaning: "भूरा", emoji: "🟤", speak: "Brown" },
      { english: "Chair", hindiPron: "चेयर", hindiMeaning: "कुर्सी", emoji: "🪑", speak: "Chair" },
      { english: "Table", hindiPron: "टेबल", hindiMeaning: "मेज़", emoji: "🍽️", speak: "Table" },
      { english: "Door", hindiPron: "डोर", hindiMeaning: "दरवाज़ा", emoji: "🚪", speak: "Door" },
      { english: "Bed", hindiPron: "बेड", hindiMeaning: "बिस्तर", emoji: "🛏️", speak: "Bed" },
      { english: "Plate", hindiPron: "प्लेट", hindiMeaning: "थाली", emoji: "🥣", speak: "Plate" },
      { english: "Glass", hindiPron: "ग्लास", hindiMeaning: "गिलास", emoji: "🥛", speak: "Glass" },
      { english: "Spoon", hindiPron: "स्पून", hindiMeaning: "चम्मच", emoji: "🥄", speak: "Spoon" },
      { english: "Window", hindiPron: "विंडो", hindiMeaning: "खिड़की", emoji: "🪟", speak: "Window" },
      { english: "Key", hindiPron: "की", hindiMeaning: "चाबी", emoji: "🔑", speak: "Key" },
    ],
  },
  {
    id: "pronouns", emoji: "🙋", titleHi: "सर्वनाम और \"होना\"", titleEn: "Pronouns & \"To Be\"",
    cards: [
      { english: "I", hindiPron: "आई", hindiMeaning: "मैं", emoji: "🙋‍♀️", speak: "I" },
      { english: "You", hindiPron: "यू", hindiMeaning: "तुम / आप", emoji: "👉", speak: "You" },
      { english: "He", hindiPron: "ही", hindiMeaning: "वह (पुरुष)", emoji: "👨", speak: "He" },
      { english: "She", hindiPron: "शी", hindiMeaning: "वह (स्त्री)", emoji: "👩", speak: "She" },
      { english: "We", hindiPron: "वी", hindiMeaning: "हम", emoji: "👨‍👩‍👧", speak: "We" },
      { english: "They", hindiPron: "दे", hindiMeaning: "वे", emoji: "👥", speak: "They" },
      { english: "I am", hindiPron: "आई एम", hindiMeaning: "मैं हूँ", emoji: "🙋‍♀️", speak: "I am" },
      { english: "You are", hindiPron: "यू आर", hindiMeaning: "आप हैं", emoji: "👉", speak: "You are" },
      { english: "He is", hindiPron: "ही इज़", hindiMeaning: "वह है (पुरुष)", emoji: "👨", speak: "He is" },
      { english: "She is", hindiPron: "शी इज़", hindiMeaning: "वह है (स्त्री)", emoji: "👩", speak: "She is" },
      { english: "This is", hindiPron: "दिस इज़", hindiMeaning: "यह है", emoji: "👇", speak: "This is" },
      { english: "That is", hindiPron: "दैट इज़", hindiMeaning: "वह है (दूर की वस्तु)", emoji: "👆", speak: "That is" },
    ],
  },
  {
    id: "questions", emoji: "❓", titleHi: "प्रश्न शब्द", titleEn: "Question Words",
    cards: [
      { english: "What", hindiPron: "व्हाट", hindiMeaning: "क्या", emoji: "❓", speak: "What" },
      { english: "Where", hindiPron: "व्हेयर", hindiMeaning: "कहाँ", emoji: "📍", speak: "Where" },
      { english: "Who", hindiPron: "हू", hindiMeaning: "कौन", emoji: "🙋", speak: "Who" },
      { english: "How", hindiPron: "हाउ", hindiMeaning: "कैसे", emoji: "🤔", speak: "How" },
      { english: "When", hindiPron: "व्हेन", hindiMeaning: "कब", emoji: "⏰", speak: "When" },
      { english: "Why", hindiPron: "व्हाय", hindiMeaning: "क्यों", emoji: "❔", speak: "Why" },
      { english: "How much", hindiPron: "हाउ मच", hindiMeaning: "कितना", emoji: "💰", speak: "How much" },
      { english: "What is this?", hindiPron: "व्हाट इज़ दिस", hindiMeaning: "यह क्या है?", emoji: "🧐", speak: "What is this?" },
      { english: "Where are you going?", hindiPron: "व्हेयर आर यू गोइंग", hindiMeaning: "आप कहाँ जा रहे हैं?", emoji: "🚶", speak: "Where are you going?" },
    ],
  },
  {
    id: "body-health", emoji: "🩺", titleHi: "शरीर के अंग और स्वास्थ्य", titleEn: "Body & Health",
    cards: [
      { english: "Head", hindiPron: "हेड", hindiMeaning: "सिर", emoji: "🗣️", speak: "Head" },
      { english: "Eye", hindiPron: "आई", hindiMeaning: "आँख", emoji: "👁️", speak: "Eye" },
      { english: "Ear", hindiPron: "इयर", hindiMeaning: "कान", emoji: "👂", speak: "Ear" },
      { english: "Hand", hindiPron: "हैंड", hindiMeaning: "हाथ", emoji: "✋", speak: "Hand" },
      { english: "Leg", hindiPron: "लेग", hindiMeaning: "पैर", emoji: "🦶", speak: "Leg" },
      { english: "Stomach", hindiPron: "स्टमक", hindiMeaning: "पेट", emoji: "🫃", speak: "Stomach" },
      { english: "Tooth", hindiPron: "टूथ", hindiMeaning: "दांत", emoji: "🦷", speak: "Tooth" },
      { english: "Hair", hindiPron: "हेयर", hindiMeaning: "बाल", emoji: "💇", speak: "Hair" },
      { english: "Fever", hindiPron: "फीवर", hindiMeaning: "बुखार", emoji: "🤒", speak: "Fever" },
      { english: "Pain", hindiPron: "पेन", hindiMeaning: "दर्द", emoji: "😖", speak: "Pain" },
      { english: "Sick", hindiPron: "सिक", hindiMeaning: "बीमार", emoji: "🤢", speak: "Sick" },
      { english: "Doctor", hindiPron: "डॉक्टर", hindiMeaning: "डॉक्टर", emoji: "🧑‍⚕️", speak: "Doctor" },
      { english: "Medicine", hindiPron: "मेडिसिन", hindiMeaning: "दवा", emoji: "💊", speak: "Medicine" },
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

// =====================================================================
// HOME SCREEN — build module cards
// =====================================================================

function renderHome() {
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
  document.getElementById("cardHindiPron").textContent = card.hindiPron ? `(${card.hindiPron})` : "";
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

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
}

function goNext() {
  const mod = state.currentModule;
  if (state.currentIndex < mod.cards.length - 1) {
    state.currentIndex++;
    renderCard();
  } else {
    saveProgress(mod.id, state.currentIndex, true);
    document.getElementById("completeModuleName").textContent =
      `आपने "${mod.titleHi}" पूरा कर लिया।`;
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
