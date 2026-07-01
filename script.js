// ================= LIVE STATISTICS GLOBAL REPOSITORIES =================
let userXP = 0;
let solvedTestsCount = 0;
let learnedVocabCount = 0;

function updateLiveStats() {
    document.getElementById('stat-xp').innerText = `${userXP} XP`;
    document.getElementById('stat-tests').innerText = `${solvedTestsCount} ta`;
    document.getElementById('stat-vocab').innerText = `${learnedVocabCount} / 5000+`;
}

// ================= DARK/LIGHT MODE CONTROL =================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const htmlEl = document.documentElement;

if (localStorage.getItem('theme') === 'light') {
    htmlEl.classList.remove('dark');
    themeIcon.className = 'fas fa-sun text-amber-500';
} else {
    htmlEl.classList.add('dark');
    themeIcon.className = 'fas fa-moon text-indigo-400';
}

themeToggleBtn.addEventListener('click', () => {
    if (htmlEl.classList.contains('dark')) {
        htmlEl.classList.remove('dark');
        themeIcon.className = 'fas fa-sun text-amber-500';
        localStorage.setItem('theme', 'light');
    } else {
        htmlEl.classList.add('dark');
        themeIcon.className = 'fas fa-moon text-indigo-400';
        localStorage.setItem('theme', 'dark');
    }
});

// ================= NAVIGATION SYSTEM =================
function showPage(pageId) {
    document.querySelectorAll('.page-section').forEach(p => p.classList.add('hidden'));
    const targeted = document.getElementById(`page-${pageId}`);
    if (targeted) targeted.classList.remove('hidden');

    document.querySelectorAll('.fixed button').forEach(btn => {
        if(btn.getAttribute('onclick').includes(pageId)) {
            btn.classList.add('text-blue-500');
        } else {
            btn.classList.remove('text-blue-500');
        }
    });
}

