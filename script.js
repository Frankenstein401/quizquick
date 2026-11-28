const LETTERS = ["A", "B", "C", "D", "E", "F", "G"];

const ICONS = {
  check: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`,
  x: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>`,
  checkCircle: `<svg class="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  xCircle: `<svg class="w-5 h-5 text-red-700" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`,
  chevronRight: `<svg class="w-4 h-4 text-zinc-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>`
};

const screens = {
  menu: document.getElementById("menu-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen")
};

const els = {
  chapterList: document.getElementById("chapter-list"),
  shuffleToggle: document.getElementById("shuffle-toggle"),
  btnAllChapters: document.getElementById("btn-all-chapters"),
  btnAllLabel: document.getElementById("btn-all-label"),
  btnBackMenu: document.getElementById("btn-back-menu"),
  quizChapterTitle: document.getElementById("quiz-chapter-title"),
  quizCounter: document.getElementById("quiz-counter"),
  streakBadge: document.getElementById("streak-badge"),
  streakText: document.getElementById("streak-text"),
  progressFill: document.getElementById("progress-fill"),
  questionBadge: document.getElementById("question-badge"),
  scoreLive: document.getElementById("score-live"),
  questionText: document.getElementById("question-text"),
  questionArabic: document.getElementById("question-arabic"),
  questionTable: document.getElementById("question-table"),
  questionStatements: document.getElementById("question-statements"),
  questionPrompt: document.getElementById("question-prompt"),
  optionsList: document.getElementById("options-list"),
  complexDock: document.getElementById("complex-dock"),
  btnCheck: document.getElementById("btn-check"),
  feedbackBar: document.getElementById("feedback-bar"),
  feedbackIcon: document.getElementById("feedback-icon"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackSub: document.getElementById("feedback-sub"),
  btnNext: document.getElementById("btn-next"),
  btnNextLabel: document.getElementById("btn-next-label"),
  resultTitle: document.getElementById("result-title"),
  resultPercent: document.getElementById("result-percent"),
  resultDetail: document.getElementById("result-detail"),
  resultBar: document.getElementById("result-bar"),
  statCorrect: document.getElementById("stat-correct"),
  statWrong: document.getElementById("stat-wrong"),
  statStreak: document.getElementById("stat-streak"),
  btnRetryWrong: document.getElementById("btn-retry-wrong"),
  btnRetryWrongLabel: document.getElementById("btn-retry-wrong-label"),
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
  els.complexDock.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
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

  QUIZ_DATA.forEach((chapter) => {
    totalQuestions += chapter.questions.length;
    const cleanTitle = chapter.title.replace(/^Bab\s*\d+\s*:\s*/i, "");
    const btn = document.createElement("button");
    btn.className =
      "w-full text-left bg-white border border-zinc-200 hover:border-zinc-400 active:bg-zinc-50 rounded-xl px-4 py-3.5 flex items-center justify-between gap-3 transition touch-manipulation cursor-pointer";
    btn.innerHTML = `
      <div class="flex items-center gap-3.5 min-w-0">
        <span class="w-9 h-9 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-800 font-bold text-sm flex items-center justify-center shrink-0">
          ${chapter.id}
        </span>
        <div class="min-w-0">
          <p class="font-semibold text-sm sm:text-[15px] text-zinc-900 leading-snug">${cleanTitle}</p>
          <p class="text-xs text-zinc-500 mt-0.5">${chapter.questions.length} soal</p>
        </div>
      </div>
      ${ICONS.chevronRight}
    `;
    btn.addEventListener("click", () => startQuiz(chapter.title, chapter.questions));
    els.chapterList.appendChild(btn);
  });

  els.btnAllLabel.textContent = `Kerjakan Semua Bab (${totalQuestions} Soal)`;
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

  els.quizCounter.textContent = `${state.currentIndex + 1}/${state.questions.length}`;
  els.progressFill.style.width = `${(state.currentIndex / state.questions.length) * 100}%`;
  els.scoreLive.textContent = `${state.score} benar`;

  if (state.streak >= 2) {
    els.streakText.textContent = `${state.streak} beruntun`;
    els.streakBadge.classList.remove("hidden");
  } else {
    els.streakBadge.classList.add("hidden");
  }

  els.questionBadge.textContent = isComplex
    ? `PG Kompleks - Pilih ${q.answer.length} jawaban`
    : "Pilihan Ganda";
  els.questionBadge.className = isComplex
    ? "text-xs font-semibold uppercase tracking-wider text-amber-700"
    : "text-xs font-semibold uppercase tracking-wider text-zinc-500";

  els.questionText.textContent = q.question || "";

  if (q.arabic) {
    els.questionArabic.innerHTML = q.arabic;
    els.questionArabic.classList.remove("hidden");
  } else {
    els.questionArabic.classList.add("hidden");
  }

  if (q.table) {
    const arabicCols = new Set(q.table.arabicCols || []);
    const thead = `<thead><tr class="bg-zinc-50 text-zinc-600">${q.table.headers
      .map((h) => `<th class="border border-zinc-200 px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider">${h}</th>`)
      .join("")}</tr></thead>`;
    const tbody = `<tbody>${q.table.rows
      .map(
        (row) =>
          `<tr>${row
            .map(
              (cell, idx) =>
                `<td class="border border-zinc-200 px-3 py-2 ${
                  arabicCols.has(idx) ? "arabic-text text-right text-xl text-zinc-900" : "text-sm text-zinc-800"
                }">${cell}</td>`
            )
            .join("")}</tr>`
      )
      .join("")}</tbody>`;
    els.questionTable.innerHTML = `<table class="w-full border-collapse">${thead}${tbody}</table>`;
    els.questionTable.classList.remove("hidden");
  } else {
    els.questionTable.classList.add("hidden");
  }

  if (q.statements && q.statements.length) {
    els.questionStatements.innerHTML = q.statements.map((s) => `<li>${s}</li>`).join("");
    els.questionStatements.classList.remove("hidden");
  } else {
    els.questionStatements.classList.add("hidden");
  }

  if (q.prompt) {
    els.questionPrompt.textContent = q.prompt;
    els.questionPrompt.classList.remove("hidden");
  } else {
    els.questionPrompt.classList.add("hidden");
  }

  els.optionsList.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.dataset.index = idx;
    btn.className =
      "option-btn w-full min-h-[54px] text-left bg-white border border-zinc-200 border-b-2 border-b-zinc-300 hover:border-zinc-400 active:translate-y-[1px] active:border-b rounded-xl px-3.5 py-3 flex items-center gap-3 transition touch-manipulation cursor-pointer";
    btn.innerHTML = `
      <span class="option-key w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-700 font-bold text-xs flex items-center justify-center shrink-0">
        ${LETTERS[idx] || idx + 1}
      </span>
      <span class="flex-1 ${q.optionsArabic ? "arabic-text text-right text-2xl text-zinc-900" : "text-[14.5px] sm:text-[15px] text-zinc-800 leading-snug"}">
        ${opt}
      </span>
      <span class="option-mark shrink-0 hidden"></span>
    `;
    btn.addEventListener("click", () => handleOptionClick(idx, isComplex));
    els.optionsList.appendChild(btn);
  });

  els.feedbackBar.classList.add("hidden");
  els.complexDock.classList.toggle("hidden", !isComplex);
  els.btnCheck.disabled = true;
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
  const key = btn.querySelector(".option-key");
  const mark = btn.querySelector(".option-mark");

  if (state.selected.has(idx)) {
    state.selected.delete(idx);
    btn.classList.remove("bg-teal-50", "border-teal-700", "border-b-teal-800");
    btn.classList.add("bg-white", "border-zinc-200", "border-b-zinc-300");
    key.classList.remove("bg-teal-700", "text-white", "border-teal-700");
    key.classList.add("bg-zinc-100", "text-zinc-700", "border-zinc-200");
    mark.classList.add("hidden");
  } else {
    state.selected.add(idx);
    btn.classList.remove("bg-white", "border-zinc-200", "border-b-zinc-300");
    btn.classList.add("bg-teal-50", "border-teal-700", "border-b-teal-800");
    key.classList.remove("bg-zinc-100", "text-zinc-700", "border-zinc-200");
    key.classList.add("bg-teal-700", "text-white", "border-teal-700");
    mark.innerHTML = ICONS.check;
    mark.className = "option-mark text-teal-700 shrink-0";
  }

  els.btnCheck.disabled = state.selected.size === 0;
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
    const key = btn.querySelector(".option-key");
    const mark = btn.querySelector(".option-mark");

    btn.disabled = true;
    btn.classList.remove("cursor-pointer", "hover:border-zinc-400", "active:translate-y-[1px]");

    if (correctSet.has(idx)) {
      btn.className =
        "option-btn w-full min-h-[54px] text-left bg-emerald-50 border-2 border-emerald-600 rounded-xl px-3.5 py-3 flex items-center gap-3";
      key.className =
        "option-key w-8 h-8 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0";
      mark.innerHTML = ICONS.check;
      mark.className = "option-mark text-emerald-700 shrink-0";
    } else if (state.selected.has(idx)) {
      btn.className =
        "option-btn w-full min-h-[54px] text-left bg-red-50 border-2 border-red-600 rounded-xl px-3.5 py-3 flex items-center gap-3";
      key.className =
        "option-key w-8 h-8 rounded-lg bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0";
      mark.innerHTML = ICONS.x;
      mark.className = "option-mark text-red-600 shrink-0";
    } else {
      btn.classList.add("opacity-45");
    }
  });

  const correctLetters = q.answer.map((i) => LETTERS[i] || i + 1).join(", ");

  if (isCorrect) {
    state.score++;
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    els.scoreLive.textContent = `${state.score} benar`;

    els.feedbackBar.className =
      "fixed bottom-0 left-0 right-0 z-40 bg-emerald-50 border-t border-emerald-200";
    els.feedbackIcon.innerHTML = ICONS.checkCircle;
    els.feedbackTitle.className = "font-bold text-base leading-tight text-emerald-900";
    els.feedbackTitle.textContent = "Benar";
    els.feedbackSub.className = "text-xs sm:text-sm text-emerald-700 mt-0.5";
    els.feedbackSub.textContent =
      state.streak >= 3 ? `${state.streak} jawaban benar berturut-turut.` : "Jawaban kamu tepat.";
    els.btnNext.className =
      "w-full py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-emerald-700 hover:bg-emerald-800 text-white active:scale-[0.99] transition touch-manipulation cursor-pointer flex items-center justify-center gap-2";
  } else {
    state.streak = 0;
    state.wrongQuestions.push(q);

    els.feedbackBar.className =
      "fixed bottom-0 left-0 right-0 z-40 bg-red-50 border-t border-red-200";
    els.feedbackIcon.innerHTML = ICONS.xCircle;
    els.feedbackTitle.className = "font-bold text-base leading-tight text-red-900";
    els.feedbackTitle.textContent = "Kurang tepat";
    els.feedbackSub.className = "text-xs sm:text-sm text-red-700 mt-0.5";
    els.feedbackSub.textContent = `Kunci jawaban: ${correctLetters}`;
    els.btnNext.className =
      "w-full py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-red-700 hover:bg-red-800 text-white active:scale-[0.99] transition touch-manipulation cursor-pointer flex items-center justify-center gap-2";
  }

  els.complexDock.classList.add("hidden");
  els.btnNextLabel.textContent =
    state.currentIndex === state.questions.length - 1 ? "Lihat Hasil" : "Soal Berikutnya";
  els.feedbackBar.classList.remove("hidden");
}

function showResult() {
  const total = state.questions.length;
  const wrong = total - state.score;
  const percent = Math.round((state.score / total) * 100);

  els.progressFill.style.width = "100%";
  els.resultTitle.textContent = state.title;
  els.resultPercent.textContent = `${percent}%`;
  els.resultDetail.textContent = `${state.score} dari ${total} soal benar`;
  els.resultBar.style.width = `${percent}%`;
  els.statCorrect.textContent = state.score;
  els.statWrong.textContent = wrong;
  els.statStreak.textContent = state.maxStreak;

  if (state.wrongQuestions.length > 0) {
    els.btnRetryWrongLabel.textContent = `Ulangi Soal yang Salah (${state.wrongQuestions.length})`;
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
    window.scrollTo({ top: 0, behavior: "instant" });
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