const LETTERS = ["A", "B", "C", "D", "E", "F", "G"];

// Palet kartu 3D warna-warni ala Quizizz
const OPTION_THEMES = [
  "bg-[#2f6dae] hover:bg-[#3a7ec4] border-[#1d4875]",
  "bg-[#22969f] hover:bg-[#2ab0ba] border-[#156268]",
  "bg-[#d99116] hover:bg-[#eb9f1d] border-[#966109]",
  "bg-[#c94763] hover:bg-[#db5370] border-[#8c2b40]",
  "bg-[#7b42bc] hover:bg-[#8d52d1] border-[#522882]"
];

const CHAPTER_ACCENTS = [
  "from-sky-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-violet-500 to-purple-600"
];

const screens = {
  menu: document.getElementById("menu-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const els = {
  chapterList: document.getElementById("chapter-list"),
  shuffleToggle: document.getElementById("shuffle-toggle"),
  btnAllChapters: document.getElementById("btn-all-chapters"),
  btnBackMenu: document.getElementById("btn-back-menu"),
  quizChapterTitle: document.getElementById("quiz-chapter-title"),
  quizCounter: document.getElementById("quiz-counter"),
  streakBadge: document.getElementById("streak-badge"),
  progressFill: document.getElementById("progress-fill"),
  questionBadge: document.getElementById("question-badge"),
  scoreLive: document.getElementById("score-live"),
  questionText: document.getElementById("question-text"),
  questionArabic: document.getElementById("question-arabic"),
  questionTable: document.getElementById("question-table"),
  questionStatements: document.getElementById("question-statements"),
  questionPrompt: document.getElementById("question-prompt"),
  optionsList: document.getElementById("options-list"),
  complexActions: document.getElementById("complex-actions"),
  btnCheck: document.getElementById("btn-check"),
  feedbackBar: document.getElementById("feedback-bar"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackSub: document.getElementById("feedback-sub"),
  btnNext: document.getElementById("btn-next"),
  resultEmoji: document.getElementById("result-emoji"),
  resultTitle: document.getElementById("result-title"),
  resultPercent: document.getElementById("result-percent"),
  resultBar: document.getElementById("result-bar"),
  statCorrect: document.getElementById("stat-correct"),
  statWrong: document.getElementById("stat-wrong"),
  statStreak: document.getElementById("stat-streak"),
  btnRetryWrong: document.getElementById("btn-retry-wrong"),
  btnRetryAll: document.getElementById("btn-retry-all"),
  btnResultMenu: document.getElementById("btn-result-menu")
};

let state = {
  title: "",
  originalQuestions: [],
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  wrongQuestions: [],
  selected: new Set(),
  answered: false
};

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle("hidden", key !== name);
  });
  els.feedbackBar.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderMenu() {
  els.chapterList.innerHTML = "";
  let totalQuestions = 0;

  QUIZ_DATA.forEach((chapter, idx) => {
    totalQuestions += chapter.questions.length;
    const accent = CHAPTER_ACCENTS[idx % CHAPTER_ACCENTS.length];
    const btn = document.createElement("button");
    btn.className =
      "group flex items-center justify-between gap-4 w-full text-left bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 hover:border-fuchsia-400/60 p-4 rounded-2xl transition cursor-pointer shadow-lg";
    btn.innerHTML = `
      <div class="flex items-center gap-3.5 min-w-0">
        <div class="w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center font-bold text-lg shrink-0 shadow-md">
          ${chapter.id}
        </div>
        <div class="min-w-0">
          <h3 class="font-bold text-base text-white group-hover:text-amber-200 transition truncate">${chapter.title}</h3>
          <p class="text-xs text-purple-200/75">${chapter.questions.length} soal latihan</p>
        </div>
      </div>
      <span class="px-3 py-1.5 rounded-xl bg-white/10 group-hover:bg-fuchsia-500 text-xs font-bold shrink-0 transition">
        Mulai ▶
      </span>
    `;
    btn.addEventListener("click", () => startQuiz(chapter.title, chapter.questions));
    els.chapterList.appendChild(btn);
  });

  els.btnAllChapters.textContent = `🚀 Kerjakan Semua Bab (${totalQuestions} Soal)`;
}