// ================= KENGAYTIRILGAN GRAMMATIKA VA MULTI-TEST BAZASI =================
const grammarDB = {
    nouns: {
        title: "A1: Nouns & Proper Articles",
        rule: "Sanaladigan birlik otlar oldidan 'A' yoki 'An' ishlatiladi. Unli tovushlar oldidan 'An', undoshlar oldidan esa 'A' qo'yiladi. Aniq narsalar uchun 'The' ishlatiladi.",
        tests: [
            { q: "She has ___ unique idea for the new project.", opts: ["A) a", "B) an", "C) the"], correct: 0 },
            { q: "I saw ___ apple on the table. ___ apple was delicious.", opts: ["A) a / The", "B) an / The", "C) an / A"], correct: 1 },
            { q: "Would you like ___ cup of tea?", opts: ["A) a", "B) an", "C) no article"], correct: 0 },
            { q: "He is ___ honest manager.", opts: ["A) a", "B) an", "C) the"], correct: 1 }
        ]
    },
    tenses: {
        title: "A2: Present & Past Tenses",
        rule: "Present Simple odatiy tusga kirgan harakatlar uchun (V1/V-s). Past Simple esa o'tib ketgan aniq vaqtlar uchun (V2/V-ed) ishlatiladi.",
        tests: [
            { q: "They ___ to Spain last summer for vacation.", opts: ["A) go", "B) went", "C) have gone"], correct: 1 },
            { q: "Water ___ at 100 degrees Celsius.", opts: ["A) boil", "B) boils", "C) is boiling"], correct: 1 },
            { q: "While I ___ a book, the phone rang suddenly.", opts: ["A) read", "B) was reading", "C) am reading"], correct: 1 },
            { q: "Look! The train ___ now.", opts: ["A) comes", "B) is coming", "C) came"], correct: 1 }
        ]
    },
    conditionals: {
        title: "B1: Conditionals (If Rules)",
        rule: "First Conditional kelajakdagi real ehtimollar (If + Present, Will + V1). Second Conditional xayoliy yoki hozirgi zamonga zid vaziyatlar uchun (If + Past, Would + V1) qo'llaniladi.",
        tests: [
            { q: "If I ___ rich, I would buy a private spaceship.", opts: ["A) am", "B) was / were", "C) will be"], correct: 1 },
            { q: "If it rains tomorrow, we ___ the picnic.", opts: ["A) cancel", "B) will cancel", "C) would cancel"], correct: 1 },
            { q: "If you had studied harder, you ___ the exam last week.", opts: ["A) will pass", "B) would have passed", "C) passed"], correct: 1 }
        ]
    },
    passive: {
        title: "B2: Passive Voice",
        rule: "Majhul nisbat (Passive Voice) ish-harakatni kim bajarganidan ko'ra ob'ekt muhimroq bo'lganda ishlatiladi. Formulalari: 'be + V3'.",
        tests: [
            { q: "This classical palace ___ in 1895 by a famous architect.", opts: ["A) built", "B) was built", "C) was building"], correct: 1 },
            { q: "The dynamic reports ___ updated every single hour.", opts: ["A) are", "B) is", "C) being"], correct: 0 },
            { q: "A new stadium ___ in our city center right now.", opts: ["A) is built", "B) is being built", "C) was built"], correct: 1 }
        ]
    },
    inversion: {
        title: "C1: Inversion in English",
        rule: "Gapni inkor yuklamalari (Seldom, Rarely, Never, Scarcely) bilan boshlaganimizda urg'uni oshirish uchun yordamchi fe'l egadan oldinga o'tadi.",
        tests: [
            { q: "Seldom ___ such a breathtaking view in my life.", opts: ["A) I have seen", "B) have I seen", "C) I saw"], correct: 1 },
            { q: "Not only ___ the test, but he also got the maximum score.", opts: ["A) did he pass", "B) he passed", "C) has he pass"], correct: 0 },
            { q: "Under no circumstances ___ touch this red emergency trigger.", opts: ["A) you should", "B) should you", "C) you must"], correct: 1 }
        ]
    },
    gerund: {
        title: "C1: Gerund vs Infinitive",
        rule: "Ba'zi fe'llardan keyin faqat Gerund (-ing), ba'zilaridan keyin esa faqat Infinitive (to + verb) keladi. (e.g., avoid + ing, decide + to).",
        tests: [
            { q: "You should avoid ___ heavy meals right before sleeping.", opts: ["A) to eat", "B) eating", "C) eat"], correct: 1 },
            { q: "They managed ___ the difficult challenge despite the crisis.", opts: ["A) to overcome", "B) overcoming", "C) overcome"], correct: 0 },
            { q: "I don't mind ___ you with your graduation thesis.", opts: ["A) to help", "B) helping", "C) help"], correct: 1 }
        ]
    }
};

let currentGrammarKey = "";
let currentGrammarTestIndex = 0;

function loadGrammarLesson(key) {
    currentGrammarKey = key;
    currentGrammarTestIndex = 0;
    const lesson = grammarDB[key];
    
    document.getElementById('grammar-workspace').classList.remove('hidden');
    document.getElementById('grammar-title').innerText = lesson.title;
    document.getElementById('grammar-rule-text').innerText = lesson.rule;
    
    renderGrammarQuestion();
}

function renderGrammarQuestion() {
    const lesson = grammarDB[currentGrammarKey];
    const currentTest = lesson.tests[currentGrammarTestIndex];
    
    document.getElementById('grammar-test-index').innerText = `Test: ${currentGrammarTestIndex + 1}/${lesson.tests.length}`;
    document.getElementById('grammar-question').innerText = currentTest.q;
    
    const optsBox = document.getElementById('grammar-options');
    optsBox.innerHTML = "";
    currentTest.opts.forEach((opt, idx) => {
        optsBox.innerHTML += `
            <label class="flex items-center gap-2 p-2 bg-slate-100 dark:bg-slate-900 border dark:border-slate-800 rounded-lg cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 transition">
                <input type="radio" name="grammar-ans" value="${idx}"> <span>${opt}</span>
            </label>
        `;
    });
    
    document.getElementById('grammar-feedback').classList.add('hidden');
    document.getElementById('next-grammar-btn').classList.add('hidden');
}

