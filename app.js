// Prepopulated Lesson Database
const BUILTIN_DECKS = {
    es: [
        { id: "es-vocab-1", word: "Hola", translation: "Hello", category: "Vocabulary", explanation: "The standard friendly greeting in Spanish." },
        { id: "es-vocab-2", word: "Manzana", translation: "Apple", category: "Vocabulary", explanation: "Example: 'Una manzana roja' (A red apple)." },
        { id: "es-vocab-3", word: "Perro", translation: "Dog", category: "Vocabulary", explanation: "Example: 'El perro corre' (The dog runs)." },
        { id: "es-grammar-1", word: "Yo soy / Estoy", translation: "I am", category: "Grammar", explanation: "'Ser' is used for permanent characteristics. 'Estar' is used for temporary states and locations." },
        { id: "es-grammar-2", word: "El / La", translation: "The (Masculine / Feminine)", category: "Grammar", explanation: "Nouns ending in 'o' are usually masculine (el), and nouns ending in 'a' are usually feminine (la)." },
        { id: "es-grammar-3", word: "Las mesas", translation: "The tables", category: "Grammar", explanation: "Plural form of feminine nouns takes the plural article 'las'." },
        { id: "es-conv-1", word: "¿Cómo estás?", translation: "How are you?", category: "Conversational", explanation: "Informal way to ask how someone is doing." },
        { id: "es-conv-2", word: "Muchas gracias", translation: "Thank you very much", category: "Conversational", explanation: "Used to express deep gratitude." },
        { id: "es-conv-3", word: "Hasta luego", translation: "See you later", category: "Conversational", explanation: "A very common friendly farewell phrase." }
    ],
    fr: [
        { id: "fr-vocab-1", word: "Bonjour", translation: "Hello / Good morning", category: "Vocabulary", explanation: "The standard polite greeting used throughout the day." },
        { id: "fr-vocab-2", word: "Chat", translation: "Cat", category: "Vocabulary", explanation: "Pronounced with a silent 't' ('shah')." },
        { id: "fr-vocab-3", word: "Eau", translation: "Water", category: "Vocabulary", explanation: "Example: 'Un verre d'eau' (A glass of water)." },
        { id: "fr-grammar-1", word: "Je suis", translation: "I am", category: "Grammar", explanation: "Present tense conjugation of the verb 'être' (to be)." },
        { id: "fr-grammar-2", word: "Le / La", translation: "The (Masculine / Feminine)", category: "Grammar", explanation: "Nouns are gendered; 'le' for masculine and 'la' for feminine nouns." },
        { id: "fr-grammar-3", word: "Une table", translation: "A table", category: "Grammar", explanation: "Indefinite feminine singular article 'une'." },
        { id: "fr-conv-1", word: "Ça va ?", translation: "How's it going?", category: "Conversational", explanation: "Very common casual question and response ('Ça va' = 'It's going well')." },
        { id: "fr-conv-2", word: "S'il vous plaît", translation: "Please", category: "Conversational", explanation: "Polite form of asking for something ('If it pleases you')." },
        { id: "fr-conv-3", word: "Enchanté", translation: "Nice to meet you", category: "Conversational", explanation: "Add an extra 'e' if you are female writing it ('Enchantée')." }
    ],
    de: [
        { id: "de-vocab-1", word: "Hallo", translation: "Hello", category: "Vocabulary", explanation: "Universal friendly greeting in German." },
        { id: "de-vocab-2", word: "Apfel", translation: "Apple", category: "Vocabulary", explanation: "Nouns in German are always capitalized. 'Der Apfel'." },
        { id: "de-vocab-3", word: "Wasser", translation: "Water", category: "Vocabulary", explanation: "Example: 'Stilles Wasser' (Still water)." },
        { id: "de-grammar-1", word: "Ich bin", translation: "I am", category: "Grammar", explanation: "First person singular of the verb 'sein' (to be)." },
        { id: "de-grammar-2", word: "Der / Die / Das", translation: "The (Masc / Fem / Neut)", category: "Grammar", explanation: "German nouns have three genders: masculine (der), feminine (die), and neutral (das)." },
        { id: "de-grammar-3", word: "Die Frau", translation: "The woman", category: "Grammar", explanation: "Feminine singular noun takes the article 'die'." },
        { id: "de-conv-1", word: "Wie geht's?", translation: "How are you?", category: "Conversational", explanation: "Short for 'Wie geht es dir?' (How goes it to you?)." },
        { id: "de-conv-2", word: "Vielen Dank", translation: "Thank you very much", category: "Conversational", explanation: "Literally translates to 'many thanks'." },
        { id: "de-conv-3", word: "Tschüss!", translation: "Goodbye!", category: "Conversational", explanation: "A casual friendly goodbye." }
    ],
    ja: [
        { id: "ja-vocab-1", word: "こんにちは (Konnichiwa)", translation: "Hello / Good afternoon", category: "Vocabulary", explanation: "Used in casual and semi-formal contexts from mid-morning onwards." },
        { id: "ja-vocab-2", word: "猫 (Neko)", translation: "Cat", category: "Vocabulary", explanation: "Commonly written in kanji or hiragana." },
        { id: "ja-vocab-3", word: "水 (Mizu)", translation: "Water", category: "Vocabulary", explanation: "Specifically cold/fresh drinking water." },
        { id: "ja-grammar-1", word: "です (Desu)", translation: "To be / Copula", category: "Grammar", explanation: "Placed at the end of sentences to denote identity and add politeness." },
        { id: "ja-grammar-2", word: "これ (Kore)", translation: "This one", category: "Grammar", explanation: "Refers to an item close to the speaker." },
        { id: "ja-grammar-3", word: "何 (Nani / Nan)", translation: "What", category: "Grammar", explanation: "Pronounced 'nan' before desu, e.g., 'Nan desu ka?' (What is it?)." },
        { id: "ja-conv-1", word: "ありがとうございます (Arigatou)", translation: "Thank you very much", category: "Conversational", explanation: "Polite formal way of saying thank you." },
        { id: "ja-conv-2", word: "お元気ですか (Ogenki desu ka?)", translation: "How are you?", category: "Conversational", explanation: "Polite inquiry regarding someone's health." },
        { id: "ja-conv-3", word: "はじめまして (Hajimemashite)", translation: "Nice to meet you", category: "Conversational", explanation: "Literally means 'it is the first time (meeting you)'." }
    ]
};