function startQuiz(title, questionPool) {
  const shouldShuffle = els.shuffleToggle.checked;
  state = {
    title,
    originalQuestions: [...questionPool],
    questions: shouldShuffle ? shuffle(questionPool) : [...questionPool],
    currentIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    wrongQuestions: [],
    selected: new Set(),
    answered: false
  };

  els.quizChapterTitle.textContent = title;
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const isComplex = q.type === "pg_kompleks";

  state.selected.clear();
  state.answered = false;

  els.quizCounter.textContent = `${state.currentIndex + 1} / ${state.questions.length}`;
  els.streakBadge.textContent = `🔥 ${state.streak}`;
  els.progressFill.style.width = `${(state.currentIndex / state.questions.length) * 100}%`;
  els.scoreLive.textContent = `Benar: ${state.score}`;

  els.questionBadge.textContent = isComplex
    ? `PG Kompleks • Pilih ${q.answer.length} jawaban`
    : "Pilihan Ganda";
  els.questionBadge.className = isComplex
    ? "px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-200 border border-amber-400/40"
    : "px-3 py-1 rounded-full text-xs font-bold bg-fuchsia-500/25 text-fuchsia-200 border border-fuchsia-400/30";

  els.questionText.textContent = q.question || "";

  // Arabic block
  if (q.arabic) {
    els.questionArabic.innerHTML = q.arabic;
    els.questionArabic.classList.remove("hidden");
  } else {
    els.questionArabic.classList.add("hidden");
  }

  // Table block
  if (q.table) {
    const arabicCols = new Set(q.table.arabicCols || []);
    const thead = `<thead><tr class="bg-white/10 text-purple-100">${q.table.headers
      .map((h) => `<th class="border border-white/15 px-3 py-2.5 text-left font-bold">${h}</th>`)
      .join("")}</tr></thead>`;
    const tbody = `<tbody>${q.table.rows
      .map(
        (row) =>
          `<tr class="odd:bg-white/[0.03]">${row
            .map(
              (cell, idx) =>
                `<td class="border border-white/15 px-3 py-2.5 ${
                  arabicCols.has(idx) ? "arabic-text text-right text-xl text-amber-50" : "text-sm sm:text-base"
                }">${cell}</td>`
            )
            .join("")}</tr>`
      )
      .join("")}</tbody>`;
    els.questionTable.innerHTML = `<table class="w-full border-collapse rounded-xl overflow-hidden">${thead}${tbody}</table>`;
    els.questionTable.classList.remove("hidden");
  } else {
    els.questionTable.classList.add("hidden");
  }

  // Statements block
  if (q.statements && q.statements.length) {
    els.questionStatements.innerHTML = q.statements.map((s) => `<li>${s}</li>`).join("");
    els.questionStatements.classList.remove("hidden");
  } else {
    els.questionStatements.classList.add("hidden");
  }

  // Prompt block
  if (q.prompt) {
    els.questionPrompt.textContent = q.prompt;
    els.questionPrompt.classList.remove("hidden");
  } else {
    els.questionPrompt.classList.add("hidden");
  }

  // Auto 2-column grid ala Quizizz jika semua opsi ringkas, 1-column jika panjang
  const allShort = q.options.every((o) => o.length <= 42);
  els.optionsList.className = allShort
    ? "grid grid-cols-1 sm:grid-cols-2 gap-3"
    : "grid grid-cols-1 gap-3";

  els.optionsList.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const theme = OPTION_THEMES[idx % OPTION_THEMES.length];
    const btn = document.createElement("button");
    btn.dataset.index = idx;
    btn.className = `option-btn group flex items-center gap-3.5 w-full text-left text-white font-semibold px-4 py-3.5 rounded-2xl border-b-4 active:border-b-0 active:translate-y-0.5 transition duration-150 cursor-pointer shadow-lg ${theme}`;
    btn.innerHTML = `
      <span class="option-key w-9 h-9 rounded-xl bg-black/25 flex items-center justify-center font-bold text-sm shrink-0">
        ${LETTERS[idx] || idx + 1}
      </span>
      <span class="flex-1 ${q.optionsArabic ? "arabic-text text-right text-2xl font-normal" : "text-sm sm:text-base leading-snug"}">
        ${opt}
      </span>
    `;
    btn.addEventListener("click", () => handleOptionClick(idx, isComplex));
    els.optionsList.appendChild(btn);
  });

  els.feedbackBar.classList.add("hidden");
  els.complexActions.classList.toggle("hidden", !isComplex);
}

function handleOptionClick(idx, isComplex) {
  if (state.answered) return;

  if (!isComplex) {
    state.selected.clear();
    state.selected.add(idx);
    gradeCurrentQuestion();
    return;
  }

  const btn = els.optionsList.querySelector(`[data-index="${idx}"]`);
  if (state.selected.has(idx)) {
    state.selected.delete(idx);
    btn.classList.remove("ring-4", "ring-white", "scale-[1.01]");
  } else {
    state.selected.add(idx);
    btn.classList.add("ring-4", "ring-white", "scale-[1.01]");
  }
}

