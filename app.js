(function () {
  const data = window.AUTHORS_PURPOSE_DATA;
  const selectionsData = window.READING_SELECTIONS_DATA || { selections: [] };
  const stateKey = "passagePathPrototypeState";
  const legacyStateKey = "authorsPurposePrototypeState";
  const progressKey = "authorsPurposePrototypeProgress";
  const selectionProgressKey = "passagePathSelectionProgress";
  const unlockKey = "authorsPurposePrototypePremiumUnlocked";
  const submittedSelectionTestKey = "passagePathSubmittedSelectionTests";
  const liveGrades = [3, 4, 5];
  const defaultGrade = 4;

  const appRoot = document.getElementById("appRoot");
  const resetBtn = document.getElementById("resetBtn");
  const stopAudioBtn = document.getElementById("stopAudioBtn");

  if (!data || !Array.isArray(data.units)) {
    appRoot.innerHTML = '<div class="empty-state">Content could not be loaded.</div>';
    return;
  }

  const levels = data.units;
  const selections = selectionsData.selections || [];
  const defaultSelectionId = selections.find((selection) => selection.grade === defaultGrade)?.selection_id || selections[0]?.selection_id || "";
  const defaultState = {
    view: "dashboard",
    grade: defaultGrade,
    track: "selections",
    level: 1,
    passage: 0,
    skillQuestionIndex: 0,
    selectionId: defaultSelectionId,
    selectionMode: "level",
    selectionLevel: 1,
    selectionStage: "detail",
    selectionQuestionIndex: 0,
  };

  const restoredState = readJson(stateKey, readJson(legacyStateKey, defaultState));
  let state = normalizeState(restoredState);
  let progress = readJson(progressKey, {});
  let selectionProgress = readJson(selectionProgressKey, {});
  let premiumUnlocked = readJson(unlockKey, false);
  let submittedSelectionTests = readJson(submittedSelectionTestKey, {});
  let activeUtterance = null;
  let lastScreenName = "";
  let lastFocusedElement = null;
  let toastTimer = null;
  let swipeStart = null;

  const layers = ensureLayers();

  const skillCards = [
    {
      title: "Main Idea",
      code: "MI",
      tone: "blue",
      status: "Next",
      meta: "Details and central message",
    },
    {
      title: "Compare Texts",
      code: "CT",
      tone: "amber",
      status: "Next",
      meta: "Similarities and differences",
    },
    {
      title: "Text Features",
      code: "TF",
      tone: "rose",
      status: "Next",
      meta: "Headings, captions, diagrams",
    },
  ];

  function normalizeState(value) {
    const requestedGrade = Number(value?.grade) || defaultGrade;
    const grade = liveGrades.includes(requestedGrade) ? requestedGrade : defaultGrade;
    const gradeSelection = selections.find((selection) => selection.grade === grade)?.selection_id || defaultSelectionId;
    const requestedSelection = selections.find((selection) => selection.selection_id === value?.selectionId && selection.grade === grade);
    const requestedView = value?.view;
    return {
      ...defaultState,
      ...value,
      grade,
      track: value?.track === "skills" ? "skills" : "selections",
      view: requestedView === "practice" || requestedView === "selection" ? requestedView : "dashboard",
      level: Math.min(10, Math.max(1, Number(value?.level) || 1)),
      passage: Math.max(0, Number(value?.passage) || 0),
      skillQuestionIndex: Math.max(0, Number(value?.skillQuestionIndex) || 0),
      selectionId: requestedSelection?.selection_id || gradeSelection,
      selectionMode: value?.selectionMode === "standardized" ? "standardized" : "level",
      selectionLevel: Math.min(10, Math.max(1, Number(value?.selectionLevel) || 1)),
      selectionStage: value?.selectionStage === "assessment" ? "assessment" : "detail",
      selectionQuestionIndex: Math.max(0, Number(value?.selectionQuestionIndex) || 0),
    };
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function percent(answered, total) {
    return total ? Math.round((answered / total) * 100) : 0;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function currentUnit() {
    return levels.find((unit) => unit.level === state.level) || levels[0];
  }

  function itemProgress(itemId) {
    return progress[itemId] || null;
  }

  function selectionItemProgress(itemId) {
    return selectionProgress[itemId] || null;
  }

  function currentGradeSelections() {
    return selections.filter((selection) => selection.grade === state.grade);
  }

  function currentSelection() {
    const gradeSelections = currentGradeSelections();
    return gradeSelections.find((selection) => selection.selection_id === state.selectionId) || gradeSelections[0] || null;
  }

  function selectionAllQuestions(selection) {
    if (!selection) return [];
    const leveled = (selection.assessment_levels || []).flatMap((level) => level.questions || []);
    const standardized = selection.standardized_test?.questions || [];
    if (leveled.length || standardized.length) return [...leveled, ...standardized];
    return selection.questions || [];
  }

  function currentSelectionLevel(selection) {
    return (selection?.assessment_levels || []).find((entry) => entry.level === state.selectionLevel) || selection?.assessment_levels?.[0] || null;
  }

  function currentSelectionQuestions(selection) {
    if (!selection) return [];
    if (state.selectionMode === "standardized") {
      return selection.standardized_test?.questions || selection.questions || [];
    }
    return currentSelectionLevel(selection)?.questions || selection.questions || [];
  }

  function flatSkillItems(unit) {
    return (unit?.passages || []).flatMap((passage, passageIndex) =>
      (passage.questions || []).map((question, questionIndex) => ({
        passage,
        passageIndex,
        question,
        questionIndex,
      }))
    );
  }

  function currentSkillItem() {
    const unit = currentUnit();
    const items = flatSkillItems(unit);
    const index = clamp(state.skillQuestionIndex, 0, Math.max(0, items.length - 1));
    state.skillQuestionIndex = index;
    state.passage = items[index]?.passageIndex || 0;
    return { unit, items, index, item: items[index] || null };
  }

  function firstQuestionIndexForPassage(unit, passageIndex) {
    const items = flatSkillItems(unit);
    const index = items.findIndex((entry) => entry.passageIndex === passageIndex);
    return index >= 0 ? index : 0;
  }

  function levelStats(level) {
    const unit = levels.find((entry) => entry.level === level) || levels[0];
    const questions = flatSkillItems(unit).map((entry) => entry.question);
    const answered = questions.filter((question) => itemProgress(question.item_id));
    const correct = answered.filter((question) => itemProgress(question.item_id).correct).length;
    return { total: questions.length, answered: answered.length, correct };
  }

  function overallStats() {
    const questions = levels.flatMap((unit) => flatSkillItems(unit).map((entry) => entry.question));
    const answered = questions.filter((question) => itemProgress(question.item_id)).length;
    const correct = questions.filter((question) => itemProgress(question.item_id)?.correct).length;
    return { total: questions.length, answered, correct };
  }

  function selectionStats(selection) {
    const questions = selectionAllQuestions(selection);
    const answered = questions.filter((question) => selectionItemProgress(question.item_id));
    const correct = answered.filter((question) => selectionItemProgress(question.item_id).correct).length;
    return { total: questions.length, answered: answered.length, correct };
  }

  function selectionLevelStats(selection, levelNumber) {
    const level = (selection?.assessment_levels || []).find((entry) => entry.level === levelNumber);
    const questions = level?.questions || [];
    const answered = questions.filter((question) => selectionItemProgress(question.item_id));
    const correct = answered.filter((question) => selectionItemProgress(question.item_id).correct).length;
    return { total: questions.length, answered: answered.length, correct };
  }

  function gradeSelectionStats(grade) {
    const gradeSelections = selections.filter((selection) => selection.grade === grade);
    const questions = gradeSelections.flatMap((selection) => selectionAllQuestions(selection));
    const answered = questions.filter((question) => selectionItemProgress(question.item_id));
    const correct = answered.filter((question) => selectionItemProgress(question.item_id)?.correct).length;
    return { total: questions.length, answered: answered.length, correct, selectionCount: gradeSelections.length };
  }

  function isLevelUnlocked(level) {
    return level <= 3 || premiumUnlocked;
  }

  function saveState() {
    writeJson(stateKey, state);
    writeJson(progressKey, progress);
    writeJson(selectionProgressKey, selectionProgress);
    writeJson(unlockKey, premiumUnlocked);
    writeJson(submittedSelectionTestKey, submittedSelectionTests);
  }

  function completionPercent() {
    const stats = overallStats();
    return percent(stats.answered, stats.total);
  }

  function selectionCompletionPercent(grade) {
    const stats = gradeSelectionStats(grade);
    return percent(stats.answered, stats.total);
  }

  function ensureLayers() {
    const existing = document.getElementById("appLayers");
    if (existing) {
      return {
        root: existing,
        sheet: existing.querySelector("[data-layer='sheet']"),
        modal: existing.querySelector("[data-layer='modal']"),
        toast: existing.querySelector("[data-layer='toast']"),
      };
    }

    const root = document.createElement("div");
    root.id = "appLayers";
    root.className = "app-layers";
    root.innerHTML = `
      <div class="sheet-layer" data-layer="sheet" aria-live="polite"></div>
      <div class="modal-layer" data-layer="modal" aria-live="polite"></div>
      <div class="toast-layer" data-layer="toast" aria-live="polite"></div>
    `;
    document.body.appendChild(root);
    return {
      root,
      sheet: root.querySelector("[data-layer='sheet']"),
      modal: root.querySelector("[data-layer='modal']"),
      toast: root.querySelector("[data-layer='toast']"),
    };
  }

  function updateTopControls() {
    if (resetBtn) {
      resetBtn.textContent = "More";
      resetBtn.setAttribute("aria-label", "Open settings");
      resetBtn.title = "Open settings";
      resetBtn.classList.add("settings-button");
    }
    if (stopAudioBtn) {
      stopAudioBtn.hidden = !activeUtterance;
      stopAudioBtn.setAttribute("aria-hidden", activeUtterance ? "false" : "true");
    }
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Read-aloud is not available in this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    utterance.onend = () => setAudioActive(false);
    utterance.onerror = () => setAudioActive(false);
    activeUtterance = utterance;
    setAudioActive(true);
    showToast("Reading aloud");
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech(announce = false) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setAudioActive(false);
    if (announce) showToast("Audio stopped");
  }

  function setAudioActive(active) {
    activeUtterance = active ? activeUtterance || {} : null;
    document.body.classList.toggle("audio-active", Boolean(active));
    updateTopControls();
  }

  function render(options = {}) {
    const screenName = state.view === "practice" ? "practice" : state.view === "selection" ? "selection" : "home";
    const direction = options.direction || (lastScreenName && lastScreenName !== screenName ? "push" : "fade");
    const screenHtml = screenName === "practice"
      ? renderPracticeShell()
      : screenName === "selection"
        ? renderSelectionShell()
        : renderDashboard();

    appRoot.innerHTML = `
      <div class="screen-container" data-screen-container>
        <section class="app-screen screen-${direction}" data-screen="${screenName}">
          ${screenHtml}
        </section>
      </div>
    `;
    lastScreenName = screenName;
    updateTopControls();
  }

  function commit(options = {}) {
    state = normalizeState(state);
    saveState();
    if (options.render !== false) render(options);
  }

  function renderDashboard() {
    const skillStats = overallStats();
    const selectionGradeStatsValue = gradeSelectionStats(state.grade);
    const usingSkills = state.track === "skills" && state.grade === 3;
    const stats = usingSkills ? skillStats : selectionGradeStatsValue;
    const currentPercent = usingSkills ? completionPercent() : selectionCompletionPercent(state.grade);
    const unitLabel = usingSkills ? "levels" : "selections";
    return `
      <section class="dashboard-shell app-home">
        <section class="hero-band app-home-summary">
          <div class="hero-copy">
            <span class="kicker">Grade ${state.grade} Reading Studio</span>
            <h2>PassagePath</h2>
            <p>Reading Skills and Selection Assessments</p>
          </div>
          <div class="hero-meter" aria-label="${currentPercent}% complete">
            <div class="meter-ring" style="--value: ${currentPercent}">
              <strong>${currentPercent}%</strong>
              <span>Complete</span>
            </div>
            <div class="hero-stats">
              <span><strong>${usingSkills ? levels.length : selectionGradeStatsValue.selectionCount}</strong> ${unitLabel}</span>
              <span><strong>${stats.answered}</strong> answered</span>
              <span><strong>${stats.total}</strong> questions</span>
            </div>
          </div>
        </section>

        <section class="grade-band app-picker-band" aria-label="Grade">
          <div>
            <div class="section-label">Current Grade</div>
            <button class="grade-chip" type="button" data-action="grade-sheet">Grade ${state.grade}<span aria-hidden="true"></span></button>
          </div>
          <div class="grade-list" role="group" aria-label="Choose grade">
            ${[1, 2, 3, 4, 5].map((grade) => renderGradeButton(grade)).join("")}
          </div>
        </section>

        <nav class="track-tabs app-segmented" aria-label="Reading assessment tracks">
          <button class="track-tab ${state.track === "skills" ? "active" : ""}" type="button" data-action="track" data-track="skills">
            <span class="tab-mark skills-mark" aria-hidden="true">RS</span>
            <span>Reading Skills</span>
          </button>
          <button class="track-tab ${state.track === "selections" ? "active" : ""}" type="button" data-action="track" data-track="selections">
            <span class="tab-mark selections-mark" aria-hidden="true">SL</span>
            <span>Reading Selections</span>
          </button>
        </nav>

        <section class="dashboard-grid app-tab-panel">
          ${state.track === "skills" ? renderSkillsDashboard(skillStats, completionPercent()) : renderSelectionsDashboard()}
        </section>
      </section>
    `;
  }

  function renderGradeButton(grade) {
    const active = grade === state.grade ? " active" : "";
    const disabled = liveGrades.includes(grade) ? "" : " disabled";
    const label = grade === 3 ? "Skills" : liveGrades.includes(grade) ? "Live" : "Soon";
    return `
      <button class="grade-button${active}" type="button" data-action="grade" data-grade="${grade}"${disabled}>
        <strong>G${grade}</strong>
        <span>${label}</span>
      </button>
    `;
  }

  function renderSkillsDashboard(stats, currentPercent) {
    if (state.grade !== 3) {
      return `
        <article class="selection-hero app-feature-card">
          <div class="module-topline">
            <span class="module-code blue">RS</span>
            <span class="status-pill soft">Planned</span>
          </div>
          <h3>Grade ${state.grade} Reading Skills</h3>
          <p>Skill-by-skill practice for this grade will be added after the selection bank grows.</p>
          <button class="module-action primary" type="button" data-action="track" data-track="selections">Open Reading Selections</button>
        </article>
        <div class="selection-grid">
          ${skillCards.map((card) => renderComingCard({ ...card, status: "Planned" })).join("")}
        </div>
      `;
    }

    return `
      <article class="module-card live-module app-feature-card">
        <div class="module-topline">
          <span class="module-code teal">AP</span>
          <span class="status-pill ready">Ready</span>
        </div>
        <h3>Author's Purpose</h3>
        <p>Inform, persuade, entertain, explain, and prove answers with text evidence.</p>
        <div class="module-metrics">
          <span>${levels.length} levels</span>
          <span>${stats.total / 2} passages</span>
          <span>${stats.total} questions</span>
        </div>
        <div class="progress-track" aria-label="${currentPercent}% complete">
          <span style="width: ${currentPercent}%"></span>
        </div>
        <button class="module-action primary" type="button" data-action="open-module">Start Practice</button>
      </article>

      <div class="module-stack">
        ${skillCards.map((card) => renderComingCard(card)).join("")}
      </div>

      <aside class="map-panel app-feature-card">
        <div class="map-title">
          <span class="module-code green">G3</span>
          <div>
            <h3>Reading Skills Map</h3>
            <p>${stats.answered}/${stats.total} questions answered</p>
          </div>
        </div>
        <div class="level-ribbon">
          ${levels.map((unit) => renderRibbonLevel(unit.level)).join("")}
        </div>
      </aside>
    `;
  }

  function renderSelectionsDashboard() {
    const gradeSelections = currentGradeSelections();
    const selection = currentSelection();
    const stats = gradeSelectionStats(state.grade);
    return `
      <article class="selection-hero app-feature-card">
        <div class="module-topline">
          <span class="module-code rose">MV</span>
          <span class="status-pill ready">${selection ? "Ready" : "Planned"}</span>
        </div>
        <h3>Grade ${state.grade} Selection Assessments</h3>
        <p>${selection ? `${escapeHtml(selection.curriculum)} selections by unit and week, with leveled practice and standardized tests.` : "Publisher stories, paired passages, vocabulary, and spelling-linked reading checks."}</p>
        ${selection ? `
          <div class="module-metrics">
            <span>${gradeSelections.length} selections</span>
            <span>${stats.total} questions</span>
            <span>${stats.answered}/${stats.total} answered</span>
          </div>
          <button class="module-action primary" type="button" data-action="open-selection" data-selection="${escapeHtml(selection.selection_id)}">Continue Current Selection</button>
        ` : ""}
      </article>

      <div class="selection-grid native-selection-grid">
        ${gradeSelections.length
          ? gradeSelections.map((entry, index) => renderSelectionCard(entry, index)).join("")
          : renderComingCard({
              title: "Publisher Selections",
              code: "SL",
              tone: "teal",
              status: "Planned",
              meta: "Stories, paired texts, and unit selections",
            })}
      </div>
    `;
  }

  function renderSelectionCard(selection, index) {
    const stats = selectionStats(selection);
    const currentPercent = percent(stats.answered, stats.total);
    const perLevel = selection.assessment_levels?.[0]?.item_count || 0;
    const tone = index % 3 === 0 ? "teal" : index % 3 === 1 ? "blue" : "amber";
    const status = stats.answered ? "Continue" : "Ready";
    return `
      <article class="mini-card clickable selection-app-card" role="button" tabindex="0" data-action="open-selection" data-selection="${escapeHtml(selection.selection_id)}">
        <span class="module-code ${tone}">W${selection.week}</span>
        <div class="selection-card-copy">
          <p class="unit-week">Unit ${selection.unit} - Week ${selection.week}</p>
          <h3>${escapeHtml(selection.title)}</h3>
          <p>${escapeHtml(selection.genre)} - ${perLevel} questions per level</p>
          <div class="selection-progress-row">
            <div class="card-progress" aria-label="${currentPercent}% complete"><span style="width: ${currentPercent}%"></span></div>
            <span>${stats.answered}/${stats.total}</span>
          </div>
        </div>
        <span class="status-pill soft">${status}</span>
      </article>
    `;
  }

  function renderComingCard(card) {
    const actionAttrs = card.action ? ` role="button" tabindex="0" data-action="${card.action}" data-selection="${escapeHtml(card.selectionId)}"` : "";
    return `
      <article class="mini-card${card.action ? " clickable" : ""}"${actionAttrs}>
        <span class="module-code ${card.tone}">${escapeHtml(card.code)}</span>
        <div>
          <h3>${escapeHtml(card.title)}</h3>
          <p>${escapeHtml(card.meta)}</p>
        </div>
        <span class="status-pill soft">${escapeHtml(card.status)}</span>
      </article>
    `;
  }

  function renderRibbonLevel(level) {
    const stats = levelStats(level);
    const complete = stats.total && stats.answered === stats.total ? " complete" : "";
    const locked = isLevelUnlocked(level) ? "" : " locked";
    return `<span class="ribbon-node${complete}${locked}">${level}</span>`;
  }

  function renderSelectionShell() {
    const selection = currentSelection();
    if (!selection) return '<div class="empty-state">No reading selection has been loaded yet.</div>';
    return state.selectionStage === "assessment"
      ? renderSelectionAssessmentPlayer(selection)
      : renderSelectionDetailScreen(selection);
  }

  function renderSelectionDetailScreen(selection) {
    const stats = selectionStats(selection);
    const currentPercent = percent(stats.answered, stats.total);
    const standardized = selection.standardized_test?.questions || [];
    return `
      <div class="selection-shell app-detail-screen">
        <section class="selection-header detail-header">
          <button class="back-button" type="button" data-action="dashboard">Back</button>
          <div>
            <p class="practice-kicker">${escapeHtml(selection.curriculum)} - Grade ${selection.grade}</p>
            <h2>${escapeHtml(selection.title)}</h2>
            <div class="practice-meta">Unit ${selection.unit}, Week ${selection.week} - ${escapeHtml(selection.genre)}</div>
          </div>
          <div class="score-box">
            <strong>${stats.correct}/${stats.total}</strong>
            <span>${stats.answered} answered</span>
          </div>
        </section>

        <section class="detail-progress-panel">
          <div>
            <span class="section-label">Selection Progress</span>
            <strong>${currentPercent}% complete</strong>
          </div>
          <div class="progress-track" aria-label="${currentPercent}% complete"><span style="width: ${currentPercent}%"></span></div>
        </section>

        <section class="selection-overview native-detail-grid">
          <article class="selection-text-card app-reader-card">
            <div class="block-head">
              <h3>Reading Source</h3>
              <button class="listen-button" type="button" data-speak="${escapeHtml(selection.read_aloud)}">Listen</button>
            </div>
            <div class="publisher-note">
              <strong>Publisher text not included.</strong>
              <p>${escapeHtml(selection.text_policy)}</p>
            </div>
            <dl class="selection-facts">
              <div><dt>Essential Question</dt><dd>${escapeHtml(selection.essential_question)}</dd></div>
              <div><dt>Weekly Question</dt><dd>${escapeHtml(selection.weekly_question)}</dd></div>
              <div><dt>Reading Skill</dt><dd>${escapeHtml(selection.reading_skill)}</dd></div>
              <div><dt>Strategy</dt><dd>${escapeHtml(selection.reading_strategy)}</dd></div>
            </dl>
            <div class="vocab-strip">
              ${(selection.vocabulary || []).map((word) => `<span>${escapeHtml(word)}</span>`).join("")}
            </div>
          </article>

          <div class="selection-question-list app-detail-actions">
            <div class="selection-mode-tabs app-segmented compact" aria-label="Assessment mode">
              <button class="${state.selectionMode === "level" ? "active" : ""}" type="button" data-action="selection-mode" data-mode="level">Practice Levels</button>
              <button class="${state.selectionMode === "standardized" ? "active" : ""}" type="button" data-action="selection-mode" data-mode="standardized">Standardized Test</button>
            </div>
            ${state.selectionMode === "level" ? renderSelectionLevelPath(selection) : renderStandardizedStartCard(selection, standardized)}
          </div>
        </section>
      </div>
    `;
  }

  function renderSelectionLevelPath(selection) {
    return `
      <div class="question-set-heading">
        <strong>Choose a Practice Level</strong>
        <span>25 questions each</span>
      </div>
      <div class="level-path">
        ${(selection.assessment_levels || []).map((level) => renderSelectionLevelCard(selection, level)).join("")}
      </div>
    `;
  }

  function renderSelectionLevelCard(selection, level) {
    const stats = selectionLevelStats(selection, level.level);
    const complete = stats.total && stats.answered === stats.total;
    const current = stats.answered > 0 && !complete;
    const className = complete ? "complete" : current ? "current" : "available";
    const score = stats.answered ? `${stats.correct}/${stats.answered} correct` : "Not started";
    return `
      <button class="level-path-card ${className}" type="button" data-action="start-selection-level" data-level="${level.level}">
        <span class="level-number">${level.level}</span>
        <span>
          <strong>${escapeHtml(level.level_name || `Level ${level.level}`)}</strong>
          <small>${escapeHtml(level.difficulty_band || "Practice")} - ${stats.answered}/${stats.total} answered</small>
        </span>
        <em>${score}</em>
      </button>
    `;
  }

  function renderStandardizedStartCard(selection, questions) {
    const stats = {
      total: questions.length,
      answered: questions.filter((question) => selectionItemProgress(question.item_id)).length,
      correct: questions.filter((question) => selectionItemProgress(question.item_id)?.correct).length,
    };
    const submitted = submittedSelectionTests[selection.selection_id];
    return `
      <article class="standardized-card">
        <div>
          <span class="section-label">Standardized Mode</span>
          <h3>${escapeHtml(selection.standardized_test?.title || "Selection Standardized Test")}</h3>
          <p>No correctness feedback appears until the assessment is submitted.</p>
        </div>
        <div class="module-metrics">
          <span>${stats.total} questions</span>
          <span>${stats.answered}/${stats.total} answered</span>
          <span>${submitted ? `${stats.correct}/${stats.total} score` : "Results hidden"}</span>
        </div>
        <button class="module-action primary" type="button" data-action="start-selection-standardized">
          ${stats.answered ? "Continue Test" : "Start Test"}
        </button>
      </article>
    `;
  }

  function renderSelectionAssessmentPlayer(selection) {
    const questions = currentSelectionQuestions(selection);
    if (!questions.length) return '<div class="empty-state">No questions are available for this assessment.</div>';
    state.selectionQuestionIndex = clamp(state.selectionQuestionIndex, 0, questions.length - 1);
    const answered = questions.filter((question) => selectionItemProgress(question.item_id)).length;
    const currentPercent = percent(answered, questions.length);
    const label = state.selectionMode === "standardized"
      ? "Standardized Test"
      : `${currentSelectionLevel(selection)?.level_name || `Level ${state.selectionLevel}`}`;

    return `
      <div class="assessment-player selection-player" data-player="selection">
        <section class="assessment-header">
          <button class="back-button" type="button" data-action="back-selection-detail">Back</button>
          <div>
            <p class="practice-kicker">Unit ${selection.unit} - Week ${selection.week}</p>
            <h2>${escapeHtml(selection.title)}</h2>
            <div class="practice-meta">${escapeHtml(label)} - Question ${state.selectionQuestionIndex + 1} of ${questions.length}</div>
          </div>
          <button class="listen-button" type="button" data-action="open-reader">Open Passage</button>
        </section>

        <div class="question-progress" aria-label="${currentPercent}% answered">
          <span style="width: ${currentPercent}%"></span>
        </div>

        <section class="assessment-grid">
          <article class="reader-panel">
            <div class="block-head">
              <h3>Reading Context</h3>
              <button class="listen-button" type="button" data-speak="${escapeHtml(selection.read_aloud)}">Listen</button>
            </div>
            <p class="question-excerpt">${escapeHtml(selection.essential_question || selection.weekly_question || selection.text_policy)}</p>
            <div class="publisher-note">
              <strong>Publisher text not included.</strong>
              <p>${escapeHtml(selection.text_policy)}</p>
            </div>
          </article>
          <div class="question-panel">
            <div data-selection-question-slot>
              ${renderSelectionPlayerQuestion(selection, questions[state.selectionQuestionIndex], state.selectionQuestionIndex, questions.length)}
            </div>
          </div>
        </section>

        <div data-selection-action-slot>
          ${renderSelectionActionBar(questions)}
        </div>
      </div>
    `;
  }

  function renderSelectionPlayerQuestion(selection, question, index, total) {
    const saved = selectionItemProgress(question.item_id);
    const submitted = submittedSelectionTests[selection.selection_id];
    const reveal = state.selectionMode !== "standardized" || submitted;
    return `
      <section class="question-block assessment-question-card" data-question-id="${escapeHtml(question.item_id)}">
        <div class="question-title">
          <button class="listen-button" type="button" data-speak="${escapeHtml(question.read_aloud)}">Listen</button>
          <div>
            <span class="question-count">Question ${index + 1} of ${total}</span>
            ${question.excerpt ? `<p class="question-excerpt">${escapeHtml(question.excerpt)}</p>` : ""}
            <p>${escapeHtml(question.stem)}</p>
          </div>
        </div>
        <div class="choice-list">${renderChoiceButtons(question, saved, "selection-answer", reveal)}</div>
        ${saved && reveal ? renderFeedbackPanel(question, saved, "Evidence habit") : ""}
        ${saved && !reveal ? `<div class="feedback neutral"><strong>Answer saved.</strong><br>Feedback will appear after you submit the assessment.</div>` : ""}
      </section>
    `;
  }

  function renderSelectionActionBar(questions) {
    const question = questions[state.selectionQuestionIndex];
    const saved = question ? selectionItemProgress(question.item_id) : null;
    const isLast = state.selectionQuestionIndex >= questions.length - 1;
    return `
      <div class="sticky-action-bar">
        <button class="nav-button" type="button" data-action="selection-prev-question" ${state.selectionQuestionIndex === 0 ? "disabled" : ""}>Previous</button>
        <span>${questions.filter((entry) => selectionItemProgress(entry.item_id)).length}/${questions.length} answered</span>
        <button class="nav-button primary" type="button" data-action="${isLast ? "finish-selection-assessment" : "selection-next-question"}" ${saved ? "" : "disabled"}>
          ${isLast ? (state.selectionMode === "standardized" ? "Submit Test" : "Finish Level") : "Next Question"}
        </button>
      </div>
    `;
  }

  function renderPracticeShell() {
    const stats = overallStats();
    return `
      <div class="practice-layout app-practice-shell">
        <aside class="level-panel native-level-rail" aria-label="Levels">
          <div class="panel-heading">
            <button class="back-button" type="button" data-action="dashboard">Home</button>
            <strong>${stats.correct}/${stats.total}</strong>
          </div>
          <div class="level-list">${renderLevels()}</div>
        </aside>
        <section class="practice-panel native-practice-panel" aria-live="polite">${renderPracticePanel()}</section>
      </div>
    `;
  }

  function renderLevels() {
    return levels
      .map((unit) => {
        const stats = levelStats(unit.level);
        const active = unit.level === state.level ? " active" : "";
        const unlocked = isLevelUnlocked(unit.level);
        const locked = unlocked ? "" : " locked";
        const complete = stats.total && stats.answered === stats.total ? " complete" : "";
        const badgeClass = unit.level <= 3 || unlocked ? "free" : "locked";
        const badgeText = unit.level <= 3 ? "Free" : unlocked ? "Open" : "Locked";
        return `
          <button class="level-card${active}${locked}${complete}" type="button" data-action="level" data-level="${unit.level}">
            <span class="level-number">${unit.level}</span>
            <span>
              <span class="level-title">Level ${unit.level}</span>
              <span class="level-meta">${stats.answered}/${stats.total} answered - ${stats.correct} correct</span>
            </span>
            <span class="badge ${badgeClass}">${badgeText}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderPracticePanel() {
    const { unit, items, index, item } = currentSkillItem();
    const stats = levelStats(unit.level);
    if (!isLevelUnlocked(unit.level)) return renderLockedLevel(unit, stats);
    if (!item) return '<div class="empty-state">No questions are available for this level.</div>';

    const currentPercent = percent(stats.answered, stats.total);
    const saved = itemProgress(item.question.item_id);
    const isLast = index >= items.length - 1;

    return `
      <div class="assessment-player skill-player" data-player="skill">
        <section class="assessment-header">
          <button class="back-button" type="button" data-action="dashboard">Home</button>
          <div>
            <p class="practice-kicker">Author's Purpose</p>
            <h2>Level ${unit.level}</h2>
            <div class="practice-meta">${unit.level_name || "Author's Purpose Practice"} - Question ${index + 1} of ${items.length}</div>
          </div>
          <button class="listen-button mobile-level-button" type="button" data-action="skill-level-sheet">Levels</button>
        </section>

        <div class="question-progress" aria-label="${currentPercent}% answered">
          <span style="width: ${currentPercent}%"></span>
        </div>

        <div class="passage-nav compact-passage-nav">
          <button class="nav-button" type="button" data-action="prev-passage" ${item.passageIndex === 0 ? "disabled" : ""}>Previous Passage</button>
          <div class="passage-dots" aria-label="Passages">${renderPassageDots(unit)}</div>
          <button class="nav-button" type="button" data-action="next-passage" ${item.passageIndex === unit.passages.length - 1 ? "disabled" : ""}>Next Passage</button>
        </div>

        <section class="assessment-grid">
          <article class="reader-panel">
            <div class="block-head">
              <h3>${escapeHtml(item.passage.title)}</h3>
              <button class="listen-button" type="button" data-speak="${escapeHtml(item.passage.passage_read_aloud)}">Listen</button>
            </div>
            <div class="passage-text">${escapeHtml(item.passage.passage_text)}</div>
          </article>

          <div class="question-panel">
            <div data-skill-question-slot>
              ${renderSkillPlayerQuestion(item.question, index, items.length)}
            </div>
          </div>
        </section>

        <div data-skill-action-slot>
          <div class="sticky-action-bar">
            <button class="nav-button" type="button" data-action="practice-prev-question" ${index === 0 ? "disabled" : ""}>Previous</button>
            <span>${stats.answered}/${stats.total} answered</span>
            <button class="nav-button primary" type="button" data-action="${isLast ? "finish-skill-level" : "practice-next-question"}" ${saved ? "" : "disabled"}>
              ${isLast ? "Finish Level" : "Next Question"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderLockedLevel(unit, stats) {
    return `
      <div class="practice-header">
        <div>
          <p class="practice-kicker">Author's Purpose</p>
          <h2>Level ${unit.level}</h2>
          <div class="practice-meta">${unit.level_name || "Author's Purpose Practice"} - Premium level</div>
        </div>
        <button class="listen-button mobile-level-button" type="button" data-action="skill-level-sheet">Levels</button>
      </div>

      <div class="locked-panel">
        <div class="lock-mark" aria-hidden="true">L${unit.level}</div>
        <h3>Level ${unit.level} is locked</h3>
        <p>Unlock Levels 4-10 for this topic with a small topic pass, by watching short ads, or through teacher preview access.</p>
        <div class="unlock-actions">
          <button class="nav-button primary" type="button" data-action="preview-unlock">$2 Topic Pass</button>
          <button class="nav-button" type="button" data-action="preview-unlock">Watch 2 Ads</button>
          <button class="nav-button" type="button" data-action="preview-unlock">Teacher Preview</button>
        </div>
      </div>
    `;
  }

  function renderPassageDots(unit) {
    return unit.passages
      .map((passage, index) => {
        const passageQuestions = passage.questions || [];
        const done = passageQuestions.length && passageQuestions.every((question) => itemProgress(question.item_id)) ? " done" : "";
        const current = index === state.passage ? " current" : "";
        return `<button class="dot-button${current}${done}" type="button" data-action="jump" data-passage="${index}" aria-label="Passage ${index + 1}">${index + 1}</button>`;
      })
      .join("");
  }

  function renderSkillPlayerQuestion(question, index, total) {
    const saved = itemProgress(question.item_id);
    return `
      <section class="question-block assessment-question-card" data-question-id="${escapeHtml(question.item_id)}">
        <div class="question-title">
          <button class="listen-button" type="button" data-speak="${escapeHtml(question.read_aloud)}">Listen</button>
          <div>
            <span class="question-count">Question ${index + 1} of ${total}</span>
            <p>${escapeHtml(question.stem)}</p>
          </div>
        </div>
        <div class="choice-list">${renderChoiceButtons(question, saved, "answer", true)}</div>
        ${saved ? renderFeedbackPanel(question, saved, "Evidence") : ""}
      </section>
    `;
  }

  function renderChoiceButtons(question, saved, action, reveal) {
    return Object.entries(question.choices || {})
      .map(([letter, text]) => {
        const selected = saved?.selected === letter;
        const correct = question.correct_choice === letter;
        let className = "choice-button";
        if (saved && reveal && selected && correct) className += " correct";
        else if (saved && reveal && selected && !correct) className += " incorrect";
        else if (saved && reveal && correct) className += " correct";
        else if (selected) className += " selected";
        return `
          <button class="${className}" type="button" data-action="${action}" data-item="${escapeHtml(question.item_id)}" data-choice="${letter}" aria-pressed="${selected ? "true" : "false"}">
            <span class="choice-letter">${letter}</span>
            <span>${escapeHtml(text)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderFeedbackPanel(question, saved, evidenceLabel) {
    const isCorrect = saved.correct;
    const label = isCorrect ? "Correct" : "Not quite";
    const className = isCorrect ? "correct" : "incorrect";
    const correctText = question.choices?.[question.correct_choice] || "";
    return `
      <div class="feedback ${className}">
        <strong>${label}.</strong>
        ${isCorrect ? "Nice work. Your answer is saved." : `Correct answer: ${escapeHtml(question.correct_choice)}. ${escapeHtml(correctText)}`}
        <details class="feedback-details">
          <summary>See Explanation</summary>
          <p>${escapeHtml(question.rationale)}</p>
          <p><strong>${escapeHtml(evidenceLabel)}:</strong> ${escapeHtml(question.text_evidence)}</p>
        </details>
      </div>
    `;
  }

  function chooseAnswer(itemId, choice) {
    const question = levels
      .flatMap((unit) => flatSkillItems(unit).map((entry) => entry.question))
      .find((entry) => entry.item_id === itemId);
    if (!question) return;

    progress[itemId] = {
      selected: choice,
      correct: choice === question.correct_choice,
      answered_at: new Date().toISOString(),
    };
    saveState();
    refreshSkillQuestion();
  }

  function chooseSelectionAnswer(itemId, choice) {
    const question = selections
      .flatMap((selection) => selectionAllQuestions(selection))
      .find((entry) => entry.item_id === itemId);
    if (!question) return;

    selectionProgress[itemId] = {
      selected: choice,
      correct: choice === question.correct_choice,
      answered_at: new Date().toISOString(),
    };
    saveState();
    refreshSelectionQuestion();
  }

  function refreshSkillQuestion() {
    const { items, index, item } = currentSkillItem();
    const slot = document.querySelector("[data-skill-question-slot]");
    const actionSlot = document.querySelector("[data-skill-action-slot]");
    if (!slot || !actionSlot || !item) {
      render({ direction: "fade" });
      return;
    }
    slot.innerHTML = renderSkillPlayerQuestion(item.question, index, items.length);
    const stats = levelStats(state.level);
    const isLast = index >= items.length - 1;
    const saved = itemProgress(item.question.item_id);
    actionSlot.innerHTML = `
      <div class="sticky-action-bar">
        <button class="nav-button" type="button" data-action="practice-prev-question" ${index === 0 ? "disabled" : ""}>Previous</button>
        <span>${stats.answered}/${stats.total} answered</span>
        <button class="nav-button primary" type="button" data-action="${isLast ? "finish-skill-level" : "practice-next-question"}" ${saved ? "" : "disabled"}>
          ${isLast ? "Finish Level" : "Next Question"}
        </button>
      </div>
    `;
  }

  function refreshSelectionQuestion() {
    const selection = currentSelection();
    const questions = currentSelectionQuestions(selection);
    const question = questions[state.selectionQuestionIndex];
    const slot = document.querySelector("[data-selection-question-slot]");
    const actionSlot = document.querySelector("[data-selection-action-slot]");
    if (!selection || !question || !slot || !actionSlot) {
      render({ direction: "fade" });
      return;
    }
    slot.innerHTML = renderSelectionPlayerQuestion(selection, question, state.selectionQuestionIndex, questions.length);
    actionSlot.innerHTML = renderSelectionActionBar(questions);
  }

  function resetAllProgress() {
    progress = {};
    selectionProgress = {};
    submittedSelectionTests = {};
    premiumUnlocked = false;
    state = { ...defaultState };
    saveState();
    stopSpeech(false);
    closeModal();
    showToast("Progress reset");
    render({ direction: "pop" });
  }

  function showGradeSheet() {
    showBottomSheet({
      title: "Choose Grade",
      body: `
        <div class="sheet-option-list">
          ${[1, 2, 3, 4, 5].map((grade) => {
            const available = liveGrades.includes(grade);
            const status = available ? (grade === 3 ? "Reading Skills available" : "Reading Selections available") : "Coming soon";
            return `
              <button class="sheet-option ${grade === state.grade ? "active" : ""}" type="button" data-action="grade" data-grade="${grade}" ${available ? "" : "disabled"}>
                <span>Grade ${grade}</span>
                <small>${status}</small>
              </button>
            `;
          }).join("")}
        </div>
      `,
    });
  }

  function showSettingsSheet() {
    const stats = state.track === "skills" ? overallStats() : gradeSelectionStats(state.grade);
    showBottomSheet({
      title: "Settings",
      body: `
        <div class="settings-list">
          <div class="settings-row">
            <span>Current grade</span>
            <strong>Grade ${state.grade}</strong>
          </div>
          <div class="settings-row">
            <span>Saved progress</span>
            <strong>${stats.answered} answered</strong>
          </div>
          <button class="sheet-option" type="button" data-action="grade-sheet">
            <span>Change Grade</span>
            <small>Open the grade picker</small>
          </button>
          <button class="sheet-option destructive" type="button" data-action="reset-progress">
            <span>Reset Progress</span>
            <small>Clear saved progress on this device</small>
          </button>
        </div>
      `,
    });
  }

  function showSkillLevelSheet() {
    showBottomSheet({
      title: "Choose Level",
      body: `<div class="sheet-level-list">${renderLevels()}</div>`,
    });
  }

  function showLockedLevelSheet(level) {
    showBottomSheet({
      title: `Level ${level.level} Locked`,
      body: `
        <p class="sheet-copy">Levels 4-10 are protected in this prototype. Use preview access to open the full Author's Purpose path.</p>
        <div class="unlock-actions">
          <button class="nav-button primary" type="button" data-action="preview-unlock">Teacher Preview</button>
          <button class="nav-button" type="button" data-layer-close="sheet">Not Now</button>
        </div>
      `,
    });
  }

  function showReaderSheet() {
    if (state.view === "selection") {
      const selection = currentSelection();
      showBottomSheet({
        title: selection?.title || "Reading Passage",
        wide: true,
        body: `
          <div class="reader-mode">
            <p>${escapeHtml(selection?.text_policy || "")}</p>
            <dl class="selection-facts">
              <div><dt>Essential Question</dt><dd>${escapeHtml(selection?.essential_question || "")}</dd></div>
              <div><dt>Weekly Question</dt><dd>${escapeHtml(selection?.weekly_question || "")}</dd></div>
              <div><dt>Reading Skill</dt><dd>${escapeHtml(selection?.reading_skill || "")}</dd></div>
            </dl>
            <button class="listen-button" type="button" data-speak="${escapeHtml(selection?.read_aloud || "")}">Listen</button>
          </div>
        `,
      });
      return;
    }

    const current = currentSkillItem();
    showBottomSheet({
      title: current.item?.passage.title || "Reading Passage",
      wide: true,
      body: `
        <div class="reader-mode">
          <div class="passage-text">${escapeHtml(current.item?.passage.passage_text || "")}</div>
          <button class="listen-button" type="button" data-speak="${escapeHtml(current.item?.passage.passage_read_aloud || "")}">Listen</button>
        </div>
      `,
    });
  }

  function showResetConfirmModal() {
    showModal({
      title: "Reset all progress?",
      body: "This will permanently remove the progress stored on this device.",
      actions: `
        <button class="nav-button" type="button" data-layer-close="modal">Cancel</button>
        <button class="nav-button destructive" type="button" data-action="reset-now">Reset Progress</button>
      `,
    });
  }

  function showSkillCompletionModal() {
    const stats = levelStats(state.level);
    const nextLevel = Math.min(10, state.level + 1);
    showModal({
      title: `Level ${state.level} Complete`,
      body: `Score: ${stats.correct}/${stats.total}. Accuracy: ${percent(stats.correct, stats.total)}%.`,
      actions: `
        <button class="nav-button" type="button" data-action="dashboard">Back to Home</button>
        <button class="nav-button" type="button" data-layer-close="modal">Review Answers</button>
        <button class="nav-button primary" type="button" data-action="level" data-level="${nextLevel}" ${state.level === 10 ? "disabled" : ""}>Continue</button>
      `,
    });
  }

  function showSelectionCompletionModal() {
    const selection = currentSelection();
    const stats = selectionLevelStats(selection, state.selectionLevel);
    const nextLevel = Math.min(10, state.selectionLevel + 1);
    showModal({
      title: `Level ${state.selectionLevel} Complete`,
      body: `Score: ${stats.correct}/${stats.total}. Accuracy: ${percent(stats.correct, stats.total)}%.`,
      actions: `
        <button class="nav-button" type="button" data-action="back-selection-detail">Back to Selection</button>
        <button class="nav-button" type="button" data-layer-close="modal">Review Answers</button>
        <button class="nav-button primary" type="button" data-action="start-selection-level" data-level="${nextLevel}" ${state.selectionLevel === 10 ? "disabled" : ""}>Continue</button>
      `,
    });
  }

  function showSubmitTestSheet() {
    const selection = currentSelection();
    const questions = currentSelectionQuestions(selection);
    const answered = questions.filter((question) => selectionItemProgress(question.item_id)).length;
    const unanswered = questions.length - answered;
    showBottomSheet({
      title: "Submit Assessment?",
      body: `
        <p class="sheet-copy">You answered ${answered} of ${questions.length} questions. ${unanswered ? `${unanswered} questions are unanswered.` : "All questions are answered."}</p>
        <div class="unlock-actions">
          <button class="nav-button" type="button" data-layer-close="sheet">Review Questions</button>
          <button class="nav-button primary" type="button" data-action="submit-standardized">Submit Assessment</button>
        </div>
      `,
    });
  }

  function showStandardizedResultsModal(selection) {
    const questions = currentSelectionQuestions(selection);
    const correct = questions.filter((question) => selectionItemProgress(question.item_id)?.correct).length;
    const answered = questions.filter((question) => selectionItemProgress(question.item_id)).length;
    showModal({
      title: "Assessment Results",
      body: `
        <div class="result-meter" style="--value: ${percent(correct, questions.length)}">
          <strong>${percent(correct, questions.length)}%</strong>
          <span>${correct}/${questions.length} correct</span>
        </div>
        <p>${answered}/${questions.length} questions answered.</p>
      `,
      actions: `
        <button class="nav-button" type="button" data-action="back-selection-detail">Back to Selection</button>
        <button class="nav-button primary" type="button" data-action="review-standardized">Review Answers</button>
      `,
    });
  }

  function showBottomSheet({ title, body, wide = false }) {
    lastFocusedElement = document.activeElement;
    layers.sheet.innerHTML = `
      <div class="layer-backdrop" data-layer-close="sheet"></div>
      <section class="app-bottom-sheet ${wide ? "wide" : ""}" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-header">
          <h2 id="sheetTitle">${escapeHtml(title)}</h2>
          <button class="icon-button" type="button" data-layer-close="sheet" aria-label="Close">X</button>
        </div>
        <div class="sheet-body">${body}</div>
      </section>
    `;
    document.body.classList.add("layer-open");
    focusLayer(layers.sheet);
  }

  function closeSheet() {
    layers.sheet.innerHTML = "";
    if (!layers.modal.innerHTML) document.body.classList.remove("layer-open");
    restoreFocus();
  }

  function showModal({ title, body, actions }) {
    lastFocusedElement = document.activeElement;
    layers.modal.innerHTML = `
      <div class="layer-backdrop" data-layer-close="modal"></div>
      <section class="app-modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <h2 id="modalTitle">${escapeHtml(title)}</h2>
        <div class="modal-body">${body}</div>
        <div class="modal-actions">${actions}</div>
      </section>
    `;
    document.body.classList.add("layer-open");
    focusLayer(layers.modal);
  }

  function closeModal() {
    layers.modal.innerHTML = "";
    if (!layers.sheet.innerHTML) document.body.classList.remove("layer-open");
    restoreFocus();
  }

  function focusLayer(layer) {
    requestAnimationFrame(() => {
      const focusable = layer.querySelector("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
      focusable?.focus();
    });
  }

  function restoreFocus() {
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  function showToast(message) {
    layers.toast.innerHTML = `<div class="toast">${escapeHtml(message)}</div>`;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      layers.toast.innerHTML = "";
    }, 2200);
  }

  function moveSkillQuestion(delta) {
    const current = currentSkillItem();
    const nextIndex = clamp(current.index + delta, 0, current.items.length - 1);
    state.skillQuestionIndex = nextIndex;
    state.passage = current.items[nextIndex]?.passageIndex || 0;
    stopSpeech(false);
    commit({ direction: delta < 0 ? "pop" : "push" });
  }

  function moveSelectionQuestion(delta) {
    const selection = currentSelection();
    const questions = currentSelectionQuestions(selection);
    const currentQuestion = questions[state.selectionQuestionIndex];
    if (delta > 0 && currentQuestion && !selectionItemProgress(currentQuestion.item_id)) {
      showToast("Choose an answer first");
      return;
    }
    state.selectionQuestionIndex = clamp(state.selectionQuestionIndex + delta, 0, questions.length - 1);
    stopSpeech(false);
    commit({ direction: delta < 0 ? "pop" : "push" });
  }

  function firstUnansweredIndex(questions, progressLookup) {
    const index = questions.findIndex((question) => !progressLookup(question.item_id));
    return index >= 0 ? index : 0;
  }

  document.addEventListener("click", (event) => {
    const closeLayerButton = event.target.closest("[data-layer-close]");
    if (closeLayerButton) {
      if (closeLayerButton.dataset.layerClose === "sheet") closeSheet();
      if (closeLayerButton.dataset.layerClose === "modal") closeModal();
      return;
    }

    const speakButton = event.target.closest("[data-speak]");
    if (speakButton) {
      speak(speakButton.dataset.speak);
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const action = actionButton.dataset.action;

    if (action === "settings-sheet") {
      showSettingsSheet();
      return;
    }

    if (action === "grade-sheet") {
      closeSheet();
      showGradeSheet();
      return;
    }

    if (action === "dashboard") {
      closeModal();
      closeSheet();
      state.view = "dashboard";
      state.selectionStage = "detail";
      saveState();
      stopSpeech(false);
      render({ direction: "pop" });
      return;
    }

    if (action === "track") {
      state.track = actionButton.dataset.track === "selections" ? "selections" : "skills";
      state.view = "dashboard";
      saveState();
      stopSpeech(false);
      render({ direction: "fade" });
      return;
    }

    if (action === "grade") {
      const grade = Number(actionButton.dataset.grade);
      if (!liveGrades.includes(grade)) return;
      state.grade = grade;
      state.view = "dashboard";
      state.track = grade === 3 ? "skills" : "selections";
      state.selectionId = selections.find((selection) => selection.grade === grade)?.selection_id || defaultSelectionId;
      state.selectionMode = "level";
      state.selectionLevel = 1;
      state.selectionStage = "detail";
      state.selectionQuestionIndex = 0;
      closeSheet();
      saveState();
      stopSpeech(false);
      render({ direction: "fade" });
      return;
    }

    if (action === "open-module") {
      state.view = "practice";
      state.track = "skills";
      state.level = 1;
      state.passage = 0;
      state.skillQuestionIndex = 0;
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "skill-level-sheet") {
      showSkillLevelSheet();
      return;
    }

    if (action === "level") {
      const level = Number(actionButton.dataset.level);
      const unit = levels.find((entry) => entry.level === level);
      if (!unit) return;
      if (!isLevelUnlocked(level)) {
        showLockedLevelSheet(unit);
        return;
      }
      closeModal();
      closeSheet();
      state.level = level;
      state.passage = 0;
      state.skillQuestionIndex = 0;
      state.view = "practice";
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "preview-unlock") {
      premiumUnlocked = true;
      closeSheet();
      saveState();
      showToast("Levels unlocked");
      render({ direction: "fade" });
      return;
    }

    if (action === "prev-passage" || action === "next-passage") {
      const unit = currentUnit();
      const delta = action === "prev-passage" ? -1 : 1;
      const nextPassage = clamp(state.passage + delta, 0, unit.passages.length - 1);
      state.passage = nextPassage;
      state.skillQuestionIndex = firstQuestionIndexForPassage(unit, nextPassage);
      saveState();
      stopSpeech(false);
      render({ direction: delta < 0 ? "pop" : "push" });
      return;
    }

    if (action === "jump") {
      const unit = currentUnit();
      const passageIndex = Number(actionButton.dataset.passage);
      state.passage = passageIndex;
      state.skillQuestionIndex = firstQuestionIndexForPassage(unit, passageIndex);
      saveState();
      stopSpeech(false);
      render({ direction: "fade" });
      return;
    }

    if (action === "practice-prev-question") {
      moveSkillQuestion(-1);
      return;
    }

    if (action === "practice-next-question") {
      const { item } = currentSkillItem();
      if (item && !itemProgress(item.question.item_id)) {
        showToast("Choose an answer first");
        return;
      }
      moveSkillQuestion(1);
      return;
    }

    if (action === "finish-skill-level") {
      showSkillCompletionModal();
      return;
    }

    if (action === "open-selection") {
      state.view = "selection";
      state.track = "selections";
      state.selectionId = actionButton.dataset.selection || state.selectionId || defaultSelectionId;
      state.selectionMode = "level";
      state.selectionLevel = 1;
      state.selectionStage = "detail";
      state.selectionQuestionIndex = 0;
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "selection-mode") {
      state.selectionMode = actionButton.dataset.mode === "standardized" ? "standardized" : "level";
      state.selectionStage = "detail";
      state.selectionQuestionIndex = 0;
      saveState();
      stopSpeech(false);
      render({ direction: "fade" });
      return;
    }

    if (action === "start-selection-level") {
      const selection = currentSelection();
      const level = Math.min(10, Math.max(1, Number(actionButton.dataset.level) || 1));
      const questions = (selection?.assessment_levels || []).find((entry) => entry.level === level)?.questions || [];
      state.selectionMode = "level";
      state.selectionLevel = level;
      state.selectionStage = "assessment";
      state.selectionQuestionIndex = firstUnansweredIndex(questions, selectionItemProgress);
      closeModal();
      closeSheet();
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "start-selection-standardized") {
      const selection = currentSelection();
      const questions = selection?.standardized_test?.questions || [];
      state.selectionMode = "standardized";
      state.selectionStage = "assessment";
      state.selectionQuestionIndex = firstUnansweredIndex(questions, selectionItemProgress);
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "back-selection-detail") {
      closeModal();
      closeSheet();
      state.selectionStage = "detail";
      state.selectionQuestionIndex = 0;
      saveState();
      stopSpeech(false);
      render({ direction: "pop" });
      return;
    }

    if (action === "selection-prev-question") {
      moveSelectionQuestion(-1);
      return;
    }

    if (action === "selection-next-question") {
      moveSelectionQuestion(1);
      return;
    }

    if (action === "finish-selection-assessment") {
      const selection = currentSelection();
      if (state.selectionMode === "standardized") {
        showSubmitTestSheet();
      } else {
        showSelectionCompletionModal();
      }
      saveState();
      return;
    }

    if (action === "submit-standardized") {
      const selection = currentSelection();
      if (!selection) return;
      submittedSelectionTests[selection.selection_id] = new Date().toISOString();
      closeSheet();
      saveState();
      showStandardizedResultsModal(selection);
      refreshSelectionQuestion();
      return;
    }

    if (action === "review-standardized") {
      closeModal();
      state.selectionStage = "assessment";
      state.selectionQuestionIndex = 0;
      saveState();
      render({ direction: "pop" });
      return;
    }

    if (action === "open-reader") {
      showReaderSheet();
      return;
    }

    if (action === "answer") {
      chooseAnswer(actionButton.dataset.item, actionButton.dataset.choice);
      return;
    }

    if (action === "selection-answer") {
      chooseSelectionAnswer(actionButton.dataset.item, actionButton.dataset.choice);
      return;
    }

    if (action === "reset-progress") {
      closeSheet();
      showResetConfirmModal();
      return;
    }

    if (action === "reset-now") {
      resetAllProgress();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (layers.modal.innerHTML) {
        closeModal();
        return;
      }
      if (layers.sheet.innerHTML) {
        closeSheet();
        return;
      }
    }

    const openLayer = layers.modal.innerHTML ? layers.modal : layers.sheet.innerHTML ? layers.sheet : null;
    if (event.key === "Tab" && openLayer) {
      const focusable = [...openLayer.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
        .filter((element) => !element.disabled);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  document.addEventListener("touchstart", (event) => {
    const player = event.target.closest(".assessment-player");
    if (!player || !event.touches.length) return;
    swipeStart = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
      player: player.dataset.player,
    };
  }, { passive: true });

  document.addEventListener("touchend", (event) => {
    if (!swipeStart || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - swipeStart.x;
    const dy = event.changedTouches[0].clientY - swipeStart.y;
    const player = swipeStart.player;
    swipeStart = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > 60) return;
    const direction = dx < 0 ? "next" : "prev";
    const action = player === "selection"
      ? direction === "next" ? "selection-next-question" : "selection-prev-question"
      : direction === "next" ? "practice-next-question" : "practice-prev-question";
    const button = document.querySelector(`button[data-action='${action}']:not([disabled])`);
    button?.click();
  }, { passive: true });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => showSettingsSheet());
  }

  if (stopAudioBtn) {
    stopAudioBtn.addEventListener("click", () => stopSpeech(true));
  }

  updateTopControls();
  render();
})();