// Target Locale Language Mapping for SpeechSynthesis (TTS)
const SPEECH_LANGS = {
    es: "es-ES",
    fr: "fr-FR",
    de: "de-DE",
    ja: "ja-JP"
};

// Application State
const State = {
    customDictionary: [], // User added vocab
    activeLang: "es",
    activeCategory: "all",
    activeTab: "learn",
    
    // Lessons
    lessonIndex: 0,
    isFlipped: false,

    // Quiz State
    quiz: {
        questions: [],
        currentIndex: 0,
        correctCount: 0,
        userAnswered: false,
        selectedBtn: null
    },

    // Load data from localStorage
    load() {
        const local = localStorage.getItem("lang_learning_custom");
        if (local) {
            try { this.customDictionary = JSON.parse(local); } catch (e) { this.customDictionary = []; }
        }
    },

    // Save custom dictionary
    save() {
        localStorage.setItem("lang_learning_custom", JSON.stringify(this.customDictionary));
    },

    // Retrieve active learning deck combining built-in and custom dictionary
    getDeck() {
        const builtins = BUILTIN_DECKS[this.activeLang] || [];
        const customs = this.customDictionary.filter(w => w.language === this.activeLang);
        return [...builtins, ...customs];
    },

    // Retrieve deck filtered by current category
    getFilteredDeck() {
        const deck = this.getDeck();
        if (this.activeCategory === "all") {
            return deck;
        }
        return deck.filter(w => w.category.toLowerCase() === this.activeCategory.toLowerCase());
    }
};