function checkGrammarAnswer() {
    const selected = document.querySelector('input[name="grammar-ans"]:checked');
    const fbox = document.getElementById('grammar-feedback');
    if (!selected) return;

    const lesson = grammarDB[currentGrammarKey];
    const currentTest = lesson.tests[currentGrammarTestIndex];

    fbox.classList.remove('hidden');
    if (parseInt(selected.value) === currentTest.correct) {
        fbox.innerText = "To'g'ri javob! 🎉 (+10 XP)";
        fbox.className = "text-xs font-bold text-center text-emerald-500 block";
        userXP += 10;
        solvedTestsCount += 1;
        updateLiveStats();
    } else {
        fbox.innerText = "Xato javob, qoidani qayta tahlil qiling! ❌";
        fbox.className = "text-xs font-bold text-center text-red-500 block";
    }

    // Agar yana test bo'lsa Keyingi tugmasini ko'rsatish
    if (currentGrammarTestIndex < lesson.tests.length - 1) {
        document.getElementById('next-grammar-btn').classList.remove('hidden');
    } else {
        fbox.innerText += " (Ushbu mavzuning barcha testlarini tugatdingiz!)";
    }
}

function nextGrammarTest() {
    const lesson = grammarDB[currentGrammarKey];
    if (currentGrammarTestIndex < lesson.tests.length - 1) {
        currentGrammarTestIndex++;
        renderGrammarQuestion();
    }
}

// ================= INTERAKTIV KO'P TARMOQLI LUG'ATLAR BAZASI =================
const vocabWords = [
    { word: "Incorporate", translation: "Birlashtirmoq, kiritmoq", level: "B2" },
    { word: "Pinnacle", translation: "Eng yuqori cho'qqi, marra", level: "C1" },
    { word: "Fluency", translation: "Ravanlik, tildan erkin foydalanish", level: "B1" },
    { word: "Resilient", translation: "Chidamli, tezda o'zini tiklaydigan", level: "C1" },
    { word: "Ambigious", translation: "Mavhum, ikki xil ma'noli", level: "B2" },
    { word: "Obtain", translation: "Qo'lga kiritmoq, olmoq", level: "A2" }
];
let vocabIndex = 0;

function flipVocabCard() {
    document.getElementById('vocab-translation').innerText = vocabWords[vocabIndex].translation;
    document.getElementById('vocab-translation').classList.remove('text-slate-400', 'italic');
    document.getElementById('vocab-translation').classList.add('text-blue-500', 'font-bold');
}

function learnNextWord() {
    userXP += 5;
    learnedVocabCount += 1;
    updateLiveStats();
    
    vocabIndex = (vocabIndex + 1) % vocabWords.length;
    document.getElementById('vocab-level').innerText = `${vocabWords[vocabIndex].level} Word`;
    document.getElementById('vocab-word').innerText = vocabWords[vocabIndex].word;
    document.getElementById('vocab-translation').innerText = "Yashirin holat (Bosilsa ochiladi)";
    document.getElementById('vocab-translation').className = "text-sm text-slate-400 mt-2 italic";
}

// ================= IELTS HUB (KO'P BOSQICHLI MOCK TESTLAR) =================
const ieltsDB = {
    reading: {
        title: "IELTS Academic Reading Module",
        tests: [
            {
                text: "The depletion of global rainforests has systematically accelerated over the last decade. Environmental scientists argue that losing these bio-diverse ecosystems alters carbon-dioxide balance indexes.",
                q: "What is directly affected by the loss of global rainforests?",
                opts: ["A) Carbon-dioxide balance indexes.", "B) Dynamic winter ocean currents.", "C) Local trade taxes."],
                correct: 0
            },
            {
                text: "Artificial Intelligence frameworks are revolutionizing neural mapping processes. Early test phases display a 40% enhancement in diagnosing micro-level cognitive shifts.",
                q: "What percentage of enhancement was registered in early AI diagnoses?",
                opts: ["A) 20%", "B) 40%", "C) 60%"],
                correct: 1
            }
        ]
    },
    listening: {
        title: "IELTS Listening Module (Simulation)",
        tests: [
            {
                text: "[🔊 Audio Transcript]: Welcome to the International Library. Registration requires an ID card and a verified payment receipt before September 4th.",
                q: "What is the final registration deadline mentioned in the audio?",
                opts: ["A) August 1st", "B) September 4th", "C) October 12th"],
                correct: 1
            },
            {
                text: "[🔊 Audio Transcript]: The campus shuttle operates from Gate A every fifteen minutes starting from 7:30 AM.",
                q: "How often does the campus shuttle leave Gate A?",
                opts: ["A) Every 5 mins", "B) Every 15 mins", "C) Every hour"],
                correct: 1
            }
        ]
    }
};
let currentIeltsKey = "";
let currentIeltsTestIndex = 0;

