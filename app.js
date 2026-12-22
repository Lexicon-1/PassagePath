(function () {
  const legacySkillData = window.AUTHORS_PURPOSE_DATA;
  const readingSkillsData = window.READING_SKILLS_DATA || {
    skills: legacySkillData?.units ? [normalizeLegacySkillPackage(legacySkillData)] : [],
  };
  const selectionsData = window.READING_SELECTIONS_DATA || { selections: [] };
  const stateKey = "passagePathPrototypeState";
  const legacyStateKey = "authorsPurposePrototypeState";
  const progressKey = "authorsPurposePrototypeProgress";
  const selectionProgressKey = "passagePathSelectionProgress";
  const unlockKey = "authorsPurposePrototypePremiumUnlocked";
  const submittedSelectionTestKey = "passagePathSubmittedSelectionTests";
  const accountStateKey = "passagePathAccountState";
  const pendingPurchaseKey = "passagePathPendingPurchase";
  const freeLevelLimit = 3;
  const premiumLevelStart = 4;
  const liveGrades = [1, 2, 3, 4, 5];
  const intoGrades = [1, 2, 3, 4, 5, 6];
  const obelasGrades = [1, 2]; // Obelas Levels 1-2 live (v165); higher levels coming soon
  const defaultGrade = 4;
  const commercialConfig = window.PASSAGEPATH_COMMERCIAL_CONFIG || {
    APP_NAME: "PassagePath",
    SUPPORT_EMAIL: "",
    LEGAL_BUSINESS_NAME: "",
    BUSINESS_COUNTRY: "Saudi Arabia",
    PAYMENT_PROVIDER: "",
    APP_VERSION: "Commercial review build",
    LAST_UPDATED: "August 14, 2026",
  };
  const infoPages = window.PASSAGEPATH_INFO_PAGES || {};
  const infoPageOrder = ["about", "premium", "privacy", "terms", "refunds", "contact"].filter((slug) => infoPages[slug]);
  const defaultInfoPage = infoPageOrder[0] || "about";
  const requestedInfoPage = getRequestedInfoPage();

  const appRoot = document.getElementById("appRoot");
  const resetBtn = document.getElementById("resetBtn");
  const accountBtn = document.getElementById("accountBtn");
  const stopAudioBtn = document.getElementById("stopAudioBtn");

  const skillPackages = (readingSkillsData.skills || []).filter((skill) => skill && Array.isArray(skill.units));
  skillPackages.forEach((skill) => {
    const groups = [...(skill.units || []), ...(skill.standardized_test ? [skill.standardized_test] : [])];
    groups.forEach((group) => {
      const flat = group.questions || [];
      (group.passages || []).forEach((passage, pi) => {
        passage.passage_text = passage.passage_text || passage.text || "";
        passage.passage_read_aloud = passage.passage_read_aloud || passage.passage_text;
        if (!passage.questions?.length) passage.questions = flat.filter((q) => q.passage_id === passage.passage_id);
        if (!passage.questions?.length) passage.questions = flat.slice(pi * 5, pi * 5 + 5);
        passage.questions.forEach((q) => { q.item_id = q.item_id || q.question_id; q.text_evidence = q.text_evidence || q.evidence || ""; q.excerpt = q.excerpt || ""; });
      });
    });
  });
  // ---- HMH Into Reading Grades 1-6 Reading/Grammar/Spelling live (v163); Skills live v166 ----
  // Data files are lazy-loaded by loader.js, one per track, and each defines
  // exactly one global: INTO_G1_READING / INTO_G1_SPELLING / INTO_G1_GRAMMAR
  // shaped { sets: [ ... ] } (a bare array or { selections: [...] } is also
  // accepted). Sets are normalized here into the existing selection shape so
  // the proven player (levels, Listen, Back/Next under choices, feedback,
  // review grid, standardized test) is reused unchanged.
  const INTO_COMING_READING_G2 = [];
  const INTO_COMING_READING_G3 = [];
  const INTO_COMING_READING_G5 = [];
  const INTO_COMING_READING = [];
  function intoSetsOf(globalValue) {
    if (Array.isArray(globalValue)) return globalValue;
    return globalValue?.sets || globalValue?.selections || [];
  }
  function normalizeIntoQuestion(q, setId, level, index) {
    const letters = ["A", "B", "C", "D"];
    let choices = {};
    if (Array.isArray(q.choices)) q.choices.forEach((text, i) => { if (letters[i]) choices[letters[i]] = String(text); });
    else Object.entries(q.choices || {}).forEach(([k, v]) => { choices[String(k).toUpperCase()] = String(v); });
    let correct = q.correct_choice ?? q.correct ?? q.answer ?? "";
    if (typeof correct === "number") correct = letters[correct] || "";
    correct = String(correct).trim().toUpperCase();
    if (!choices[correct]) { // answer given as full text
      const hit = Object.entries(choices).find(([, v]) => v.trim().toLowerCase() === String(q.correct_choice ?? q.correct ?? q.answer ?? "").trim().toLowerCase());
      if (hit) correct = hit[0];
    }
    return {
      ...q,
      item_id: q.item_id || q.question_id || q.id || `${setId}-l${String(level).padStart(2, "0")}-q${String(index + 1).padStart(3, "0")}`,
      category: q.category || q.type || "",
      excerpt: q.excerpt || "",
      stem: q.stem || q.question || q.prompt || "",
      choices,
      correct_choice: correct,
      rationale: q.rationale || q.explanation || "",
      text_evidence: q.text_evidence || q.evidence || "",
      choices_not_read_aloud: q.choices_not_read_aloud || q.do_not_read_choices || q.listen_flag === "do_not_read_choices" || q.listen_safe === false,
    };
  }
  function normalizeIntoSet(set, track, grade = 1, index = 0, syllabus = "into") {
    const setId = set.selection_id || set.set_id || set.id || `into-g${grade}-${track}-${set.module || set.unit || 0}-${set.week || 0}`;
    let rawLevels = set.assessment_levels || set.levels || [];
    if (rawLevels && !Array.isArray(rawLevels)) rawLevels = Object.entries(rawLevels).map(([level, v]) => ({ level: Number(level), questions: Array.isArray(v) ? v : v.questions || [] }));
    if (!rawLevels.length && Array.isArray(set.questions)) { // flat questions carrying .level
      const byLevel = {};
      set.questions.forEach((q) => { const l = Number(q.level) || 1; (byLevel[l] = byLevel[l] || []).push(q); });
      rawLevels = Object.entries(byLevel).map(([level, questions]) => ({ level: Number(level), questions }));
    }
    const assessment_levels = rawLevels.map((entry) => ({
      level: Number(entry.level) || 1,
      level_name: entry.level_name || `Level ${Number(entry.level) || 1}`,
      difficulty_band: entry.difficulty_band || "Practice",
      item_count: (entry.questions || []).length,
      questions: (entry.questions || []).map((q, i) => normalizeIntoQuestion(q, setId, Number(entry.level) || 1, i)),
    })).sort((x, y) => x.level - y.level);
    const stdRaw = set.standardized_test || set.standardized || null;
    const std = Array.isArray(stdRaw) ? { questions: stdRaw } : stdRaw;
    const module = Number(set.module ?? set.unit) || 0;
    const week = Number(set.week) || Number(set.lesson) || 0;
    const topic = set.topic || set.grammar_topic || (set.topic_code ? `${set.topic_code} ${set.title || ""}`.trim() : "");
    return {
      ...set,
      selection_id: setId,
      syllabus,
      track,
      grade,
      lesson_number: set.lesson_number || (syllabus === "into" && grade >= 2 && track === "selections" ? index + 1 : undefined),
      curriculum: set.curriculum || (syllabus === "obelas" ? "Obelas" : "HMH Into Reading"),
      unit: module, // existing entitlement code keys on .unit
      module,
      week,
      topic,
      title: set.title || topic || `Module ${module} Week ${week}`,
      genre: set.genre || (track === "grammar" ? "Grammar" : track === "spelling" ? "Spelling" : track === "skills" ? "Reading Skill" : "Reading"),
      essential_question: set.essential_question || "",
      weekly_question: set.weekly_question || "",
      reading_skill: set.reading_skill || set.skill || "",
      reading_strategy: set.reading_strategy || set.strategy || "",
      vocabulary: set.vocabulary || set.power_words || set.words || set.spelling_words || [],
      text_policy: set.text_policy || (track === "skills" ? "Original short texts written for this reading skill, with leveled questions and text evidence." : syllabus === "obelas" ? "Short assessment excerpts and questions only. Read the full text in your Obelas student book, then answer using text evidence." : "Short assessment excerpts and questions only. Read the full text in your licensed HMH Into Reading materials, then answer using text evidence."),
      read_aloud: set.read_aloud || (track === "skills" ? `${set.title || topic}. Read each short text, then answer each question.` : `${set.title || topic || (syllabus === "obelas" ? "Obelas" : "Into Reading")}. Read the full text in your book, then answer each question.`),
      assessment_levels,
      standardized_test: std ? {
        title: std.title || "Standardized Test",
        item_count: (std.questions || []).length,
        questions: (std.questions || []).map((q, i) => normalizeIntoQuestion(q, setId, 11, i)),
      } : { title: "Standardized Test", item_count: 0, questions: [] },
    };
  }
  const intoSelections = [
    ...intoSetsOf(window.INTO_G1_READING).map((set) => normalizeIntoSet(set, "selections")),
    ...intoSetsOf(window.INTO_G1_GRAMMAR).map((set) => normalizeIntoSet(set, "grammar")),
    ...intoSetsOf(window.INTO_G1_SPELLING).map((set) => normalizeIntoSet(set, "spelling")),
    ...intoSetsOf(window.INTO_G2_READING).map((set, i) => normalizeIntoSet(set, "selections", 2, i)),
    ...intoSetsOf(window.INTO_G2_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 2, i)),
    ...intoSetsOf(window.INTO_G2_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 2, i)),
    ...intoSetsOf(window.INTO_G3_READING).map((set, i) => normalizeIntoSet(set, "selections", 3, i)),
    ...intoSetsOf(window.INTO_G3_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 3, i)),
    ...intoSetsOf(window.INTO_G3_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 3, i)),
    ...intoSetsOf(window.INTO_G4_READING).map((set, i) => normalizeIntoSet(set, "selections", 4, i)),
    ...intoSetsOf(window.INTO_G4_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 4, i)),
    ...intoSetsOf(window.INTO_G4_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 4, i)),
    ...intoSetsOf(window.INTO_G5_READING).map((set, i) => normalizeIntoSet(set, "selections", 5, i)),
    ...intoSetsOf(window.INTO_G5_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 5, i)),
    ...intoSetsOf(window.INTO_G5_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 5, i)),
    ...intoSetsOf(window.INTO_G6_READING).map((set, i) => normalizeIntoSet(set, "selections", 6, i)),
    ...intoSetsOf(window.INTO_G6_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 6, i)),
    ...intoSetsOf(window.INTO_G6_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 6, i)),
    ...[1,2,3,4,5,6].flatMap((g) => intoSetsOf(window["INTO_G"+g+"_READING_SKILLS"]).map((set, i) => normalizeIntoSet(set, "skills", g, i))),
  ];
  const obelasSelections = [
    ...intoSetsOf(window.OBELAS_G1_READING).map((set, i) => normalizeIntoSet(set, "selections", 1, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G1_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 1, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G1_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 1, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G2_READING).map((set, i) => normalizeIntoSet(set, "selections", 2, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G2_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 2, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G2_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 2, i, "obelas")),
    ...[1,2].flatMap((g) => intoSetsOf(window["OBELAS_G"+g+"_READING_SKILLS"]).map((set, i) => normalizeIntoSet(set, "skills", g, i, "obelas"))),
  ];
  const selections = [...(selectionsData.selections || []), ...intoSelections, ...obelasSelections];
  const isInto = () => state.syllabus === "into";
  const isObelas = () => state.syllabus === "obelas";
  const isLessonSyllabus = () => isInto() || isObelas();
  const gradesForSyllabus = () => (isInto() ? intoGrades : isObelas() ? obelasGrades : liveGrades);
  const syllabusLabel = () => (isInto() ? "HMH Into Reading" : isObelas() ? "Obelas" : "Savvas myView Literacy");

  let bootSyllabus = "myview";
  try { const bs = JSON.parse(localStorage.getItem(stateKey) || "null")?.syllabus; bootSyllabus = bs === "into" || bs === "obelas" ? bs : "myview"; } catch (e) { /* default myView */ }
  if (!skillPackages.length && !selections.length && bootSyllabus === "myview") {
    appRoot.innerHTML = '<div class="empty-state">Content could not be loaded.</div>';
    return;
  }

  const defaultSkillId = skillPackages.find((skill) => Number(skill.grade) === defaultGrade)?.skill_id || skillPackages[0]?.skill_id || "";
  const defaultSelectionId = selections.find((selection) => selection.grade === defaultGrade)?.selection_id || selections[0]?.selection_id || "";
  const defaultState = {
    view: "intro",
    syllabus: "myview",
    introDone: false,
    filmSeen: false,
    grade: defaultGrade,
    track: "selections",
    skillId: defaultSkillId,
    level: 1,
    passage: 0,
    skillQuestionIndex: 0,
    selectionId: defaultSelectionId,
    selectionMode: "level",
    selectionLevel: 1,
    selectionStage: "detail",
    selectionQuestionIndex: 0,
    infoPage: defaultInfoPage,
    infoReturn: null,
  };

  const restoredState = readJson(stateKey, readJson(legacyStateKey, defaultState));
  let state = normalizeState(restoredState);
  if (requestedInfoPage) {
    state.infoReturn = sanitizeInfoReturn(state);
    state.view = "info";
    state.infoPage = requestedInfoPage;
  }
  // Intro film repeats on every app open (Ahmad, 2026-12-19). The only
  // exception is the app's own one-shot reload when switching grade/track
  // group for lazy loading, flagged just before that reload.
  let skipIntroOnce = false;
  try {
    skipIntroOnce = sessionStorage.getItem("passagePathSkipIntroOnce") === "1";
    if (skipIntroOnce) sessionStorage.removeItem("passagePathSkipIntroOnce");
  } catch (e) { /* storage blocked: intro simply shows on each load */ }
  const showIntroOnOpen = !requestedInfoPage && !skipIntroOnce;
  if (showIntroOnOpen) state.view = "intro";
  let progress = readJson(progressKey, {});
  let selectionProgress = readJson(selectionProgressKey, {});
  let premiumUnlocked = readJson(unlockKey, false);
  let submittedSelectionTests = readJson(submittedSelectionTestKey, {});
  let accountState = normalizeAccountState(readJson(accountStateKey, {}));
  let pendingPurchase = readJson(pendingPurchaseKey, null);
  let activeUtterance = null;
  let lastScreenName = "";
  let introGradeChosen = false;
  let cinemaStage = showIntroOnOpen ? "poster" : "done"; // kid film on every open; Skip/Replay kept
  let cinemaTimer = null;
  let cinemaAudio = null;
  let introPreviewTrack = "";
  let introSampleAnswered = "";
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

  function normalizeLegacySkillPackage(value) {
    return {
      ...value,
      skill_id: `g${value.grade || 3}-${String(value.skill || value.topic || "reading-skill").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      code: value.code || "AP",
      description: value.description || "Practice reading questions with text evidence.",
    };
  }

  function skillsForGrade(grade) {
    return skillPackages.filter((skill) => Number(skill.grade) === Number(grade));
  }

  function firstSkillForGrade(grade) {
    return skillsForGrade(grade)[0] || skillPackages[0] || null;
  }

  function normalizeState(value) {
    const requestedGrade = Number(value?.grade) || defaultGrade;
    const syllabus = value?.syllabus === "into" || value?.syllabus === "obelas" ? value.syllabus : "myview";
    const grade = (syllabus === "into" ? intoGrades : syllabus === "obelas" ? obelasGrades : liveGrades).includes(requestedGrade) ? requestedGrade : (syllabus === "obelas" ? 1 : defaultGrade);
    const inSyllabus = (selection) => (selection.syllabus || "myview") === syllabus;
    const gradeSelection = selections.find((selection) => selection.grade === grade && inSyllabus(selection))?.selection_id || defaultSelectionId;
    const requestedSelection = selections.find((selection) => selection.selection_id === value?.selectionId && selection.grade === grade && inSyllabus(selection));
    const gradeSkill = skillsForGrade(grade).find((skill) => skill.skill_id === value?.skillId) || firstSkillForGrade(grade);
    const requestedView = value?.view;
    const requestedInfoPage = infoPageOrder.includes(value?.infoPage) ? value.infoPage : defaultInfoPage;
    return {
      ...defaultState,
      ...value,
      grade,
      track: ["skills","grammar","spelling"].includes(value?.track) && true ? value.track : "selections",
      skillId: gradeSkill?.skill_id || defaultSkillId,
      syllabus,
      introDone: value?.introDone === true,
      filmSeen: value?.filmSeen === true,
      view: requestedView === "practice" || requestedView === "selection" || requestedView === "info" || requestedView === "intro" ? requestedView : (value?.introDone === true ? "dashboard" : "intro"),
      level: Math.min(11, Math.max(1, Number(value?.level) || 1)),
      passage: Math.max(0, Number(value?.passage) || 0),
      skillQuestionIndex: Math.max(0, Number(value?.skillQuestionIndex) || 0),
      selectionId: requestedSelection?.selection_id || gradeSelection,
      selectionMode: value?.selectionMode === "standardized" ? "standardized" : "level",
      selectionLevel: Math.min(10, Math.max(1, Number(value?.selectionLevel) || 1)),
      selectionStage: value?.selectionStage === "assessment" ? "assessment" : "detail",
      selectionQuestionIndex: Math.max(0, Number(value?.selectionQuestionIndex) || 0),
      infoPage: requestedInfoPage,
      infoReturn: sanitizeInfoReturn(value?.infoReturn),
    };
  }

  function sanitizeInfoReturn(value) {
    if (!value || typeof value !== "object") return null;
    const clean = { ...value };
    clean.view = clean.view === "practice" || clean.view === "selection" ? clean.view : "dashboard";
    clean.infoPage = defaultInfoPage;
    clean.infoReturn = null;
    clean.scrollY = Math.max(0, Number(value.scrollY) || 0);
    return clean;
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

  function getRequestedInfoPage() {
    try {
      const page = new URLSearchParams(window.location.search).get("page");
      return infoPageOrder.includes(page) ? page : "";
    } catch {
      return "";
    }
  }

  function setInfoRoute(page, replace = false) {
    if (!page || !infoPageOrder.includes(page) || !window.history?.pushState) return;
    const url = new URL(window.location.href);
    url.searchParams.set("page", page);
    window.history[replace ? "replaceState" : "pushState"]({ page }, "", url);
  }

  function clearInfoRoute(replace = true) {
    if (!window.history?.pushState) return;
    const url = new URL(window.location.href);
    if (!url.searchParams.has("page")) return;
    url.searchParams.delete("page");
    window.history[replace ? "replaceState" : "pushState"]({}, "", url);
  }

  function openInfoPage(page, options = {}) {
    if (!infoPageOrder.includes(page)) return;
    closeSheet();
    closeModal();
    if (state.view !== "info") state.infoReturn = sanitizeInfoReturn({ ...state, scrollY: window.scrollY || 0 });
    state.view = "info";
    state.infoPage = page;
    saveState();
    stopSpeech(false);
    setInfoRoute(page, Boolean(options.replaceRoute));
    render({ direction: options.direction || "push" });
  }

  function backFromInfoPage(options = {}) {
    closeSheet();
    closeModal();
    const returnState = sanitizeInfoReturn(state.infoReturn) || {
      ...defaultState,
      grade: state.grade,
      track: state.track,
      skillId: state.skillId,
      selectionId: state.selectionId,
      selectionMode: state.selectionMode,
      selectionLevel: state.selectionLevel,
      selectionStage: state.selectionStage,
      selectionQuestionIndex: state.selectionQuestionIndex,
    };
    state = normalizeState(returnState);
    state.infoReturn = null;
    const scrollY = Math.max(0, Number(returnState.scrollY) || 0);
    saveState();
    if (options.clearRoute !== false) clearInfoRoute(true);
    stopSpeech(false);
    render({ direction: options.direction || "pop" });
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  }

  function normalizeAccountState(value) {
    const profile = value?.profile && value.profile.id ? value.profile : null;
    return {
      status: profile ? "signed-in" : "guest",
      profile,
      entitlements: Array.isArray(value?.entitlements) ? value.entitlements : [],
      library: Array.isArray(value?.library) ? value.library : [],
      progressSync: value?.progressSync || "local",
      lastSyncedAt: value?.lastSyncedAt || null,
    };
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function richText(value) {
    // Render _italic_ markup (G6 grammar) as real italics; blanks ___ untouched.
    return escapeHtml(value).replace(/(^|[^_])_([^_\n]{1,80})_(?![A-Za-z0-9_])/g, "$1<em>$2</em>");
  }

  function percent(answered, total) {
    if (!total || !answered) return 0;
    if (answered >= total) return 100;
    // Never show 0% once a student has started, or 100% before they finish.
    return clamp(Math.round((answered / total) * 100), 1, 99);
  }

  function formatNumber(value) {
    return Number(value || 0).toLocaleString("en-US");
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function currentSkillPackage() {
    return skillsForGrade(state.grade).find((skill) => skill.skill_id === state.skillId) || firstSkillForGrade(state.grade);
  }

  function currentSkillLevels() {
    const skill = currentSkillPackage();
    if (!skill) return [];
    const units = [...(skill.units || [])];
    if (skill.standardized_test?.passages?.length && !units.some((u) => u.level === 11)) {
      units.push({ unit_id: `${skill.skill_id}-standardized`, grade: skill.grade, skill: skill.skill, level: 11, level_name: "Standardized Test", item_count: 50, passage_count: skill.standardized_test.passages.length, passages: skill.standardized_test.passages });
    }
    return units;
  }

  function currentUnit() {
    const units = currentSkillLevels();
    return units.find((unit) => unit.level === state.level) || units[0] || null;
  }

  function itemProgress(itemId) {
    return progress[itemId] || null;
  }

  function selectionItemProgress(itemId) {
    return selectionProgress[itemId] || null;
  }

  function selectionTrack(selection) { return selection.track || "selections"; }
  function currentGradeSelections() {
    const track = ["grammar","spelling","skills"].includes(state.track) ? state.track : "selections";
    return selections.filter((selection) => selection.grade === state.grade && selectionTrack(selection) === track && (selection.syllabus || "myview") === state.syllabus)
      .sort((x, y) => (x.module || x.unit || 0) - (y.module || y.unit || 0) || (x.week || 0) - (y.week || 0));
  }

  function currentSelection() {
    const gradeSelections = currentGradeSelections();
    return gradeSelections.find((selection) => selection.selection_id === state.selectionId) || gradeSelections[0] || null;
  }

  function selectionAllQuestions(selection) {
    if (!selection) return [];
    const leveled = (selection.assessment_levels || []).flatMap((level) => (level.questions || []).filter((q) => !q.retired));
    const standardized = selection.standardized_test?.questions || [];
    if (leveled.length || standardized.length) return [...leveled, ...standardized];
    return selection.questions || [];
  }

  function currentSelectionLevel(selection) {
    return (selection?.assessment_levels || []).find((entry) => entry.level === state.selectionLevel) || selection?.assessment_levels?.[0] || null;
  }

  const CATEGORY_ORDER = { vocabulary: 0, first_read: 1, close_read: 2 };
  const CATEGORY_LABELS = { vocabulary: "Vocabulary", first_read: "First Read", close_read: "Close Read", grammar: "Grammar", spelling: "Spelling" };

  function currentSelectionQuestions(selection) {
    if (!selection) return [];
    const allQuestions = state.selectionMode === "standardized"
      ? selection.standardized_test?.questions || selection.questions || []
      : currentSelectionLevel(selection)?.questions || selection.questions || [];
    const questions = allQuestions.filter((question) => !question.retired);
    if (!questions.some((question) => question.category in CATEGORY_ORDER)) return questions;
    return questions
      .map((question, index) => ({ question, index }))
      .sort((a, b) => (CATEGORY_ORDER[a.question.category] ?? 3) - (CATEGORY_ORDER[b.question.category] ?? 3) || a.index - b.index)
      .map(({ question }) => question);
  }

  function categoryTab(question) {
    const label = CATEGORY_LABELS[question.category] || question.category;
    if (!label) return "";
    return `<span class="category-tab category-${question.category}">${label}</span>`;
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
    const unit = currentSkillLevels().find((entry) => entry.level === level) || currentSkillLevels()[0];
    const questions = flatSkillItems(unit).map((entry) => entry.question);
    const answered = questions.filter((question) => itemProgress(question.item_id));
    const correct = answered.filter((question) => itemProgress(question.item_id).correct).length;
    return { total: questions.length, answered: answered.length, correct };
  }

  function overallStats() {
    const questions = currentSkillLevels().flatMap((unit) => flatSkillItems(unit).map((entry) => entry.question));
    const answered = questions.filter((question) => itemProgress(question.item_id)).length;
    const correct = questions.filter((question) => itemProgress(question.item_id)?.correct).length;
    return { total: questions.length, answered, correct };
  }

  function skillAllQuestions(skill) {
    return (skill?.units || []).flatMap((unit) => flatSkillItems(unit).map((entry) => entry.question));
  }

  function skillStats(skill) {
    const questions = skillAllQuestions(skill);
    const answered = questions.filter((question) => itemProgress(question.item_id));
    const correct = answered.filter((question) => itemProgress(question.item_id).correct).length;
    return { total: questions.length, answered: answered.length, correct };
  }

  function gradeSkillStats(grade) {
    const gradeSkills = skillsForGrade(grade);
    const questions = gradeSkills.flatMap((skill) => skillAllQuestions(skill));
    const answered = questions.filter((question) => itemProgress(question.item_id));
    const correct = answered.filter((question) => itemProgress(question.item_id)?.correct).length;
    return { total: questions.length, answered: answered.length, correct, skillCount: gradeSkills.length };
  }

  function selectionStats(selection) {
    const questions = selectionAllQuestions(selection);
    const answered = questions.filter((question) => selectionItemProgress(question.item_id));
    const correct = answered.filter((question) => selectionItemProgress(question.item_id).correct).length;
    return { total: questions.length, answered: answered.length, correct };
  }

  function selectionLevelStats(selection, levelNumber) {
    const level = (selection?.assessment_levels || []).find((entry) => entry.level === levelNumber);
    const questions = (level?.questions || []).filter((q) => !q.retired);
    const answered = questions.filter((question) => selectionItemProgress(question.item_id));
    const correct = answered.filter((question) => selectionItemProgress(question.item_id).correct).length;
    return { total: questions.length, answered: answered.length, correct };
  }

  function gradeSelectionStats(grade) {
    const track = grade === state.grade && ["grammar","spelling","skills"].includes(state.track) ? state.track : "selections";
    const gradeSelections = selections.filter((selection) => selection.grade === grade && selectionTrack(selection) === track && (selection.syllabus || "myview") === state.syllabus);
    const questions = gradeSelections.flatMap((selection) => selectionAllQuestions(selection));
    const answered = questions.filter((question) => selectionItemProgress(question.item_id));
    const correct = answered.filter((question) => selectionItemProgress(question.item_id)?.correct).length;
    return { total: questions.length, answered: answered.length, correct, selectionCount: gradeSelections.length };
  }

  function isFreeLevel(level) {
    return Number(level) <= freeLevelLimit;
  }

  function isSignedIn() {
    return Boolean(accountState.profile?.id);
  }

  function ownerReviewUnlocked() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("owner") === "review") localStorage.setItem("passagePathOwnerReview", "1");
      if (params.get("owner") === "off") localStorage.removeItem("passagePathOwnerReview");
      return localStorage.getItem("passagePathOwnerReview") === "1";
    } catch { return false; }
  }

  function effectiveEntitlements() {
    const list = Array.isArray(accountState.entitlements) ? accountState.entitlements.filter((entry) => entry && entry.active !== false) : [];
    if (ownerReviewUnlocked()) return [...list, { entitlement_type: "all_access", level_from: 1, level_to: 10, active: true }];
    return list;
  }

  function entitlementMatchesSelection(entitlement, selection, level) {
    if (!selection || !entitlement) return false;
    const levelFrom = Number(entitlement.level_from || premiumLevelStart);
    const levelTo = Number(entitlement.level_to || 10);
    if (Number(level) < levelFrom || Number(level) > levelTo) return false;
    if (entitlement.entitlement_type === "all_access") return true;
    if (entitlement.entitlement_type === "grade" && Number(entitlement.grade) === Number(selection.grade)) return true;
    if (entitlement.entitlement_type === "unit" && Number(entitlement.grade) === Number(selection.grade) && Number(entitlement.unit) === Number(selection.unit)) return true;
    if (entitlement.entitlement_type === "selection" && entitlement.selection_id === selection.selection_id) return true;
    return false;
  }

  function canAccessSelectionLevel(selection, level) {
    if (isFreeLevel(level)) return true;
    return effectiveEntitlements().some((entitlement) => entitlementMatchesSelection(entitlement, selection, level));
  }

  function canAccessSkillLevel(level) {
    if (isFreeLevel(level)) return true;
    const skill = currentSkillPackage();
    return effectiveEntitlements().some((entitlement) => {
      if (entitlement.entitlement_type === "all_access") return true;
      if (entitlement.entitlement_type === "grade" && Number(entitlement.grade) === Number(state.grade)) return true;
      if (entitlement.entitlement_type === "skill" && [skill?.skill_id, skill?.skill, skill?.topic].includes(entitlement.skill)) return true;
      return false;
    });
  }

  function isLevelUnlocked(level) {
    if (Number(level) === 11) return true;
    return canAccessSkillLevel(level);
  }

  function selectionProductCode(selection) {
    if (!selection) return "pp_unknown_selection_levels4_10";
    return `pp_${selection.selection_id}_levels4_10`.replace(/[^a-zA-Z0-9_]+/g, "_").toLowerCase();
  }

  function selectionPremiumProduct(selection) {
    return {
      product_code: selectionProductCode(selection),
      name: `${selection?.title || "Selection"} - Levels 4-10`,
      product_type: "selection",
      grade: selection?.grade,
      unit: selection?.unit,
      selection_id: selection?.selection_id,
      level_from: premiumLevelStart,
      level_to: 10,
      price_label: "Price loads from the secure catalog",
    };
  }

  function ownsSelection(selection) {
    return effectiveEntitlements().some((entitlement) => entitlementMatchesSelection(entitlement, selection, premiumLevelStart));
  }

  function saveState() {
    writeJson(stateKey, state);
    writeJson(progressKey, progress);
    writeJson(selectionProgressKey, selectionProgress);
    writeJson(unlockKey, premiumUnlocked);
    writeJson(submittedSelectionTestKey, submittedSelectionTests);
    writeJson(accountStateKey, accountState);
    writeJson(pendingPurchaseKey, pendingPurchase);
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
    if (accountBtn) {
      accountBtn.textContent = isSignedIn() ? (accountState.profile.initials || accountState.profile.display_name || "Account") : "Sign In";
      accountBtn.setAttribute("aria-label", isSignedIn() ? "Open My PassagePath" : "Sign in to PassagePath");
      accountBtn.title = isSignedIn() ? "Open My PassagePath" : "Sign in to PassagePath";
    }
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

  const PREFERRED_VOICES = ["Christopher", "Emma", "Aria", "Jenny", "Guy", "Ana", "Eric", "Michelle", "Roger", "Steffan"];
  const voiceKey = "passagePathVoice";

  function availableVoices() {
    if (!("speechSynthesis" in window)) return [];
    const voices = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
    const preferred = [];
    PREFERRED_VOICES.forEach((name) => {
      const match = voices.find((v) => v.name.toLowerCase().includes(name.toLowerCase()) && !preferred.includes(v));
      if (match) preferred.push(match);
    });
    const microsoft = voices.filter((v) => /microsoft/i.test(v.name) && !preferred.includes(v));
    const rest = voices.filter((v) => !preferred.includes(v) && !microsoft.includes(v));
    return [...preferred, ...microsoft, ...rest];
  }

  function selectedVoice() {
    const voices = availableVoices();
    if (!voices.length) return null;
    const saved = localStorage.getItem(voiceKey);
    return voices.find((v) => v.name === saved) || voices[0];
  }

  function voicePickerHtml() {
    const voices = availableVoices();
    if (!voices.length) return "";
    const current = selectedVoice();
    const options = voices.slice(0, 12).map((v) => {
      const short = v.name.replace(/^Microsoft\s+/i, "").replace(/\s*-\s*English.*$/i, "").trim();
      return `<option value="${escapeHtml(v.name)}" ${current && v.name === current.name ? "selected" : ""}>${escapeHtml(short)}</option>`;
    }).join("");
    const speed = localStorage.getItem("passagePathSpeed") || "slow";
    return `<label class="voice-picker"><span>Reader</span><select data-voice-picker aria-label="Choose your reader voice">${options}</select></label><label class="voice-picker"><span>Speed</span><select data-speed-picker aria-label="Choose reading speed"><option value="slow" ${speed === "slow" ? "selected" : ""}>Slow</option><option value="normal" ${speed === "normal" ? "selected" : ""}>Normal</option></select></label>`;
  }

  function cleanSpeechText(text) {
    return String(text || "")
      // End-mark blank glued to a word ("playground___"): drop it, say the sentence.
      .replace(/([A-Za-z])_{2,}(?=[\s.!?,;:]|$)/g, "$1")
      // Standalone sentence blank ("The cat ___ on the mat."): "blank", once.
      .replace(/(^|[\s"\u201c(])_+(?=[\s"\u201d.,!?;:) ]|$)/g, "$1 blank ")
      // Any remaining letter+underscore pattern token ("m_t", "_s", "tagg___")
      // is a word pattern, never "m blank t": say "the word" as a safety net.
      // (Spelling completion items are handled properly in questionSpeechText.)
      .replace(/(^|[^A-Za-z'])_*[A-Za-z][A-Za-z']*_+[A-Za-z']*(?![A-Za-z'])/g, "$1 the word ")
      .replace(/(^|[^A-Za-z'])_+[A-Za-z][A-Za-z']*(?![A-Za-z'])/g, "$1 the word ")
      .replace(/_+/g, " ")
      .replace(/\//g, " or ")
      .replace(/[*#~^=<>\[\]{}|\\`]/g, " ")
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
      .replace(/([.!?,;:])\1+/g, "$1")
      .replace(/\s+([.!?,;:])/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  const GRADE_RATES = { 1: 0.72, 2: 0.78, 3: 0.84, 4: 0.88, 5: 0.92 };
  function speechRate(extra = 0) {
    const base = GRADE_RATES[state.grade] || 0.88;
    const normal = localStorage.getItem("passagePathSpeed") === "normal";
    return Math.min(1, Math.max(0.6, base + (normal ? 0.15 : 0) + extra));
  }
  let speechQueueToken = 0;
  let speechPauseTimer = null;

  function speak(text, options = {}) {
    if (!("speechSynthesis" in window)) {
      showToast("Read-aloud is not available in this browser.");
      return;
    }
    const segments = (Array.isArray(text) ? text : [text])
      .flatMap((part) => {
        const cleaned = cleanSpeechText(part);
        // Split long passages into sentences: some browsers cut off a
        // single very long utterance part-way through.
        return cleaned.length > 180
          ? (cleaned.match(/[^.!?]+[.!?]+/g) || [cleaned]).map((part) => part.trim()).filter(Boolean)
          : [cleaned];
      })
      .filter(Boolean);
    if (!segments.length) return;
    const token = ++speechQueueToken;
    window.speechSynthesis.cancel();
    if (speechPauseTimer) clearTimeout(speechPauseTimer);
    const voice = selectedVoice();
    const pauseMs = state.grade <= 1 ? 650 : state.grade === 2 ? 550 : 400;
    let index = 0;
    const speakNext = () => {
      if (token !== speechQueueToken) return;
      if (index >= segments.length) { setAudioActive(false); return; }
      const utterance = new SpeechSynthesisUtterance(segments[index]);
      if (voice) { utterance.voice = voice; utterance.lang = voice.lang; } else utterance.lang = "en-US";
      utterance.rate = options.rate || speechRate(options.rateExtra || 0);
      utterance.pitch = options.pitch || 1;
      index += 1;
      utterance.onend = () => { speechPauseTimer = setTimeout(speakNext, pauseMs); };
      utterance.onerror = () => {
        if (token !== speechQueueToken) return;
        if (index >= segments.length) setAudioActive(false);
        else speechPauseTimer = setTimeout(speakNext, pauseMs);
      };
      activeUtterance = utterance;
      window.speechSynthesis.speak(utterance);
    };
    setAudioActive(true);
    if (!options.quiet) showToast("Reading aloud");
    speakNext();
  }

  const PRAISE = ["Perfect!", "Well done!", "Excellent!", "Great job!", "Wonderful!", "You got it!"];
  const ENCOURAGE = ["Try again.", "Sorry, not quite. Try again.", "Good try. Have another go.", "Almost. Try once more."];

  function speakFeedback(correct) {
    const lines = correct ? PRAISE : ENCOURAGE;
    const line = lines[Math.floor(Math.random() * lines.length)];
    speak(line, { quiet: true, rateExtra: 0.12, pitch: correct ? 1.15 : 0.95 });
  }

  // A missing-letter completion pattern is a token mixing letters and
  // underscores ("m_t", "_s", "tagg___", "perspe__ive"). A standalone "___"
  // is a sentence blank, not a pattern.
  function missingLetterPattern(question) {
    const text = `${question.excerpt || ""} ${question.stem || ""}`;
    for (const token of text.split(/\s+/)) {
      const core = token.replace(/^[^A-Za-z_']+|[^A-Za-z_']+$/g, "");
      if (core.includes("_") && /[A-Za-z]_|_[A-Za-z]/.test(core)) return core;
    }
    return "";
  }

  function completionSentence(question, wholeWord) {
    // Prefer a real sentence with a standalone blank (stem first, then the
    // excerpt sentence before "Word pattern:"), with the whole word put back.
    const candidates = [
      ...((question.stem || "").match(/[^.?!]+[.?!]+/g) || [question.stem || ""]),
      (question.excerpt || "").split(/Word pattern:/i)[0].trim(),
    ];
    for (const candidate of candidates) {
      if (/word pattern/i.test(candidate)) continue;
      if (/(^|\s)___+(\s|[.,!?;:]|$)/.test(candidate)) {
        return candidate.trim().replace(/___+/g, wholeWord).replace(/\s+([.,!?;:])/g, "$1");
      }
    }
    return "";
  }

  function spellingSpeechText(question) {
    const pattern = missingLetterPattern(question);
    if (pattern) {
      // Whole word: target_word is authoritative (present on every spelling
      // item in the shipped data); fall back to pattern + correct choice.
      const correct = String(question.choices?.[question.correct_choice] || "");
      const wholeWord = String(question.target_word || "").trim()
        || (/^[A-Za-z']+$/.test(correct) ? pattern.replace(/_+/, correct) : "");
      const instruction = correct.length > 1
        ? "Which letters complete the word?"
        : "Which letter completes the word?";
      if (!wholeWord) {
        const sentence = completionSentence(question, "blank");
        return ["Listen carefully.", sentence, instruction].filter(Boolean);
      }
      const sentence = completionSentence(question, wholeWord);
      const gloss = (question.excerpt || "").match(/\(([^)]+)\)\s*$/)?.[1];
      // Abbreviations (Rd., wt., vs.) are read unpredictably on their own:
      // hear them inside their sentence only.
      if (/\.$/.test(wholeWord) && sentence) {
        return ["Listen to the sentence.", sentence, "Which letter completes the abbreviation?"];
      }
      // Hear the whole word, then the word in its sentence (or its meaning
      // clue), then the task, then the word again. The pattern itself and
      // the letter choices are never read aloud.
      return [
        "Listen to the word.",
        wholeWord,
        sentence || (gloss ? `It means: ${gloss}.` : ""),
        instruction,
        wholeWord,
      ].filter(Boolean);
    }
    // Other spelling items: read the sentence/instruction (a standalone
    // blank is spoken once, by cleanSpeechText) but never the choices:
    // misspellings read aloud either sound like the correct word (giving
    // the answer away) or sound like nonsense. Same rule as audio_prompt.
    const parts = [];
    if (question.excerpt) parts.push(question.excerpt);
    if (question.stem) parts.push(question.stem);
    parts.push("Look at the choices. Tap the correctly spelled word.");
    return parts;
  }

  function questionSpeechText(question) {
    // Listen-and-spell: target word spoken only (audio_prompt, never displayed);
    // choices not read, as misspellings sound the same. Slow, with pauses.
    if (question.audio_prompt) {
      return question.audio_prompt.split(/\.\.\.|\./).map((part) => part.trim()).filter(Boolean);
    }
    if (question.category === "spelling") {
      return spellingSpeechText(question);
    }
    const parts = [];
    if (question.excerpt) parts.push(question.excerpt);
    parts.push(question.stem);
    if (question.choices_not_read_aloud || question.listen_safe === false) {
      parts.push("Look at the choices. Tap the best answer.");
      return parts;
    }
    const letters = ["A", "B", "C", "D"].filter((letter) => question.choices?.[letter]);
    if (letters.length) {
      parts.push("Now listen to the choices.");
      // No A/B/C/D spoken; pause between choices. Punctuation-only choices
      // (end-mark items) are named, as TTS would otherwise swallow them.
      const PUNCT_NAMES = { "!": "exclamation mark", "?": "question mark", ".": "period", ",": "comma", ";": "semicolon" };
      letters.forEach((letter) => {
        const choice = String(question.choices[letter]).trim();
        parts.push(PUNCT_NAMES[choice] || choice);
      });
    }
    return parts;
  }

  function stopSpeech(announce = false) {
    speechQueueToken += 1;
    if (speechPauseTimer) clearTimeout(speechPauseTimer);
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
    const screenName = state.view === "practice" ? "practice" : state.view === "selection" ? "selection" : state.view === "info" ? "info" : state.view === "intro" ? "intro" : "home";
    const direction = options.direction || (lastScreenName && lastScreenName !== screenName ? "push" : "fade");
    const screenHtml = screenName === "practice"
      ? renderPracticeShell()
      : screenName === "selection"
        ? renderSelectionShell()
        : screenName === "info"
          ? renderInfoScreen()
          : screenName === "intro"
            ? renderIntro()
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



  // Loader group for a syllabus+track; a change means the lazy data set on
  // this page is wrong, so we save state and reload (intro skipped once).
  function loadedGroupFor(syllabus, track) {
    if (syllabus === "into" || syllabus === "obelas") return track === "skills" ? "skills" : track;
    return (track === "grammar" || track === "spelling") ? "gs" : (track === "skills" ? "skills" : "selections");
  }
  function loadedDataMatches() {
    if (!window.PP_LOADED) return true;
    return (window.PP_LOADED.syllabus || "myview") === state.syllabus
      && window.PP_LOADED.grade === state.grade
      && window.PP_LOADED.group === loadedGroupFor(state.syllabus, state.track);
  }

  function reloadWithoutIntro() {
    try { sessionStorage.setItem("passagePathSkipIntroOnce", "1"); } catch (e) { /* see showIntroOnOpen */ }
    window.location.reload();
  }

  function stopCinema() {
    if (cinemaTimer) { clearTimeout(cinemaTimer); cinemaTimer = null; }
    const video = document.querySelector(".cinema-video");
    if (video) { try { video.pause(); } catch (e) { /* already stopped */ } }
  }

  function endCinema() {
    stopCinema();
    stopSpeech(false);
    cinemaStage = "done";
    if (!state.filmSeen) { state.filmSeen = true; saveState(); }
    if (state.view === "intro") render({ direction: "fade" });
  }

  function loadIntroFilm(done) {
    if (window.PP_INTRO_FILM) { done(); return; }
    const script = document.createElement("script");
    script.src = "data/intro-film.js?v=v136";
    script.onload = done;
    script.onerror = () => { showToast("Intro film could not load"); endCinema(); };
    document.body.appendChild(script);
  }

  function playCinema() {
    cinemaStage = "playing";
    render({ direction: "fade" });
    loadIntroFilm(() => {
      if (cinemaStage !== "playing") return;
      const video = document.querySelector(".cinema-video");
      if (!video) return;
      video.src = window.PP_INTRO_FILM;
      video.onended = endCinema;
      video.onerror = endCinema;
      const promise = video.play();
      if (promise) promise.catch(() => { /* tap Skip or Replay if a phone blocks playback */ });
      if (cinemaTimer) clearTimeout(cinemaTimer);
      cinemaTimer = setTimeout(endCinema, 13000);
    });
  }

  function renderCinema() {
    if (cinemaStage === "done") return "";
    const playing = cinemaStage === "playing";
    return `
      <div class="cinema cinema-kid${playing ? " playing" : ""}" role="dialog" aria-label="PassagePath intro film">
        ${playing
          ? `<video class="cinema-video" playsinline preload="auto" aria-label="A young reader opens a glowing book, taps Vocabulary and First Read, climbs the grade steps, and smiles on the stone path"></video>`
          : `<div class="cinema-poster-img" aria-hidden="true"></div>
        <div class="cinema-title">Passage<span>Path</span></div>
        <button class="cinema-play" type="button" data-action="cinema-play">▶&nbsp; Tap to begin</button>
        <p class="cinema-sound">🔊 Sound on — music &amp; welcome voice</p>`}
        <button class="cinema-skip" type="button" data-action="cinema-skip">Skip intro →</button>
      </div>`;
  }

  function renderIntro() {
    const tracks = [
      { id: "selections", cls: "reading", icon: "📖", title: "Reading Passages", meta: "Weekly selections · Vocabulary → First Read → Close Read",
        sample: "Mina found a small key under the mat. She smiled and ran to the door.", q: "Where did Mina find the key?", choices: ["Under the mat", "In a tree", "On a boat"], answer: 0 },
      { id: "skills", cls: "skills", icon: "🧭", title: "Reading Skills", meta: "Main idea, inference, evidence & more — level by level",
        sample: "Bees visit flowers. They carry pollen from flower to flower, helping new plants grow.", q: "What is the main idea?", choices: ["Bees help plants grow", "Bees sleep all day", "Flowers are boats"], answer: 0 },
      { id: "grammar", cls: "grammar", icon: "🧩", title: "Grammar", meta: "Apply the week's lesson in new sentences",
        sample: "The happy dog runs in the park.", q: "Which word names an animal?", choices: ["happy", "dog", "runs"], answer: 1 },
      { id: "spelling", cls: "spelling", icon: "🔤", title: "Spelling", meta: "Exact book words · listen, choose, master",
        sample: "Listen to the word in your head: mat.", q: "Which choice spells the word correctly?", choices: ["matt", "mat", "nat"], answer: 1 },
    ];
    if (isLessonSyllabus()) {
      tracks[0].meta = "Lessons · Vocabulary → First Read → Close Read";
      tracks[1].meta = "One skill at a time — level by level";
      tracks[2].meta = isObelas() ? "Lesson grammar topics, applied in new sentences" : "Grammar by topic, applied in new sentences";
      tracks[3].meta = isObelas() ? "Lesson spelling patterns · listen, choose, master" : "Exact weekly word lists · listen, choose, master";
    }
    const preview = tracks.find((t) => t.id === introPreviewTrack);
    const step2 = introGradeChosen, step3 = Boolean(preview);
    return `
      ${renderCinema()}
      <section class="intro-shell">
        <div class="intro-logo">Passage<span>Path</span></div>
        <button class="intro-voice" type="button" data-action="cinema-replay">🎬 Replay intro film</button>
        <p class="intro-tag">Reading • Skills • Grammar • Spelling — one path, step by step.</p>
        <p class="intro-story">A travelling word, building stone by stone. Mistakes mended with gold.</p>
        <div class="intro-path" aria-label="Your progress">
          <span class="intro-node lit">1<small>Syllabus</small></span><i class="lit"></i>
          <span class="intro-node${step2 ? " lit" : ""}">2<small>Grade</small></span><i class="${step2 ? "lit" : ""}"></i>
          <span class="intro-node${step3 ? " lit" : ""}">3<small>Track</small></span>
        </div>
        <button class="intro-voice" type="button" data-action="intro-voice">🔊 Listen — Choose your path</button>

        <h2 class="intro-step">1 · Choose your syllabus</h2>
        <div class="intro-flip-wrap"><span class="intro-word" aria-hidden="true">word ✦</span>
        <button class="intro-card intro-myview${state.syllabus === "myview" ? " selected" : ""}" type="button" data-action="intro-syllabus" data-syllabus="myview" aria-pressed="${state.syllabus === "myview"}">
          <span class="intro-badge">LIVE</span><b>Savvas myView Literacy</b>
          <small>Grades 1–5 · weekly selections, skills, grammar &amp; spelling · tap to flip</small>
        </button></div>
        <button class="intro-card intro-into${isInto() ? " selected" : ""}" type="button" data-action="intro-syllabus" data-syllabus="into" aria-pressed="${isInto()}">
          <span class="intro-badge">LIVE · GRADES 1–6</span><b>HMH Into Reading</b>
          <small>Grades 1–6 live · reading, skills, grammar &amp; spelling · video lessons included</small>
        </button>
        <button class="intro-card intro-obelas${isObelas() ? " selected" : ""}" type="button" data-action="intro-syllabus" data-syllabus="obelas" aria-pressed="${isObelas()}">
          <span class="intro-badge">LIVE · GRADES 1–2</span><b>Obelas</b>
          <small>Grades 1–2 live · reading, skills, grammar &amp; spelling</small>
        </button>

        <h2 class="intro-step">2 · Choose your grade</h2>
        <div class="intro-grades" role="group" aria-label="Choose grade">
          ${gradesForSyllabus().map((grade) => {
            const soon = false;
            return `
            <button class="intro-grade intro-stone intro-g${grade}${grade === state.grade && introGradeChosen && !soon ? " selected" : ""}${soon ? " intro-grade-soon" : ""}" type="button"
              data-action="${soon ? "intro-soon" : "intro-grade"}" data-grade="${grade}" data-name="${syllabusLabel()} Grade ${grade}" aria-pressed="${grade === state.grade && introGradeChosen && !soon}">G${grade}${soon ? "<small>SOON</small>" : ""}</button>`;
          }).join("")}
        </div>
        <div class="intro-stones" aria-hidden="true">${gradesForSyllabus().map((g)=>`<span class="${introGradeChosen && g <= state.grade ? "built intro-g"+g : ""}"></span>`).join("")}</div>

        <h2 class="intro-step">3 · Tap a track to preview it</h2>
        <div class="intro-tracks">
          ${tracks.map((track) => `
            <button class="intro-track intro-${track.cls}${preview && preview.id === track.id ? " selected" : ""}" type="button" data-action="intro-preview" data-track="${track.id}" aria-pressed="${Boolean(preview && preview.id === track.id)}">
              <span class="intro-ico" aria-hidden="true">${track.icon}</span>
              <b>${track.title}${track.soon ? ' <span class="intro-badge">SOON</span>' : ""}</b><small>${track.meta}</small>
            </button>`).join("")}
        </div>
        ${preview ? `
        <div class="intro-sample intro-${preview.cls}-soft" aria-live="polite">
          <p class="intro-sample-kicker">Sample · Grade ${state.grade} · ${preview.title}</p>
          <p class="intro-sample-text">${preview.sample}</p>
          <p class="intro-sample-q">${preview.q}</p>
          <div class="intro-sample-choices">
            ${preview.choices.map((c, i) => `<button type="button" data-action="intro-sample" data-index="${i}" class="${introSampleAnswered === String(i) ? (i === preview.answer ? "right" : "wrong") : ""}">${c}</button>`).join("")}
          </div>
          ${introSampleAnswered !== "" ? `<p class="intro-sample-feedback">${Number(introSampleAnswered) === preview.answer ? "⭐ Well done! That is how it feels." : "Good try — tap the green idea and try again."}</p>` : ""}
          ${preview.soon
            ? `<button class="intro-start" type="button" data-action="intro-soon" data-name="${syllabusLabel()} ${preview.title}">${preview.title} — Coming Soon</button>`
            : `<button class="intro-start" type="button" data-action="intro-track" data-track="${preview.id}">Start ${preview.title} →</button>`}
        </div>` : `<p class="intro-chosen">Your path: ${syllabusLabel()} → Grade ${state.grade} → tap a track to preview a sample.</p>`}
        ${renderSecondaryFooter()}
      </section>
    `;
  }

  function renderDashboard() {
    const skillStats = gradeSkillStats(state.grade);
    const selectionGradeStatsValue = gradeSelectionStats(state.grade);
    const usingSkills = state.track === "skills" && !isLessonSyllabus();
    const stats = usingSkills ? skillStats : selectionGradeStatsValue;
    const currentPercent = usingSkills ? percent(skillStats.answered, skillStats.total) : selectionCompletionPercent(state.grade);
    const unitLabel = usingSkills || state.track === "skills" ? "skills" : isLessonSyllabus() ? "lessons" : state.track === "grammar" || state.track === "spelling" ? "lessons" : "selections";
    return `
      <section class="dashboard-shell app-home grade-${state.grade}">
        <section class="hero-band app-home-summary">
          <div class="hero-copy">
            <span class="kicker">${syllabusLabel()} · Grade ${state.grade} Reading Studio</span>
            <h2>PassagePath</h2>
            <p>Reading, Grammar and Spelling Assessments</p>
          </div>
          <div class="hero-meter" aria-label="${currentPercent}% complete">
            <div class="meter-ring" style="--value: ${currentPercent}">
              <strong>${currentPercent}%</strong>
              <span>Complete</span>
            </div>
            <div class="hero-stats">
              <span><strong>${usingSkills ? skillStats.skillCount : selectionGradeStatsValue.selectionCount}</strong> ${unitLabel}</span>
              <span><strong>${stats.answered}</strong> answered</span>
              <span><strong>${formatNumber(stats.total)}</strong> questions</span>
            </div>
          </div>
        </section>

        <section class="grade-band app-picker-band" aria-label="Grade">
          <div>
            <div class="section-label">Current Grade</div>
            <button class="grade-chip grade-${state.grade}" type="button" data-action="grade-sheet">Grade ${state.grade}<span aria-hidden="true"></span></button>
            <button class="intro-change-path" type="button" data-action="intro-home">Syllabus · Grade · Track</button>
          </div>
          <div class="grade-list" role="group" aria-label="Choose grade">
            ${gradesForSyllabus().map((grade) => renderGradeButton(grade)).join("")}
          </div>
        </section>

        <nav class="track-tabs app-segmented" aria-label="Reading assessment tracks">
          <button class="track-tab skills ${state.track === "skills" ? "active" : ""}" type="button" data-action="track" data-track="skills">
            <span class="tab-mark skills-mark" aria-hidden="true">RS</span>
            <span>Reading Skills</span>
          </button>
          <button class="track-tab selections ${state.track === "selections" ? "active" : ""}" type="button" data-action="track" data-track="selections">
            <span class="tab-mark selections-mark" aria-hidden="true">SL</span>
            <span>Reading Selections</span>
          </button>
          ${true ? `
          <button class="track-tab grammar ${state.track === "grammar" ? "active" : ""}" type="button" data-action="track" data-track="grammar">
            <span class="tab-mark grammar-mark" aria-hidden="true">GR</span>
            <span>Grammar</span>
          </button>
          <button class="track-tab spelling ${state.track === "spelling" ? "active" : ""}" type="button" data-action="track" data-track="spelling">
            <span class="tab-mark spelling-mark" aria-hidden="true">SP</span>
            <span>Spelling</span>
          </button>` : ""}
        </nav>

        <section class="dashboard-grid app-tab-panel">
          ${state.track === "skills" && !isLessonSyllabus() ? renderSkillsDashboard(skillStats, currentPercent) : renderSelectionsDashboard()}
        </section>

        ${renderSecondaryFooter()}
      </section>
    `;
  }

  function renderGradeButton(grade) {
    const active = grade === state.grade ? " active" : "";
    const soon = !gradesForSyllabus().includes(grade);
    return `
      <button class="grade-button grade-${grade}${active}${soon ? " grade-soon" : ""}" type="button" data-action="${soon ? "intro-soon" : "grade"}" data-grade="${grade}" data-name="${syllabusLabel()} Grade ${grade}">
        <strong>G${grade}</strong>
        <span>${soon ? "Soon" : "Live"}</span>
      </button>
    `;
  }

  function renderIntoSkillsComingSoon() {
    return `
      <article class="selection-hero app-feature-card">
        <div class="module-topline">
          <span class="module-code blue">RS</span>
          <span class="status-pill soft">Coming Soon</span>
        </div>
        <h3>${syllabusLabel()} · Grade ${state.grade} Reading Skills</h3>
        <p>Reading Skills for ${syllabusLabel()} is being built skill by skill. Reading Passages, Grammar and Spelling are live now.</p>
        <button class="module-action primary" type="button" data-action="track" data-track="selections">Open Reading Passages</button>
      </article>
      <div class="selection-grid">
        ${skillCards.map((card) => renderComingCard({ ...card, status: "Coming Soon" })).join("")}
      </div>
    `;
  }

  function renderIntoSpellingComingSoon() {
    return `
      <article class="selection-hero app-feature-card">
        <div class="module-topline">
          <span class="module-code amber">SP</span>
          <span class="status-pill soft">Coming Soon</span>
        </div>
        <h3>Into Reading · Grade ${state.grade} ${state.track === "grammar" ? "Grammar" : "Spelling"}</h3>
        <p>Grade ${state.grade} ${state.track} lessons are being built. Reading Passages for Grade ${state.grade} are live now.</p>
        <button class="module-action primary" type="button" data-action="track" data-track="selections">Open Reading Passages</button>
      </article>
    `;
  }

  function renderSkillsDashboard(stats, currentPercent) {
    const gradeSkills = skillsForGrade(state.grade);
    const currentSkill = currentSkillPackage();
    const currentStats = skillStats(currentSkill);
    const currentSkillPercent = percent(currentStats.answered, currentStats.total);

    if (!gradeSkills.length) {
      return `
        <article class="selection-hero app-feature-card">
          <div class="module-topline">
            <span class="module-code blue">RS</span>
            <span class="status-pill soft">Planned</span>
          </div>
          <h3>Grade ${state.grade} Reading Skills</h3>
          <p>Skill-by-skill practice for this grade will be added soon.</p>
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
          <span class="module-code teal">RS</span>
          <span class="status-pill ready">Ready</span>
        </div>
        <h3>Grade ${state.grade} Reading Skills</h3>
        <p>${gradeSkills.length} skill paths with original English excerpts, leveled questions, answer keys, and text evidence.</p>
        <div class="module-metrics">
          <span>${gradeSkills.length} skills</span>
          <span>${currentSkill?.level_count || currentSkillLevels().length} levels each</span>
          <span>${formatNumber(stats.total)} questions</span>
        </div>
        <div class="progress-track" aria-label="${currentPercent}% complete">
          <span style="width: ${currentPercent}%"></span>
        </div>
        <button class="module-action primary" type="button" data-action="open-skill" data-skill="${escapeHtml(currentSkill?.skill_id || "")}">Continue Current Skill</button>
      </article>

      <div class="selection-grid native-selection-grid">
        ${gradeSkills.map((skill, index) => renderSkillCard(skill, index)).join("")}
      </div>

      <aside class="map-panel app-feature-card">
        <div class="map-title">
          <span class="module-code green">${escapeHtml(currentSkill?.code || "RS")}</span>
          <div>
            <h3>${escapeHtml(currentSkill?.skill || "Reading Skills")} Map</h3>
            <p>${currentStats.answered}/${currentStats.total} questions answered</p>
          </div>
        </div>
        <div class="progress-track" aria-label="${currentSkillPercent}% complete"><span style="width: ${currentSkillPercent}%"></span></div>
        <div class="level-ribbon">
          ${currentSkillLevels().map((unit) => renderRibbonLevel(unit.level)).join("")}
        </div>
      </aside>
    `;
  }

  function renderSkillCard(skill, index) {
    const stats = skillStats(skill);
    const currentPercent = percent(stats.answered, stats.total);
    const tones = ["teal", "blue", "amber", "rose", "green"];
    const status = stats.answered ? "Continue" : "Ready";
    return `
      <article class="mini-card clickable skill-app-card" role="button" tabindex="0" data-action="open-skill" data-skill="${escapeHtml(skill.skill_id)}">
        <span class="module-code ${tones[index % tones.length]}">${escapeHtml(skill.code || "RS")}</span>
        <div class="selection-card-copy">
          <p class="unit-week">Grade ${skill.grade} - Reading Skill</p>
          <h3>${escapeHtml(skill.skill)}</h3>
          <p>${escapeHtml(skill.description || "Leveled reading skill practice")}</p>
          <p class="access-line">Levels 1-3 Free - Levels 4-10 Premium</p>
          <div class="selection-progress-row">
            <div class="card-progress" aria-label="${currentPercent}% complete"><span style="width: ${currentPercent}%"></span></div>
            <span>${stats.answered}/${stats.total}</span>
          </div>
        </div>
        <span class="status-pill ${status === "Ready" ? "ready" : "soft"}">${status}</span>
      </article>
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
          <span class="status-pill ${selection ? "ready" : "planned"}">${selection ? "Ready" : "Planned"}</span>
        </div>
        <h3>Grade ${state.grade} ${state.track === "grammar" ? "Grammar" : state.track === "spelling" ? "Spelling" : state.track === "skills" ? "Reading Skills" : "Selection"} Assessments</h3>
        <p>${selection ? (isLessonSyllabus()
          ? state.track === "skills" ? `${syllabusLabel()} reading skills, one skill at a time, with original texts, leveled practice and standardized tests.`
            : state.track === "grammar" ? `${syllabusLabel()} grammar lessons by topic, with leveled practice and standardized tests.`
            : state.track === "spelling" ? (isObelas() ? "Obelas spelling lessons from each lesson's spelling pattern, with leveled practice and standardized tests." : "HMH Into Reading spelling lessons from the exact word lists, with leveled practice and standardized tests.")
            : `${syllabusLabel()} reading lessons, one lesson for each text, with leveled practice and standardized tests.`
          : `${escapeHtml(selection.curriculum)} selections by unit and week, with leveled practice and standardized tests.`) : "Publisher stories, paired passages, vocabulary, and spelling-linked reading checks."}</p>
        ${selection ? `
          <div class="module-metrics">
            <span>${gradeSelections.length} ${state.track === "skills" ? "skills" : isLessonSyllabus() || state.track === "grammar" || state.track === "spelling" ? "lessons" : "selections"}</span>
            <span>${formatNumber(stats.total)} questions</span>
            <span>${stats.answered}/${stats.total} answered</span>
          </div>
          <button class="module-action primary" type="button" data-action="open-selection" data-selection="${escapeHtml(selection.selection_id)}">Continue Current ${state.track === "skills" ? "Skill" : "Selection"}</button>
        ` : ""}
      </article>

      <div class="selection-grid native-selection-grid">
        ${gradeSelections.length || (isInto() && state.track === "selections")
          ? renderSelectionCardsWithComing(gradeSelections)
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

  function selectionPlaceLabel(selection) {
    if (selection.track === "skills") return selection.skill || selection.title;
    if (selection.syllabus === "obelas") return `Unit ${selection.unit} · Lesson ${selection.lesson || selection.week || ""}`.trim();
    if (selection.syllabus === "into") {
      if (selection.lesson_number) return `Lesson ${selection.lesson_number} · Module ${selection.module || ""}`.trim();
      if (selection.track === "grammar") return selection.topic ? `Grammar Lesson · ${selection.topic}` : "Grammar Lesson";
      return `Module ${selection.module} · Lesson${selection.lesson ? ` ${selection.lesson}` : ""}`;
    }
    return `Unit ${selection.unit} - Week ${selection.week}`;
  }
  function selectionCodeLabel(selection) {
    if (selection.track === "skills") return "RS";
    if (selection.syllabus === "obelas") return `U${selection.unit}·L${selection.lesson || selection.week || 1}`;
    if (selection.syllabus === "into") {
      if (selection.lesson_number) return `L${selection.lesson_number}`;
      if (selection.track === "grammar") return "GR";
      return `M${selection.module}·L${selection.lesson || 1}`;
    }
    return `W${selection.week}`;
  }
  function renderSelectionCardsWithComing(gradeSelections) {
    if (!isInto() || state.track !== "selections") {
      return gradeSelections.map((entry, index) => renderSelectionCard(entry, index)).join("");
    }
    // Live sets in module/week order, Coming Soon cards in their true places.
    const items = [
      ...gradeSelections.map((entry) => ({ sort: (entry.module || 0) * 10 + (entry.week || 0), html: null, entry })),
      ...(state.grade === 5 ? INTO_COMING_READING_G5 : state.grade === 3 ? INTO_COMING_READING_G3 : state.grade === 2 ? INTO_COMING_READING_G2 : state.grade === 1 ? INTO_COMING_READING : []).map((card) => ({ sort: card.module * 10 + (card.week || 0.5), html: renderComingCard({ title: card.title, code: card.code, tone: "teal", status: "Coming Soon", meta: card.meta }), entry: null })),
    ].sort((x, y) => x.sort - y.sort);
    let index = 0;
    return items.map((item) => item.entry ? renderSelectionCard(item.entry, index++) : item.html).join("");
  }

  function renderSelectionCard(selection, index) {
    const stats = selectionStats(selection);
    const currentPercent = percent(stats.answered, stats.total);
    const perLevel = (selection.assessment_levels?.[0]?.questions || []).filter((q) => !q.retired).length || selection.assessment_levels?.[0]?.item_count || 0;
    const tone = index % 3 === 0 ? "teal" : index % 3 === 1 ? "blue" : "amber";
    const status = stats.answered ? "Continue" : "Ready";
    return `
      <article class="mini-card clickable selection-app-card" role="button" tabindex="0" data-action="open-selection" data-selection="${escapeHtml(selection.selection_id)}">
        <span class="module-code ${tone}">${escapeHtml(selectionCodeLabel(selection))}</span>
        <div class="selection-card-copy">
          <p class="unit-week">${escapeHtml(selectionPlaceLabel(selection))}</p>
          <h3>${escapeHtml(selection.title)}</h3>
          <p>${escapeHtml(selection.genre)} - ${perLevel} questions per level</p>
          <p class="access-line">Levels 1-3 Free - Levels 4-10 Premium</p>
          <div class="selection-progress-row">
            <div class="card-progress" aria-label="${currentPercent}% complete"><span style="width: ${currentPercent}%"></span></div>
            <span>${stats.answered}/${stats.total}</span>
          </div>
        </div>
        <span class="status-pill ${status === "Ready" ? "ready" : "soft"}">${status}</span>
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

  function renderInfoLinks(className = "") {
    return infoPageOrder.map((slug) => {
      const page = infoPages[slug];
      const active = state.infoPage === slug ? " active" : "";
      return `<button class="${className}${active}" type="button" data-action="info-page" data-page="${slug}">${escapeHtml(page.title)}</button>`;
    }).join("");
  }

  function renderSecondaryFooter() {
    if (!infoPageOrder.length) return "";
    const compactPages = ["about", "privacy", "terms", "refunds", "contact"].filter((slug) => infoPages[slug]);
    return `
      <footer class="legal-mini-footer" aria-label="PassagePath information">
        ${compactPages.map((slug) => `<button type="button" data-action="info-page" data-page="${slug}">${escapeHtml(infoPages[slug].title.replace(" Policy", "").replace(" & Conditions", ""))}</button>`).join("")}
      </footer>
    `;
  }

  function renderInfoScreen() {
    const page = infoPages[state.infoPage] || infoPages[defaultInfoPage];
    if (!page) return '<div class="empty-state">Information pages are not available.</div>';
    return `
      <section class="info-screen">
        <header class="info-header">
          <button class="back-button" type="button" data-action="info-back">Back</button>
          <div>
            <span class="kicker">${escapeHtml(page.kicker || commercialConfig.APP_NAME || "PassagePath")}</span>
            <h2>${escapeHtml(page.title)}</h2>
            ${page.summary ? `<p>${escapeHtml(page.summary)}</p>` : ""}
          </div>
        </header>
        <article class="info-document">
          ${page.body || ""}
        </article>
        <nav class="info-page-nav" aria-label="Information pages">
          ${renderInfoLinks("info-page-link")}
        </nav>
      </section>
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
            <div class="practice-meta">${escapeHtml(selectionPlaceLabel(selection))} - ${escapeHtml(selection.genre)}</div>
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
              ${selection.essential_question ? `<div><dt>Essential Question</dt><dd>${escapeHtml(selection.essential_question)}</dd></div>` : ""}
              ${selection.weekly_question ? `<div><dt>Weekly Question</dt><dd>${escapeHtml(selection.weekly_question)}</dd></div>` : ""}
              ${selection.reading_skill ? `<div><dt>Reading Skill</dt><dd>${escapeHtml(selection.reading_skill)}</dd></div>` : ""}
              ${selection.reading_strategy ? `<div><dt>Strategy</dt><dd>${escapeHtml(selection.reading_strategy)}</dd></div>` : ""}
              ${selection.topic && selection.track === "grammar" ? `<div><dt>Grammar Topic</dt><dd>${escapeHtml(selection.topic)}</dd></div>` : ""}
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
        <span>${(selection.assessment_levels?.[0]?.questions || []).filter((q) => !q.retired).length || 15} questions each</span>
      </div>
      <div class="level-path">
        ${(selection.assessment_levels || []).map((level) => renderSelectionLevelCard(selection, level)).join("")}
      </div>
    `;
  }

  function renderSelectionLevelCard(selection, level) {
    const stats = selectionLevelStats(selection, level.level);
    const locked = !canAccessSelectionLevel(selection, level.level);
    const complete = stats.total && stats.answered === stats.total;
    const current = stats.answered > 0 && !complete;
    const className = locked ? "locked" : complete ? "complete" : current ? "current" : "available";
    const score = locked ? "Premium" : stats.answered ? `${stats.correct}/${stats.answered} correct` : isFreeLevel(level.level) ? "Free" : "Open";
    const action = locked ? "locked-selection-level" : "start-selection-level";
    return `
      <button class="level-path-card ${className}" type="button" data-action="${action}" data-level="${level.level}">
        <span class="level-number">${level.level}</span>
        <span>
          <strong>${escapeHtml(level.level_name || `Level ${level.level}`)}</strong>
          <small>${escapeHtml(level.difficulty_band || "Practice")} - ${stats.answered}/${stats.total} answered</small>
        </span>
        <em>${locked ? "Locked" : score}</em>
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
          <span>${formatNumber(stats.total)} questions</span>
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
            <p class="practice-kicker">${escapeHtml(selectionPlaceLabel(selection))}</p>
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
              ${renderSelectionPlayerQuestion(selection, questions[state.selectionQuestionIndex], state.selectionQuestionIndex, questions.length, questions)}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderSelectionPlayerQuestion(selection, question, index, total, questions) {
    const saved = selectionItemProgress(question.item_id);
    const submitted = submittedSelectionTests[selection.selection_id];
    const reveal = state.selectionMode !== "standardized" || submitted;
    return `
      <section class="question-block assessment-question-card" data-question-id="${escapeHtml(question.item_id)}">
        <div class="question-title">
          <div class="listen-row"><button class="listen-button" type="button" data-speak-question="${escapeHtml(question.item_id)}">Listen</button>${voicePickerHtml()}</div>
          <div>
            <span class="question-count">Question ${index + 1} of ${total}</span>
            ${categoryTab(question)}
            ${question.illustration_src && (window.GS_ILLUSTRATIONS||window.G1_GS_ILLUSTRATIONS)?.[question.illustration_src] ? `<figure class="question-figure"><img class="question-illustration" src="${(window.GS_ILLUSTRATIONS||window.G1_GS_ILLUSTRATIONS)[question.illustration_src]}" alt="${escapeHtml(question.visual_alt || "")}" loading="lazy">${question.visual_caption ? `<figcaption>${escapeHtml(question.visual_caption)}</figcaption>` : ""}</figure>` : ""}
            ${question.excerpt ? `<p class="question-excerpt">${richText(question.excerpt)}</p>` : ""}
            <p>${richText(question.stem)}</p>
          </div>
        </div>
        <div class="choice-list">${renderChoiceButtons(question, saved, "selection-answer", reveal)}</div>
        ${questions ? renderSelectionActionBar(questions) : ""}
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
      <div class="question-action-bar">
        <button class="nav-button" type="button" data-action="selection-prev-question" ${state.selectionQuestionIndex === 0 ? "disabled" : ""}>Previous</button>
        <span>${questions.filter((entry) => selectionItemProgress(entry.item_id)).length}/${questions.length} answered</span>
        <button class="nav-button primary" type="button" data-action="${isLast ? "review-before-finish" : "selection-next-question"}">
          ${isLast ? "Review Answers" : "Next Question"}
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
    return currentSkillLevels()
      .map((unit) => {
        const stats = levelStats(unit.level);
        const active = unit.level === state.level ? " active" : "";
        const unlocked = isLevelUnlocked(unit.level);
        const locked = unlocked ? "" : " locked";
        const complete = stats.total && stats.answered === stats.total ? " complete" : "";
        const badgeClass = unit.level <= 3 || unlocked ? "free" : "locked";
        const badgeText = unit.level === 11 ? "Test" : unit.level <= 3 ? "Free" : unlocked ? "Open" : "Locked";
        return `
          <button class="level-card${active}${locked}${complete}" type="button" data-action="level" data-level="${unit.level}">
            <span class="level-number">${unit.level === 11 ? "ST" : unit.level}</span>
            <span>
              <span class="level-title">${unit.level === 11 ? "Standardized Test" : `Level ${unit.level}`}</span>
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
    const skill = currentSkillPackage();
    if (!unit) return '<div class="empty-state">No questions are available for this skill.</div>';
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
            <p class="practice-kicker">${escapeHtml(skill?.skill || "Reading Skill")}</p>
            <h2>${unit.level === 11 ? "Standardized Test" : `Level ${unit.level}`}</h2>
            <div class="practice-meta">${unit.level_name || "Reading Skill Practice"} - Question ${index + 1} of ${items.length}</div>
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
              ${renderSkillPlayerQuestion(item.question, index, items.length, stats)}
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderLockedLevel(unit, stats) {
    const skill = currentSkillPackage();
    return `
      <div class="practice-header">
        <div>
          <p class="practice-kicker">${escapeHtml(skill?.skill || "Reading Skill")}</p>
          <h2>${unit.level === 11 ? "Standardized Test" : `Level ${unit.level}`}</h2>
          <div class="practice-meta">${unit.level_name || "Reading Skill Practice"} - Premium level</div>
        </div>
        <button class="listen-button mobile-level-button" type="button" data-action="skill-level-sheet">Levels</button>
      </div>

      <div class="locked-panel">
        <div class="lock-mark" aria-hidden="true">L${unit.level}</div>
        <h3>Level ${unit.level} is locked</h3>
        <p>Levels 1-3 are free. Levels 4-10 are premium and unlock after a verified PassagePath entitlement.</p>
        <div class="unlock-actions">
          <button class="nav-button primary" type="button" data-action="account-sheet">Sign In</button>
          <button class="nav-button" type="button" data-action="dashboard">Back to Home</button>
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

  function renderSkillPlayerQuestion(question, index, total, stats) {
    const saved = itemProgress(question.item_id);
    return `
      <section class="question-block assessment-question-card" data-question-id="${escapeHtml(question.item_id)}">
        <div class="question-title">
          <div class="listen-row"><button class="listen-button" type="button" data-speak-question="${escapeHtml(question.item_id)}">Listen</button>${voicePickerHtml()}</div>
          <div>
            <span class="question-count">Question ${index + 1} of ${total}</span>
            ${question.illustration_src && (window.GS_ILLUSTRATIONS||window.G1_GS_ILLUSTRATIONS)?.[question.illustration_src] ? `<figure class="question-figure"><img class="question-illustration" src="${(window.GS_ILLUSTRATIONS||window.G1_GS_ILLUSTRATIONS)[question.illustration_src]}" alt="${escapeHtml(question.visual_alt || "")}" loading="lazy">${question.visual_caption ? `<figcaption>${escapeHtml(question.visual_caption)}</figcaption>` : ""}</figure>` : ""}
            ${question.excerpt ? `<p class="question-excerpt">${richText(question.excerpt)}</p>` : ""}
            <p>${richText(question.stem)}</p>
          </div>
        </div>
        <div class="choice-list">${renderChoiceButtons(question, saved, "answer", true)}</div>
        ${stats ? `<div class="question-action-bar">
          <button class="nav-button" type="button" data-action="practice-prev-question" ${index === 0 ? "disabled" : ""}>Previous</button>
          <span>${stats.answered}/${stats.total} answered</span>
          <button class="nav-button primary" type="button" data-action="${index >= total - 1 ? "finish-skill-level" : "practice-next-question"}">${index >= total - 1 ? "Finish Level" : "Next Question"}</button>
        </div>` : ""}
        ${saved ? renderFeedbackPanel(question, saved, "Evidence") : ""}
      </section>
    `;
  }

  function renderChoiceButtons(question, saved, action, reveal) {
    return Object.entries(question.choices || {})
      .sort(([a], [b]) => a.localeCompare(b))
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
            <span>${richText(text)}</span>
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
    const question = skillPackages
      .flatMap((skill) => skillAllQuestions(skill))
      .find((entry) => entry.item_id === itemId);
    if (!question) return;

    progress[itemId] = {
      selected: choice,
      correct: choice === question.correct_choice,
      answered_at: new Date().toISOString(),
    };
    saveState();
    speakFeedback(choice === question.correct_choice);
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
    if (state.selectionMode !== "standardized") speakFeedback(choice === question.correct_choice);
    refreshSelectionQuestion();
  }

  function refreshSkillQuestion() {
    const { items, index, item } = currentSkillItem();
    const slot = document.querySelector("[data-skill-question-slot]");
    if (!slot || !item) {
      render({ direction: "fade" });
      return;
    }
    slot.innerHTML = renderSkillPlayerQuestion(item.question, index, items.length, levelStats(state.level));
  }

  function refreshSelectionQuestion() {
    const selection = currentSelection();
    const questions = currentSelectionQuestions(selection);
    const question = questions[state.selectionQuestionIndex];
    const slot = document.querySelector("[data-selection-question-slot]");
    if (!selection || !question || !slot) {
      render({ direction: "fade" });
      return;
    }
    slot.innerHTML = renderSelectionPlayerQuestion(selection, question, state.selectionQuestionIndex, questions.length, questions);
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
          ${gradesForSyllabus().map((grade) => {
            const available = gradesForSyllabus().includes(grade);
            const status = available ? `${syllabusLabel()} available` : "Coming soon";
            return `
              <button class="sheet-option grade-option grade-${grade} ${grade === state.grade ? "active" : ""}" type="button" data-action="grade" data-grade="${grade}" ${available ? "" : "disabled"}>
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
      title: commercialConfig.APP_NAME || "PassagePath",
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

          <div class="settings-section-title">Support</div>
          <button class="sheet-option" type="button" data-action="info-page" data-page="about">
            <span>About PassagePath</span>
            <small>What the app is and how it works</small>
          </button>
          <button class="sheet-option" type="button" data-action="info-page" data-page="premium">
            <span>Premium Access</span>
            <small>Free levels, premium levels, and purchase model</small>
          </button>
          <button class="sheet-option" type="button" data-action="info-page" data-page="contact">
            <span>Contact & Support</span>
            <small>Help with accounts, purchases, and privacy requests</small>
          </button>

          <div class="settings-section-title">Legal</div>
          <button class="sheet-option" type="button" data-action="info-page" data-page="privacy">
            <span>Privacy Policy</span>
            <small>How information may be collected and used</small>
          </button>
          <button class="sheet-option" type="button" data-action="info-page" data-page="terms">
            <span>Terms & Conditions</span>
            <small>Rules for using PassagePath content</small>
          </button>
          <button class="sheet-option" type="button" data-action="info-page" data-page="refunds">
            <span>Refund Policy</span>
            <small>Digital purchase refund information</small>
          </button>

          <div class="settings-section-title">App</div>
          <button class="sheet-option" type="button" data-action="grade-sheet">
            <span>Change Grade</span>
            <small>Open the grade picker</small>
          </button>
          <button class="sheet-option" type="button" data-action="account-sheet">
            <span>${isSignedIn() ? "My PassagePath" : "Sign In"}</span>
            <small>${isSignedIn() ? "Library, purchases, and sync" : "Save progress and purchases later"}</small>
          </button>
          <button class="sheet-option" type="button" data-action="library-sheet">
            <span>My Library</span>
            <small>View owned PassagePath content</small>
          </button>
          <div class="app-version-card">
            <span>Version</span>
            <strong>${escapeHtml(commercialConfig.APP_VERSION || "Commercial review build")}</strong>
            <small>Business country: ${escapeHtml(commercialConfig.BUSINESS_COUNTRY || "Not configured")}</small>
          </div>

          <div class="danger-zone">
            <button class="sheet-option destructive" type="button" data-action="reset-progress">
              <span>Reset Progress</span>
              <small>Clear saved progress on this device</small>
            </button>
          </div>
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
        <p class="sheet-copy">Levels 1-3 are free. Levels 4-10 are premium and will unlock through your PassagePath account after verified entitlement.</p>
        <div class="unlock-actions">
          <button class="nav-button primary" type="button" data-action="account-sheet">Sign In</button>
          <button class="nav-button" type="button" data-layer-close="sheet">Not Now</button>
        </div>
      `,
    });
  }

  function showAccountSheet() {
    showBottomSheet({
      title: isSignedIn() ? "My PassagePath" : "PassagePath Account",
      body: isSignedIn()
        ? `
          <div class="settings-list">
            <div class="settings-row">
              <span>Name</span>
              <strong>${escapeHtml(accountState.profile.display_name || "PassagePath User")}</strong>
            </div>
            <div class="settings-row">
              <span>Email</span>
              <strong>${escapeHtml(accountState.profile.email || "")}</strong>
            </div>
            <button class="sheet-option" type="button" data-action="library-sheet">
              <span>My Library</span>
              <small>Purchased selections and bundles</small>
            </button>
            <button class="sheet-option" type="button" data-action="sync-account">
              <span>Sync Account</span>
              <small>Refresh entitlements and progress</small>
            </button>
          </div>
        `
        : `
          <p class="sheet-copy">Create a PassagePath account to save progress and keep purchased content available across devices. Levels 1-3 remain free without an account.</p>
          <div class="unlock-actions">
            <button class="nav-button primary" type="button" data-action="auth-setup">Create Free Account</button>
            <button class="nav-button" type="button" data-action="auth-setup">Sign In</button>
          </div>
        `,
    });
  }

  function showLibrarySheet() {
    const owned = accountState.library || [];
    showBottomSheet({
      title: "My Library",
      body: owned.length
        ? `
          <div class="sheet-option-list">
            ${owned.map((product) => `
              <div class="sheet-option active">
                <span>${escapeHtml(product.name || product.product_code)}</span>
                <small>Purchased</small>
              </div>
            `).join("")}
          </div>
        `
        : `
          <p class="sheet-copy">Your purchased PassagePath content will appear here. You can explore every selection and try Levels 1-3 free.</p>
          <button class="nav-button primary" type="button" data-action="track" data-track="selections">Explore Reading Selections</button>
        `,
    });
  }

  function showAuthSetupSheet() {
    showBottomSheet({
      title: "Account Setup Required",
      body: `
        <p class="sheet-copy">The app is ready for Supabase Auth, but the secure Supabase project keys and server functions have not been connected in this GitHub Pages version yet. No payment or premium unlock will be trusted from this browser alone.</p>
        <div class="unlock-actions">
          <button class="nav-button" type="button" data-layer-close="sheet">Continue Free</button>
        </div>
      `,
    });
  }

  function showPurchaseSheet(selection, level) {
    const product = selectionPremiumProduct(selection);
    const paymentProviderLabel = commercialConfig.PAYMENT_PROVIDER || "Not connected yet";
    pendingPurchase = {
      product_code: product.product_code,
      selection_id: selection?.selection_id,
      level,
      started_at: new Date().toISOString(),
    };
    saveState();
    showBottomSheet({
      title: "Unlock Levels 4-10",
      body: `
        <p class="sheet-copy"><strong>${escapeHtml(selection?.title || "This selection")}</strong></p>
        <p class="sheet-copy">Levels 1-3 are free. Levels 4-10 are premium and require verified account entitlement before access is granted.</p>
        <div class="settings-list">
          <div class="settings-row"><span>Product name</span><strong>${escapeHtml(product.name)}</strong></div>
          <div class="settings-row"><span>Included content</span><strong>Levels 4-10</strong></div>
          <div class="settings-row"><span>Total price</span><strong>${escapeHtml(product.price_label)}</strong></div>
          <div class="settings-row"><span>Currency</span><strong>Displayed before purchase</strong></div>
          <div class="settings-row"><span>Purchase type</span><strong>One-time purchase</strong></div>
          <div class="settings-row"><span>Payment provider</span><strong>${escapeHtml(paymentProviderLabel)}</strong></div>
        </div>
        <p class="consent-note">Before real checkout, PassagePath will show the product name, included content, total price, currency, and one-time or recurring nature. By continuing later, you will agree to the <button class="inline-link" type="button" data-action="info-page" data-page="terms">Terms & Conditions</button> and acknowledge the <button class="inline-link" type="button" data-action="info-page" data-page="refunds">Refund Policy</button>.</p>
        <div class="unlock-actions">
          <button class="nav-button primary" type="button" data-action="account-sheet">${isSignedIn() ? "Open My PassagePath" : "Sign In to Restore Access"}</button>
          <button class="nav-button" type="button" data-action="checkout-setup">Payment Setup Status</button>
          <button class="nav-button" type="button" data-action="info-page" data-page="premium">Premium Access Details</button>
        </div>
      `,
    });
  }

  function showCheckoutSetupSheet() {
    showBottomSheet({
      title: "Payment Setup Status",
      body: `
        <p class="sheet-copy">A secure payment provider is not connected in this public app version yet. PassagePath will not unlock premium content until a backend verifies the purchase and creates a trusted entitlement.</p>
        <p class="sheet-copy">Real checkout must show the product name, included content, total price, currency, and whether the purchase is one-time or recurring before payment.</p>
        <p class="consent-note">Checkout will include links to the <button class="inline-link" type="button" data-action="info-page" data-page="terms">Terms & Conditions</button> and <button class="inline-link" type="button" data-action="info-page" data-page="refunds">Refund Policy</button>.</p>
        <div class="unlock-actions">
          <button class="nav-button" type="button" data-layer-close="sheet">Close</button>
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


  function showReviewBeforeFinish() {
    const selection = currentSelection();
    const questions = currentSelectionQuestions(selection);
    const answered = questions.filter((q) => selectionItemProgress(q.item_id)).length;
    const squares = questions.map((q, i) => {
      const done = Boolean(selectionItemProgress(q.item_id));
      const label = CATEGORY_LABELS[q.category] || "";
      return `<button class="review-square ${done ? "answered" : "unanswered"}" type="button" data-action="review-jump" data-index="${i}" aria-label="Question ${i + 1}${label ? ", " + label : ""}, ${done ? "answered" : "not answered"}">${i + 1}</button>`;
    }).join("");
    showBottomSheet({
      title: "Review Your Work",
      body: `
        <p class="sheet-copy">You answered ${answered} of ${questions.length} questions. Green squares are answered, red squares are not answered yet. Tap a square to go to that question.</p>
        <div class="review-grid">${squares}</div>
        <div class="unlock-actions">
          <button class="nav-button" type="button" data-layer-close="sheet">Keep Working</button>
          <button class="nav-button primary" type="button" data-action="finish-selection-assessment">${state.selectionMode === "standardized" ? "Submit Test" : "Finish Level"}</button>
        </div>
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

    const speakQuestionButton = event.target.closest("[data-speak-question]");
    if (speakQuestionButton) {
      const itemId = speakQuestionButton.dataset.speakQuestion;
      const question = [...selections.flatMap((sel) => selectionAllQuestions(sel)),
        ...skillPackages.flatMap((skill) => skillAllQuestions(skill))]
        .find((entry) => entry.item_id === itemId);
      if (question) speak(questionSpeechText(question));
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const action = actionButton.dataset.action;

    if (action === "settings-sheet") {
      showSettingsSheet();
      return;
    }

    if (action === "info-page") {
      openInfoPage(actionButton.dataset.page);
      return;
    }

    if (action === "info-back") {
      backFromInfoPage();
      return;
    }

    if (action === "grade-sheet") {
      closeSheet();
      showGradeSheet();
      return;
    }

    if (action === "account-sheet") {
      closeSheet();
      showAccountSheet();
      return;
    }

    if (action === "library-sheet") {
      closeSheet();
      showLibrarySheet();
      return;
    }

    if (action === "auth-setup") {
      closeSheet();
      showAuthSetupSheet();
      return;
    }

    if (action === "checkout-setup") {
      closeSheet();
      showCheckoutSetupSheet();
      return;
    }

    if (action === "sync-account") {
      showToast("Account sync is ready for Supabase connection");
      return;
    }


    if (action === "cinema-play" || action === "cinema-replay") {
      playCinema();
      return;
    }

    if (action === "cinema-skip") { endCinema(); return; }

    if (action === "intro-home") {
      closeModal(); closeSheet();
      cinemaStage = "done"; // within a session, chooser opens straight away; Replay still available
      state.view = "intro";
      saveState(); stopSpeech(false);
      render({ direction: "pop" });
      return;
    }

    if (action === "intro-voice") {
      speak(["Welcome to PassagePath.", "Choose your syllabus.", "Choose your grade.", "Choose your track.", "One path, step by step."], { quiet: true, rate: 0.72 });
      return;
    }

    if (action === "intro-syllabus") {
      state.syllabus = ["into", "obelas"].includes(actionButton.dataset.syllabus) ? actionButton.dataset.syllabus : "myview";
      if (!gradesForSyllabus().includes(state.grade)) state.grade = isObelas() ? 1 : 5;
      introGradeChosen = false;
      introPreviewTrack = "";
      introSampleAnswered = "";
      saveState();
      render({ direction: "fade" });
      showToast(`${syllabusLabel()} selected`);
      return;
    }

    if (action === "intro-preview") {
      introPreviewTrack = actionButton.dataset.track || "";
      introSampleAnswered = "";
      render({ direction: "fade" });
      return;
    }

    if (action === "intro-sample") {
      introSampleAnswered = actionButton.dataset.index || "";
      render({ direction: "fade" });
      return;
    }

    if (action === "intro-soon") {
      showToast(`${actionButton.dataset.name || "This syllabus"} is coming soon`);
      return;
    }

    if (action === "intro-grade") {
      const grade = Number(actionButton.dataset.grade);
      if (!gradesForSyllabus().includes(grade)) return;
      state.grade = grade;
      introGradeChosen = true;
      introSampleAnswered = "";
      saveState();
      render({ direction: "fade" });
      return;
    }

    if (action === "intro-track") {
      const track = ["selections", "skills", "grammar", "spelling"].includes(actionButton.dataset.track)
        ? actionButton.dataset.track : "selections";
      state.track = track;
      state.introDone = true;
      state.view = "dashboard";
      state.selectionMode = "level";
      state.selectionLevel = 1;
      state.selectionStage = "detail";
      state.selectionQuestionIndex = 0;
      state.level = 1;
      state.passage = 0;
      state.skillQuestionIndex = 0;
      saveState();
      stopSpeech(false);
      if (!loadedDataMatches()) {
        reloadWithoutIntro();
        return;
      }
      if (track === "skills" && !isLessonSyllabus()) {
        state.skillId = firstSkillForGrade(state.grade)?.skill_id || state.skillId;
      } else {
        const first = currentGradeSelections()[0];
        if (first) state.selectionId = first.selection_id;
      }
      saveState();
      render({ direction: "push" });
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
      state.track = ["selections","grammar","spelling"].includes(actionButton.dataset.track) ? actionButton.dataset.track : "skills";
      if (!loadedDataMatches()) { state.view = "dashboard"; saveState(); reloadWithoutIntro(); return; }
      if ((state.track === "grammar" || state.track === "spelling" || (state.track === "skills" && isLessonSyllabus()))) { const first = currentGradeSelections()[0]; if (first) state.selectionId = first.selection_id; }
      if (state.track === "skills" && !isLessonSyllabus()) {
        state.skillId = (skillsForGrade(state.grade).find((skill) => skill.skill_id === state.skillId) || firstSkillForGrade(state.grade))?.skill_id || state.skillId;
      }
      state.view = "dashboard";
      saveState();
      stopSpeech(false);
      render({ direction: "fade" });
      return;
    }

    if (action === "grade") {
      const grade = Number(actionButton.dataset.grade);
      if (!gradesForSyllabus().includes(grade)) return;
      state.grade = grade;
      state.view = "dashboard";
      state.track = "selections";
      state.skillId = firstSkillForGrade(grade)?.skill_id || state.skillId;
      state.selectionId = selections.find((selection) => selection.grade === grade && (selection.syllabus || "myview") === state.syllabus)?.selection_id || state.selectionId;
      state.selectionMode = "level";
      state.selectionLevel = 1;
      state.selectionStage = "detail";
      state.selectionQuestionIndex = 0;
      closeSheet();
      saveState();
      stopSpeech(false);
      if (!loadedDataMatches()) { reloadWithoutIntro(); return; }
      render({ direction: "fade" });
      return;
    }

    if (action === "open-module") {
      state.view = "practice";
      state.track = "skills";
      state.skillId = firstSkillForGrade(state.grade)?.skill_id || state.skillId;
      state.level = 1;
      state.passage = 0;
      state.skillQuestionIndex = 0;
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "open-skill") {
      const requestedSkill = skillsForGrade(state.grade).find((skill) => skill.skill_id === actionButton.dataset.skill) || firstSkillForGrade(state.grade);
      if (!requestedSkill) return;
      state.view = "practice";
      state.track = "skills";
      state.skillId = requestedSkill.skill_id;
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
      const unit = currentSkillLevels().find((entry) => entry.level === level);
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
      closeSheet();
      showAccountSheet();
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
      const opened = selections.find((entry) => entry.selection_id === actionButton.dataset.selection) || {};
      state.syllabus = opened.syllabus || "myview";
      state.track = selectionTrack(opened);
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
      const level = Math.min(11, Math.max(1, Number(actionButton.dataset.level) || 1));
      if (!canAccessSelectionLevel(selection, level)) {
        showPurchaseSheet(selection, level);
        return;
      }
      const questions = ((selection?.assessment_levels || []).find((entry) => entry.level === level)?.questions || []).filter((q) => !q.retired);
      state.selectionMode = "level";
      state.selectionLevel = level;
      state.selectionStage = "assessment";
      state.selectionQuestionIndex = firstUnansweredIndex(currentSelectionQuestions(selection), selectionItemProgress);
      closeModal();
      closeSheet();
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "locked-selection-level") {
      const selection = currentSelection();
      const level = Math.min(11, Math.max(1, Number(actionButton.dataset.level) || 1));
      showPurchaseSheet(selection, level);
      return;
    }

    if (action === "start-selection-standardized") {
      const selection = currentSelection();
      const questions = selection?.standardized_test?.questions || [];
      state.selectionMode = "standardized";
      state.selectionStage = "assessment";
      state.selectionQuestionIndex = firstUnansweredIndex(currentSelectionQuestions(selection), selectionItemProgress);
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

    if (action === "review-before-finish") {
      showReviewBeforeFinish();
      return;
    }

    if (action === "review-jump") {
      state.selectionQuestionIndex = Number(actionButton.dataset.index) || 0;
      closeSheet();
      stopSpeech(false);
      saveState();
      render({ direction: "pop" });
      return;
    }

    if (action === "finish-selection-assessment") {
      closeSheet();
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

  document.addEventListener("change", (event) => {
    const speedPicker = event.target.closest("[data-speed-picker]");
    if (speedPicker) {
      localStorage.setItem("passagePathSpeed", speedPicker.value);
      speak("Hello! I will read at this speed.", { quiet: true });
      return;
    }
    const picker = event.target.closest("[data-voice-picker]");
    if (!picker) return;
    localStorage.setItem(voiceKey, picker.value);
    const short = picker.value.replace(/^Microsoft\s+/i, "").replace(/\s*-\s*English.*$/i, "").trim();
    speak(`Hello! I am ${short}. I will read for you.`, { quiet: true });
  });

  if ("speechSynthesis" in window) {
    let voicesRendered = false;
    window.speechSynthesis.onvoiceschanged = () => {
      if (voicesRendered || activeUtterance) return;
      voicesRendered = true;
      render({ direction: "fade" });
    };
  }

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

  window.addEventListener("popstate", () => {
    const routePage = getRequestedInfoPage();
    if (routePage) {
      openInfoPage(routePage, { replaceRoute: true, direction: "fade" });
      return;
    }
    if (state.view === "info") {
      backFromInfoPage({ clearRoute: false, direction: "pop" });
    }
  });

  updateTopControls();
  render();
})();