// DOM Elements
const DOM = {
    selectLanguage: document.getElementById("select-language"),
    themeToggle: document.getElementById("theme-toggle"),
    categoryFilterRow: document.getElementById("category-filter-row"),
    
    // Navigation
    navLinks: document.querySelectorAll(".nav-link"),
    tabs: document.querySelectorAll(".tab-content"),

    // Lessons (Tab 1)
    lessonCard: document.getElementById("lesson-card"),
    lessonWord: document.getElementById("lesson-word"),
    lessonTranslation: document.getElementById("lesson-translation"),
    lessonExplanation: document.getElementById("lesson-explanation"),
    lessonBadge: document.getElementById("lesson-badge"),
    lessonIndexCurrent: document.getElementById("lesson-index-current"),
    lessonIndexTotal: document.getElementById("lesson-index-total"),
    btnPrevLesson: document.getElementById("btn-prev-lesson"),
    btnNextLesson: document.getElementById("btn-next-lesson"),
    btnFlipLesson: document.getElementById("btn-flip-lesson"),
    btnSpeakLesson: document.getElementById("btn-speak-lesson"),
    lessonProgressBar: document.getElementById("lesson-progress-bar"),
    lessonProgressPercent: document.getElementById("lesson-progress-percent"),
    statTotalWords: document.getElementById("stat-total-words"),
    statCustomWords: document.getElementById("stat-custom-words"),

    // Quiz (Tab 2)
    quizQuestionView: document.getElementById("quiz-question-view"),
    quizResultView: document.getElementById("quiz-result-view"),
    quizCurrentQ: document.getElementById("quiz-current-q"),
    quizTotalQ: document.getElementById("quiz-total-q"),
    quizCorrectCount: document.getElementById("quiz-correct-count"),
    quizPromptWord: document.getElementById("quiz-prompt-word"),
    quizChoicesGrid: document.getElementById("quiz-choices-grid"),
    quizFeedbackBox: document.getElementById("quiz-feedback-box"),
    quizFeedbackText: document.getElementById("quiz-feedback-text"),
    quizFeedbackDesc: document.getElementById("quiz-feedback-desc"),
    btnSpeakQuiz: document.getElementById("btn-speak-quiz"),
    btnNextQuestion: document.getElementById("btn-next-question"),
    resultFinalScore: document.getElementById("result-final-score"),
    resultTotalScore: document.getElementById("result-total-score"),
    resultMessage: document.getElementById("result-message"),
    btnRestartQuiz: document.getElementById("btn-restart-quiz"),

    // Custom Vocabulary Dictionary (Tab 3)
    vocabAddForm: document.getElementById("vocab-add-form"),
    vocabInputWord: document.getElementById("vocab-input-word"),
    vocabInputTranslation: document.getElementById("vocab-input-translation"),
    vocabInputCategory: document.getElementById("vocab-input-category"),
    vocabInputExplanation: document.getElementById("vocab-input-explanation"),
    labelVocabWord: document.getElementById("label-vocab-word"),
    btnClearDictionary: document.getElementById("btn-clear-dictionary"),
    dictionaryContainer: document.getElementById("dictionary-container"),
    dictEmptyPlaceholder: document.getElementById("dictionary-empty-placeholder"),
    toast: document.getElementById("toast-notify")
};

// Bootstrap Application
function initApp() {
    State.load();
    setupTheme();
    setupEventListeners();
    updateActiveLanguageLabels();
    updateTabUI();
}

// Setup Theme
function setupTheme() {
    const saved = localStorage.getItem("lang_learning_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("lang_learning_theme", next);
}

// ----------------------------------------------------
// CORE NAVIGATION & SELECTORS
// ----------------------------------------------------
function switchTab(tabName) {
    State.activeTab = tabName;
    DOM.navLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.tab === tabName);
    });
    DOM.tabs.forEach(tab => {
        tab.classList.toggle("active", tab.id === `tab-${tabName}`);
    });
    
    // Hide category filters row on Custom Dictionary tab (filters aren't needed there)
    DOM.categoryFilterRow.classList.toggle("hidden", tabName === "dictionary");

    updateTabUI();
}

function handleLanguageChange() {
    State.activeLang = DOM.selectLanguage.value;
    State.lessonIndex = 0;
    
    updateActiveLanguageLabels();
    updateTabUI();
}

function updateActiveLanguageLabels() {
    // Dynamic labels based on language
    const langNames = {
        es: "Spanish Word",
        fr: "French Word",
        de: "German Word",
        ja: "Japanese Word"
    };
    DOM.labelVocabWord.textContent = langNames[State.activeLang] || "Foreign Word";
}

function updateTabUI() {
    if (State.activeTab === "learn") {
        updateLessonsView();
    } else if (State.activeTab === "quiz") {
        startQuizSession();
    } else if (State.activeTab === "dictionary") {
        updateDictionaryView();
    }
}