function loadIeltsModule(moduleKey) {
    currentIeltsKey = moduleKey;
    currentIeltsTestIndex = 0;
    
    document.querySelectorAll('.ielts-btn').forEach(b => {
        if(b.getAttribute('onclick').includes(moduleKey)) b.classList.add('active-ielts');
        else b.classList.remove('active-ielts');
    });

    document.getElementById('ielts-workspace').classList.remove('hidden');
    renderIeltsQuestion();
}

function renderIeltsQuestion() {
    const data = ieltsDB[currentIeltsKey];
    const currentTest = data.tests[currentIeltsTestIndex];

    document.getElementById('ielts-title').innerText = data.title;
    document.getElementById('ielts-test-index').innerText = `Test: ${currentIeltsTestIndex + 1}/${data.tests.length}`;
    document.getElementById('ielts-material-text').innerText = currentTest.text;
    document.getElementById('ielts-question').innerText = currentTest.q;

    const opts = document.getElementById('ielts-options');
    opts.innerHTML = "";
    currentTest.opts.forEach((opt, idx) => {
        opts.innerHTML += `
            <label class="flex items-center gap-2 p-2 bg-slate-100 dark:bg-slate-900 border dark:border-slate-800 rounded-lg cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 transition">
                <input type="radio" name="ielts-ans" value="${idx}"> <span>${opt}</span>
            </label>
        `;
    });
    document.getElementById('ielts-feedback').classList.add('hidden');
    document.getElementById('next-ielts-btn').classList.add('hidden');
}

function checkIeltsAnswer() {
    const selected = document.querySelector('input[name="ielts-ans"]:checked');
    const fbox = document.getElementById('ielts-feedback');
    if(!selected) return;

    const data = ieltsDB[currentIeltsKey];
    const currentTest = data.tests[currentIeltsTestIndex];

    fbox.classList.remove('hidden');
    if(parseInt(selected.value) === currentTest.correct) {
        fbox.innerText = "To'g'ri! IELTS band balingiz mukammallashmoqda. 🎉 (+20 XP)";
        fbox.className = "text-xs font-bold text-center text-emerald-500 block";
        userXP += 20;
        solvedTestsCount += 1;
        updateLiveStats();
    } else {
        fbox.innerText = "Xato javob. Matnni qayta ko'rib chiqing. ❌";
        fbox.className = "text-xs font-bold text-center text-red-500 block";
    }

    if (currentIeltsTestIndex < data.tests.length - 1) {
        document.getElementById('next-ielts-btn').classList.remove('hidden');
    }
}

function nextIeltsTest() {
    const data = ieltsDB[currentIeltsKey];
    if (currentIeltsTestIndex < data.tests.length - 1) {
        currentIeltsTestIndex++;
        renderIeltsQuestion();
    }
}

// ================= SPEAKING AI SIMULATION =================
let voiceRecording = false;
const micBtn = document.getElementById('speak-mic-btn');

micBtn.addEventListener('click', () => {
    if(!voiceRecording) {
        voiceRecording = true;
        micBtn.classList.add('bg-red-500', 'animate-pulse');
        document.getElementById('speak-mic-status').innerText = "Ovoz yozilmoqda... (Gapiring)";
    } else {
        voiceRecording = false;
        micBtn.classList.remove('bg-red-500', 'animate-pulse');
        document.getElementById('speak-mic-status').innerText = "Mikrofon yuklanmoqda.";
        
        document.getElementById('speaking-user-box').classList.remove('hidden');
        setTimeout(() => {
            document.getElementById('speaking-ai-analysis').classList.remove('hidden');
            userXP += 15;
            updateLiveStats();
        }, 1000);
    }
});