function gradeCurrentQuestion() {
  const q = state.questions[state.currentIndex];
  if (state.selected.size === 0) return;

  state.answered = true;
  const correctSet = new Set(q.answer);
  const isCorrect =
    state.selected.size === correctSet.size &&
    [...state.selected].every((i) => correctSet.has(i));

  const optionBtns = els.optionsList.querySelectorAll(".option-btn");
  optionBtns.forEach((btn) => {
    const idx = Number(btn.dataset.index);
    btn.disabled = true;
    btn.classList.remove("ring-4", "ring-white", "scale-[1.01]", "cursor-pointer");

    if (correctSet.has(idx)) {
      btn.className =
        "option-btn flex items-center gap-3.5 w-full text-left text-white font-bold px-4 py-3.5 rounded-2xl border-b-4 bg-emerald-500 border-emerald-700 ring-2 ring-emerald-200 shadow-lg shadow-emerald-950/50 transition";
    } else if (state.selected.has(idx)) {
      btn.className =
        "option-btn flex items-center gap-3.5 w-full text-left text-white font-semibold px-4 py-3.5 rounded-2xl border-b-4 bg-rose-600 border-rose-800 ring-2 ring-rose-200 transition";
    } else {
      btn.classList.add("opacity-35", "saturate-50");
    }
  });

  const correctLetters = q.answer.map((i) => LETTERS[i] || i + 1).join(", ");

  if (isCorrect) {
    state.score++;
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    els.scoreLive.textContent = `Benar: ${state.score}`;
    els.streakBadge.textContent = `🔥 ${state.streak}`;

    els.feedbackBar.className =
      "fixed bottom-0 left-0 right-0 z-50 bg-emerald-600 border-t-4 border-emerald-400 text-white shadow-2xl animate-slide-up";
    els.feedbackTitle.textContent = state.streak >= 3 ? `🔥 Benar! Streak ${state.streak}x` : "✅ Benar!";
    els.feedbackSub.textContent = "Mantap, lanjut ke soal berikutnya.";
  } else {
    state.streak = 0;
    state.wrongQuestions.push(q);
    els.streakBadge.textContent = `🔥 0`;

    els.feedbackBar.className =
      "fixed bottom-0 left-0 right-0 z-50 bg-rose-600 border-t-4 border-rose-400 text-white shadow-2xl animate-slide-up";
    els.feedbackTitle.textContent = "❌ Kurang Tepat";
    els.feedbackSub.textContent = `Kunci jawaban: ${correctLetters}`;
  }

  els.complexActions.classList.add("hidden");
  els.btnNext.textContent =
    state.currentIndex === state.questions.length - 1 ? "Lihat Hasil 🏆" : "Soal Berikutnya →";
  els.feedbackBar.classList.remove("hidden");
}

function showResult() {
  const total = state.questions.length;
  const wrong = total - state.score;
  const percent = Math.round((state.score / total) * 100);

  els.progressFill.style.width = "100%";
  els.resultTitle.textContent = state.title;
  els.resultPercent.textContent = `${percent}%`;
  els.resultBar.style.width = `${percent}%`;
  els.statCorrect.textContent = state.score;
  els.statWrong.textContent = wrong;
  els.statStreak.textContent = state.maxStreak;

  els.resultEmoji.textContent = percent >= 90 ? "🏆" : percent >= 70 ? "🔥" : "💪";

  if (state.wrongQuestions.length > 0) {
    els.btnRetryWrong.textContent = `🔁 Ulangi Soal yang Salah (${state.wrongQuestions.length})`;
    els.btnRetryWrong.classList.remove("hidden");
  } else {
    els.btnRetryWrong.classList.add("hidden");
  }

  showScreen("result");
}

// Events
els.btnAllChapters.addEventListener("click", () => {
  const all = QUIZ_DATA.flatMap((c) => c.questions);
  startQuiz("Semua Bab", all);
});

els.btnBackMenu.addEventListener("click", () => showScreen("menu"));
els.btnResultMenu.addEventListener("click", () => showScreen("menu"));
els.btnCheck.addEventListener("click", gradeCurrentQuestion);

els.btnNext.addEventListener("click", () => {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex++;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showResult();
  }
});

els.btnRetryAll.addEventListener("click", () => {
  startQuiz(state.title, state.originalQuestions);
});

els.btnRetryWrong.addEventListener("click", () => {
  startQuiz(`${state.title} (Perbaikan)`, state.wrongQuestions);
});

renderMenu();