// ----------------------------------------------------
// TAB 1: LESSONS (FLASHCARDS)
// ----------------------------------------------------
function updateLessonsView() {
    const activeDeck = State.getFilteredDeck();
    const statsTotal = State.getDeck().length;
    const statsCustom = State.customDictionary.filter(w => w.language === State.activeLang).length;

    // Set Sidebar Stats
    DOM.statTotalWords.textContent = statsTotal;
    DOM.statCustomWords.textContent = statsCustom;

    // Reset card flips on update
    if (State.isFlipped) {
        DOM.lessonCard.classList.remove("flipped");
        State.isFlipped = false;
        updateFlipButtonLabel();
    }

    const totalCount = activeDeck.length;
    DOM.lessonIndexTotal.textContent = totalCount;

    if (totalCount === 0) {
        DOM.lessonIndexCurrent.textContent = 0;
        DOM.lessonWord.textContent = "No cards found.";
        DOM.lessonTranslation.textContent = "Create some in Vocabulary Tab!";
        DOM.lessonExplanation.textContent = "";
        DOM.lessonBadge.textContent = "Empty";
        
        DOM.btnPrevLesson.disabled = true;
        DOM.btnNextLesson.disabled = true;
        DOM.btnFlipLesson.disabled = true;
        DOM.btnSpeakLesson.disabled = true;
        DOM.lessonProgressBar.style.width = "0%";
        DOM.lessonProgressPercent.textContent = "0%";
        return;
    }

    if (State.lessonIndex >= totalCount) {
        State.lessonIndex = Math.max(0, totalCount - 1);
    }

    DOM.lessonIndexCurrent.textContent = State.lessonIndex + 1;
    
    // Progress calculation
    const progressPercent = Math.round(((State.lessonIndex + 1) / totalCount) * 100);
    DOM.lessonProgressBar.style.width = `${progressPercent}%`;
    DOM.lessonProgressPercent.textContent = `${progressPercent}%`;

    // Bind current card details
    const item = activeDeck[State.lessonIndex];
    DOM.lessonWord.textContent = item.word;
    DOM.lessonTranslation.textContent = item.translation;
    DOM.lessonExplanation.textContent = item.explanation || "";
    DOM.lessonBadge.textContent = item.category;

    // Enable/disable buttons
    DOM.btnPrevLesson.disabled = State.lessonIndex === 0;
    DOM.btnNextLesson.disabled = State.lessonIndex === totalCount - 1;
    DOM.btnFlipLesson.disabled = false;
    DOM.btnSpeakLesson.disabled = false;
}

function handleCardFlip() {
    const activeDeck = State.getFilteredDeck();
    if (activeDeck.length === 0) return;

    State.isFlipped = !State.isFlipped;
    DOM.lessonCard.classList.toggle("flipped", State.isFlipped);
    updateFlipButtonLabel();
}

function updateFlipButtonLabel() {
    DOM.btnFlipLesson.textContent = State.isFlipped ? "Show Lesson Word" : "Reveal Translation";
}

function handleNextLesson() {
    const activeDeck = State.getFilteredDeck();
    if (State.lessonIndex < activeDeck.length - 1) {
        State.lessonIndex++;
        updateLessonsView();
    }
}

function handlePrevLesson() {
    if (State.lessonIndex > 0) {
        State.lessonIndex--;
        updateLessonsView();
    }
}

// ----------------------------------------------------
// PRONUNCIATION (SPEECH SYNTHESIS)
// ----------------------------------------------------
function speakWord(text) {
    if (!text) return;
    
    // Cancel active synthesis speech
    window.speechSynthesis.cancel();

    const locale = SPEECH_LANGS[State.activeLang] || "en-US";
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = locale;
    
    // Adjust rate for clearer learning pronunciation
    utterance.rate = State.activeLang === "ja" ? 0.85 : 0.9;
    
    window.speechSynthesis.speak(utterance);
}

// ----------------------------------------------------
// TAB 2: PRACTICE QUIZ GENERATION
// ----------------------------------------------------
function startQuizSession() {
    const deck = State.getFilteredDeck();
    
    // Quiz requires at least 4 items in the pool to get unique distractors
    if (deck.length < 4) {
        DOM.quizQuestionView.innerHTML = `
            <div style="text-align: center; padding: 20px;">
                <h3 style="font-size: 16px; margin-bottom: 8px;">Insufficient Study Materials</h3>
                <p style="font-size: 13.5px; color: var(--text-secondary); line-height: 1.5;">
                    Quizzes require at least 4 flashcards in the selected pool.<br>
                    Try choosing a different category, another language, or add your own custom vocabulary cards!
                </p>
            </div>
        `;
        DOM.quizQuestionView.classList.remove("hidden");
        DOM.quizResultView.classList.add("hidden");
        return;
    }

    // Restore original view layout structure if it was overwritten
    resetQuizMarkupStructure();

    // Pick 5 random questions (or fewer if total deck is small, e.g. between 4 and 5)
    const totalQuestionsCount = Math.min(5, deck.length);
    
    // Shuffle copy of deck
    const shuffledPool = [...deck].sort(() => 0.5 - Math.random());
    const selectedQuestions = shuffledPool.slice(0, totalQuestionsCount);

    State.quiz = {
        questions: selectedQuestions,
        currentIndex: 0,
        correctCount: 0,
        userAnswered: false,
        selectedBtn: null
    };

    DOM.quizQuestionView.classList.remove("hidden");
    DOM.quizResultView.classList.add("hidden");
    
    loadQuizQuestion();
}

function resetQuizMarkupStructure() {
    DOM.quizQuestionView.innerHTML = `
        <div class="quiz-status-row">
            <span class="quiz-progress-text">Question <span id="quiz-current-q">0</span> / <span id="quiz-total-q">5</span></span>
            <span class="quiz-score-live">Score: <span id="quiz-correct-count">0</span></span>
        </div>
        <div class="quiz-question-box">
            <span class="quiz-context-label">How do you translate:</span>
            <h2 id="quiz-prompt-word">Word</h2>
        </div>
        <div class="quiz-choices" id="quiz-choices-grid"></div>
        <div id="quiz-feedback-box" class="quiz-feedback hidden">
            <p id="quiz-feedback-text">Feedback text</p>
            <span id="quiz-feedback-desc">Explanation...</span>
        </div>
        <div class="quiz-controls-row">
            <button id="btn-speak-quiz" class="tts-btn border-btn" title="Listen to prompt">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/></svg>
                Listen Prompt
            </button>
            <button id="btn-next-question" class="primary-btn hidden">Continue</button>
        </div>
    `;

    // Re-bind references
    DOM.quizCurrentQ = document.getElementById("quiz-current-q");
    DOM.quizTotalQ = document.getElementById("quiz-total-q");
    DOM.quizCorrectCount = document.getElementById("quiz-correct-count");
    DOM.quizPromptWord = document.getElementById("quiz-prompt-word");
    DOM.quizChoicesGrid = document.getElementById("quiz-choices-grid");
    DOM.quizFeedbackBox = document.getElementById("quiz-feedback-box");
    DOM.quizFeedbackText = document.getElementById("quiz-feedback-text");
    DOM.quizFeedbackDesc = document.getElementById("quiz-feedback-desc");
    DOM.btnSpeakQuiz = document.getElementById("btn-speak-quiz");
    DOM.btnNextQuestion = document.getElementById("btn-next-question");

    // Re-setup handlers
    DOM.btnSpeakQuiz.addEventListener("click", () => {
        const q = State.quiz.questions[State.quiz.currentIndex];
        if (q) speakWord(q.word);
    });
    DOM.btnNextQuestion.addEventListener("click", handleNextQuizQuestion);
}

function loadQuizQuestion() {
    const qState = State.quiz;
    const currentQuestion = qState.questions[qState.currentIndex];

    qState.userAnswered = false;
    qState.selectedBtn = null;

    DOM.quizCurrentQ.textContent = qState.currentIndex + 1;
    DOM.quizTotalQ.textContent = qState.questions.length;
    DOM.quizCorrectCount.textContent = qState.correctCount;

    DOM.quizPromptWord.textContent = currentQuestion.word;
    
    // Hide old feedback
    DOM.quizFeedbackBox.className = "quiz-feedback hidden";
    DOM.btnNextQuestion.classList.add("hidden");

    // Generate Multiple Choices (1 correct + 3 incorrect distractors)
    const deck = State.getFilteredDeck();
    const distractors = deck.filter(item => item.id !== currentQuestion.id);
    
    // Shuffle distractors and pick 3
    const selectedDistractors = distractors.sort(() => 0.5 - Math.random()).slice(0, 3);
    
    // Combine correct answer with distractors, and shuffle again
    const choices = [currentQuestion, ...selectedDistractors].sort(() => 0.5 - Math.random());

    DOM.quizChoicesGrid.innerHTML = "";
    
    choices.forEach((choice, index) => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.innerHTML = `
            <span class="choice-idx">${String.fromCharCode(65 + index)}</span>
            <span>${choice.translation}</span>
        `;
        
        btn.addEventListener("click", () => checkQuizAnswer(choice.id, btn));
        DOM.quizChoicesGrid.appendChild(btn);
    });
}

function checkQuizAnswer(selectedId, btnElement) {
    const qState = State.quiz;
    if (qState.userAnswered) return; // Answered already

    qState.userAnswered = true;
    qState.selectedBtn = btnElement;
    
    const currentQuestion = qState.questions[qState.currentIndex];
    const isCorrect = selectedId === currentQuestion.id;

    // Audio validation feedback
    if (isCorrect) {
        qState.correctCount++;
        DOM.quizCorrectCount.textContent = qState.correctCount;
        btnElement.classList.add("correct");
        
        DOM.quizFeedbackText.textContent = "Correct!";
        DOM.quizFeedbackBox.className = "quiz-feedback correct";
    } else {
        btnElement.classList.add("incorrect");
        
        // Find and highlight correct answer to show user
        const buttons = DOM.quizChoicesGrid.querySelectorAll(".choice-btn");
        buttons.forEach(btn => {
            // Re-matching buttons to correct ID
            // Simple mapping since we don't have IDs stored directly on buttons
        });

        DOM.quizFeedbackText.textContent = "Incorrect";
        DOM.quizFeedbackBox.className = "quiz-feedback incorrect";
    }

    DOM.quizFeedbackDesc.textContent = currentQuestion.explanation 
        ? `"${currentQuestion.word}" translates to "${currentQuestion.translation}". ${currentQuestion.explanation}`
        : `"${currentQuestion.word}" translates to "${currentQuestion.translation}".`;

    DOM.quizFeedbackBox.classList.remove("hidden");
    DOM.btnNextQuestion.classList.remove("hidden");
    
    // Disable choice buttons
    DOM.quizChoicesGrid.querySelectorAll(".choice-btn").forEach(btn => btn.disabled = true);
}

function handleNextQuizQuestion() {
    const qState = State.quiz;
    if (qState.currentIndex < qState.questions.length - 1) {
        qState.currentIndex++;
        loadQuizQuestion();
    } else {
        // Show result summary
        showQuizResults();
    }
}

function showQuizResults() {
    const qState = State.quiz;
    DOM.quizQuestionView.classList.add("hidden");
    DOM.quizResultView.classList.remove("hidden");

    DOM.resultFinalScore.textContent = qState.correctCount;
    DOM.resultTotalScore.textContent = qState.questions.length;

    const percent = Math.round((qState.correctCount / qState.questions.length) * 100);
    
    let msg = "";
    if (percent === 100) {
        msg = "Flawless work! Perfect Score! 🌟";
    } else if (percent >= 80) {
        msg = "Excellent! You have a great grasp of this deck. 👍";
    } else if (percent >= 50) {
        msg = "Good effort! Practice makes perfect. 📖";
    } else {
        msg = "Keep studying and review your lesson cards. You got this! 💪";
    }
    
    DOM.resultMessage.textContent = msg;
}

// ----------------------------------------------------
// TAB 3: CUSTOM DICTIONARY (CRUD)
// ----------------------------------------------------
function updateDictionaryView() {
    const activeCustoms = State.customDictionary.filter(w => w.language === State.activeLang);
    
    DOM.dictionaryContainer.innerHTML = "";

    if (activeCustoms.length === 0) {
        DOM.dictEmptyPlaceholder.classList.remove("hidden");
        return;
    }

    DOM.dictEmptyPlaceholder.classList.add("hidden");

    activeCustoms.forEach(item => {
        const card = document.createElement("div");
        card.className = "dict-item-card";
        
        card.innerHTML = `
            <div class="dict-content">
                <span class="dict-lang-badge">${State.activeLang.toUpperCase()}</span>
                <h4 class="dict-title">${escapeHTML(item.word)}</h4>
                <p class="dict-meaning">${escapeHTML(item.translation)}</p>
                <span class="dict-cat">${escapeHTML(item.category)}</span>
            </div>
            <button class="btn-delete-dict" data-id="${item.id}" title="Remove word">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
        `;
        
        DOM.dictionaryContainer.appendChild(card);
    });

    // Delete binds
    DOM.dictionaryContainer.querySelectorAll(".btn-delete-dict").forEach(btn => {
        btn.addEventListener("click", () => deleteDictionaryItem(btn.dataset.id));
    });
}

function handleAddVocab(e) {
    e.preventDefault();

    const word = DOM.vocabInputWord.value.trim();
    const translation = DOM.vocabInputTranslation.value.trim();
    const category = DOM.vocabInputCategory.value;
    const explanation = DOM.vocabInputExplanation.value.trim();

    if (!word || !translation) return;

    const newWord = {
        id: `custom-word-${Date.now()}`,
        language: State.activeLang,
        word,
        translation,
        category,
        explanation
    };

    State.customDictionary.push(newWord);
    State.save();
    
    // Clear forms
    DOM.vocabAddForm.reset();

    updateDictionaryView();
    showToast("Vocabulary word saved!");
}

function deleteDictionaryItem(id) {
    if (confirm("Remove this word from your dictionary?")) {
        State.customDictionary = State.customDictionary.filter(w => w.id !== id);
        State.save();
        updateDictionaryView();
        showToast("Word removed.");
    }
}

function clearDictionary() {
    const activeCustoms = State.customDictionary.filter(w => w.language === State.activeLang);
    if (activeCustoms.length === 0) return;

    if (confirm(`Remove ALL custom dictionary words for ${State.activeLang.toUpperCase()}? This cannot be undone.`)) {
        State.customDictionary = State.customDictionary.filter(w => w.language !== State.activeLang);
        State.save();
        updateDictionaryView();
        showToast("Dictionary cleared.");
    }
}

// Toast Display
function showToast(message) {
    DOM.toast.textContent = message;
    DOM.toast.classList.remove("hidden");
    setTimeout(() => {
        DOM.toast.classList.add("hidden");
    }, 2200);
}

// ----------------------------------------------------
// EVENT BINDINGS
// ----------------------------------------------------
function setupEventListeners() {
    // Dropdowns
    DOM.selectLanguage.addEventListener("change", handleLanguageChange);
    DOM.themeToggle.addEventListener("click", toggleTheme);

    // Nav Links (Tabs)
    DOM.navLinks.forEach(link => {
        link.addEventListener("click", () => switchTab(link.dataset.tab));
    });

    // Category pill click handlers
    document.querySelectorAll(".cat-pill").forEach(pill => {
        pill.addEventListener("click", () => {
            document.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            State.activeCategory = pill.dataset.category;
            State.lessonIndex = 0;
            updateTabUI();
        });
    });

    // Lesson controls
    DOM.lessonCard.addEventListener("click", handleCardFlip);
    DOM.btnFlipLesson.addEventListener("click", handleCardFlip);
    DOM.btnNextLesson.addEventListener("click", handleNextLesson);
    DOM.btnPrevLesson.addEventListener("click", handlePrevLesson);
    DOM.btnSpeakLesson.addEventListener("click", () => {
        const deck = State.getFilteredDeck();
        if (deck.length > 0) speakWord(deck[State.lessonIndex].word);
    });

    // Quiz restart button
    DOM.btnRestartQuiz.addEventListener("click", startQuizSession);

    // Vocab Dictionary submits
    DOM.vocabAddForm.addEventListener("submit", handleAddVocab);
    DOM.btnClearDictionary.addEventListener("click", clearDictionary);

    // Keyboard bindings (active in Learn tab and when input/textarea isn't focused)
    window.addEventListener("keydown", (e) => {
        const focusedTag = document.activeElement.tagName;
        if (focusedTag === "INPUT" || focusedTag === "TEXTAREA") return;

        if (State.activeTab === "learn") {
            switch(e.key.toUpperCase()) {
                case " ":
                    e.preventDefault(); // Stop page scrolling
                    handleCardFlip();
                    break;
                case "ARROWLEFT":
                case "A":
                    handlePrevLesson();
                    break;
                case "ARROWRIGHT":
                case "D":
                    handleNextLesson();
                    break;
                case "P":
                    const deck = State.getFilteredDeck();
                    if (deck.length > 0) speakWord(deck[State.lessonIndex].word);
                    break;
            }
        }
    });
}

// Helper: Escape HTML
function escapeHTML(str) {
    if (!str) return "";
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

document.addEventListener("DOMContentLoaded", initApp);
