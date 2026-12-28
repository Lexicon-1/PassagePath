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
  const masteryKey = "passagePathMasteryV1"; // per syllabus|grade|skill, this device only
  const freeLevelLimit = 3;
  const premiumLevelStart = 4;
  const liveGrades = [1, 2, 3, 4, 5];
  const intoGrades = [1, 2, 3, 4, 5, 6];
  const obelasGrades = [1, 2, 3, 4, 5]; // Obelas Levels 1-5 live (v174); G5 grammar/spelling U4-U5 Coming Soon (workbook missing in source)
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
      text_policy: set.text_policy || (track === "skills" ? "Original short texts written for this reading skill, with mastery questions and text evidence." : syllabus === "obelas" ? "Short assessment excerpts and questions only. Read the full text in your Obelas student book, then answer using text evidence." : "Short assessment excerpts and questions only. Read the full text in your licensed HMH Into Reading materials, then answer using text evidence."),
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
    ...intoSetsOf(window.OBELAS_G3_READING).map((set, i) => normalizeIntoSet(set, "selections", 3, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G3_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 3, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G3_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 3, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G4_READING).map((set, i) => normalizeIntoSet(set, "selections", 4, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G4_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 4, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G4_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 4, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G5_READING).map((set, i) => normalizeIntoSet(set, "selections", 5, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G5_GRAMMAR).map((set, i) => normalizeIntoSet(set, "grammar", 5, i, "obelas")),
    ...intoSetsOf(window.OBELAS_G5_SPELLING).map((set, i) => normalizeIntoSet(set, "spelling", 5, i, "obelas")),
    ...[1,2,3,4,5].flatMap((g) => intoSetsOf(window["OBELAS_G"+g+"_READING_SKILLS"]).map((set, i) => normalizeIntoSet(set, "skills", g, i, "obelas"))),
  ];
  // ---- Build Your English: Grammar (v171) ----
  // 77 topics in 8 stages, explanation left / assessment right, levels
  // 1-10 x10 + standardized 20. Data lazy-loaded only for this section.
  const BUILD_STAGES = [[1,9,"Sentence foundations"],[10,19,"Determiners and quantity"],[20,27,"Adjectives and comparison"],[28,36,"Adverbials and prepositions"],[37,44,"Time and tenses"],[45,52,"Questions, negatives and commands"],[53,62,"Modals by function"],[63,77,"Advanced grammar"]];
  const buildStageOf = (order) => BUILD_STAGES.findIndex(([a,b]) => order >= a && order <= b) + 1;
  const buildSelections = (Array.isArray(window.GENERAL_ENGLISH_GRAMMAR) ? window.GENERAL_ENGLISH_GRAMMAR : []).map((topic, i) => {
    const stage = buildStageOf(Number(topic.order) || i + 1);
    const qs = (topic.questions || []).map((q) => ({ ...q, category: "grammar", choices_not_read_aloud: q.listen === true }));
    return normalizeIntoSet({
      selection_id: `build-grammar-${topic.order}`,
      title: topic.title,
      topic: topic.title,
      curriculum: "Build Your English",
      genre: "Grammar",
      unit: stage, module: stage, week: Number(topic.order) || i + 1,
      stage_name: BUILD_STAGES[stage - 1]?.[2] || "",
      explanation: topic.explanation || "",
      examples: topic.examples || [],
      text_policy: topic.explanation || "",
      read_aloud: `${topic.title}. ${topic.explanation || ""} Examples. ${(topic.examples || []).join(" ")}`,
      vocabulary: [],
      questions: qs.filter((q) => Number(q.level) >= 1),
      standardized_test: { title: "Standardized Test", questions: qs.filter((q) => Number(q.level) === 0) },
    }, "grammar", 1, i, "build");
  });
  const selections = [...(selectionsData.selections || []), ...intoSelections, ...obelasSelections, ...buildSelections];
  const isInto = () => state.syllabus === "into";
  const isObelas = () => state.syllabus === "obelas";
  const isBuild = () => state.syllabus === "build";
  const isLessonSyllabus = () => isInto() || isObelas() || isBuild();
  const gradesForSyllabus = () => (isInto() ? intoGrades : isObelas() ? obelasGrades : isBuild() ? [1] : liveGrades);
  const syllabusLabel = () => (isInto() ? "HMH Into Reading" : isObelas() ? "Obelas" : isBuild() ? "Build Your English" : "Savvas myView Literacy");

  let bootSyllabus = "myview";
  try { const bs = JSON.parse(localStorage.getItem(stateKey) || "null")?.syllabus; bootSyllabus = bs === "into" || bs === "obelas" || bs === "build" ? bs : "myview"; } catch (e) { /* default myView */ }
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
    skillMode: "mastery", // skills: "mastery" path, or "standardized" separate check
    standardizedReturn: "detail", // where Back from a standardized check lands
    infoPage: defaultInfoPage,
    infoReturn: null,
    buildReadingLevel: 1,
    buildReadingTextId: "",
    buildReadingQ: 0,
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
  // Corrupt/legacy storage must never wedge the players: every progress
  // store is coerced to a plain object before use.
  const plainObject = (value) => (value && typeof value === "object" && !Array.isArray(value) ? value : {});
  let progress = plainObject(readJson(progressKey, {}));
  let selectionProgress = plainObject(readJson(selectionProgressKey, {}));
  let premiumUnlocked = readJson(unlockKey, false) === true;
  let submittedSelectionTests = plainObject(readJson(submittedSelectionTestKey, {}));
  let accountState = normalizeAccountState(readJson(accountStateKey, {}));
  let pendingPurchase = readJson(pendingPurchaseKey, null);
  let masteryProgress = plainObject(readJson(masteryKey, {}));
  // Answer records are re-derived from their selection, as mastery
  // answers already are (pass 8): a corrupt/legacy record such as
  // {selected: <wrong>, correct: true} used to count as a correct
  // standardized/level answer in every score, and a non-object record
  // counted as answered. Only ids in the loaded data are touched —
  // records for other lazy-loaded grades/tracks stay untouched until
  // that group loads — and an id shared by questions with different
  // keys/choices is ambiguous, so its record is left alone rather
  // than graded against the wrong question (pass 7 isolation).
  function sanitizeAnswerRecords(store) {
    const byId = new Map();
    const note = (question) => {
      if (!question?.item_id || !question.choices
        || typeof question.choices !== "object" || Array.isArray(question.choices)) return;
      const signature = `${question.correct_choice}|${Object.keys(question.choices).sort().join(",")}`;
      const existing = byId.get(question.item_id);
      if (existing && existing.signature !== signature) existing.ambiguous = true;
      else if (!existing) byId.set(question.item_id, { question, signature, ambiguous: false });
    };
    selections.forEach((selection) => selectionAllQuestions(selection).forEach(note));
    skillPackages.forEach((skill) => {
      (skill.units || []).forEach((unit) => flatSkillItems(unit)
        .forEach((entry) => note(entry.question)));
      (skill.standardized_test?.passages || []).forEach((passage) =>
        (passage.questions || []).forEach(note));
      (skill.standardized_test?.questions || []).forEach(note);
    });
    Object.entries(store).forEach(([id, record]) => {
      const known = byId.get(id);
      if (!known || known.ambiguous) return;
      if (!record || typeof record !== "object" || Array.isArray(record)) {
        delete store[id];
        return;
      }
      const selected = typeof record.selected === "string"
        && known.question.choices[record.selected] != null ? record.selected : null;
      store[id] = {
        ...(selected ? { selected } : {}),
        correct: selected ? selected === known.question.correct_choice : false,
        ...(typeof record.answered_at === "string"
          ? { answered_at: record.answered_at } : {}),
      };
    });
    return store;
  }
  progress = sanitizeAnswerRecords(progress);
  selectionProgress = sanitizeAnswerRecords(selectionProgress);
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

  function finiteNumber(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function normalizeState(value) {
    const requestedGrade = Number(value?.grade) || defaultGrade;
    const syllabus = value?.syllabus === "into" || value?.syllabus === "obelas" || value?.syllabus === "build" ? value.syllabus : "myview";
    const grade = syllabus === "build" ? 1 : (syllabus === "into" ? intoGrades : syllabus === "obelas" ? obelasGrades : liveGrades).includes(requestedGrade) ? requestedGrade : (syllabus === "obelas" ? 1 : defaultGrade);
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
      track: syllabus === "build" ? (value?.track === "selections" ? "selections" : "grammar") : ["skills","grammar","spelling"].includes(value?.track) && true ? value.track : "selections",
      skillId: gradeSkill?.skill_id || defaultSkillId,
      syllabus,
      introDone: value?.introDone === true,
      filmSeen: value?.filmSeen === true,
      // A restored mastery/practice view without the skills track is a
      // dead end (empty player, no Back): fall back to the dashboard.
      view: (["practice","selection","info","intro","mastery","buildreading"].includes(requestedView) && !(requestedView === "buildreading" && syllabus !== "build")
        && !(("mastery" === requestedView || "practice" === requestedView) && value?.track !== "skills"))
        ? requestedView : (value?.introDone === true ? "dashboard" : "intro"),
      skillMode: value?.skillMode === "standardized" ? "standardized" : "mastery",
      standardizedReturn: value?.standardizedReturn === "mastery" ? "mastery" : "detail",
      // Indices/levels must be finite integers: a corrupt float index
      // (1.5) indexed questions[1.5] === undefined and crashed the
      // player render on boot (pass 7), and a corrupt 1e999 parses to
      // Infinity, which clamped to the top level / saved back as null
      // (pass 8).
      level: Math.min(11, Math.max(1, Math.floor(finiteNumber(value?.level, 1)))),
      passage: Math.max(0, Math.floor(finiteNumber(value?.passage, 0))),
      skillQuestionIndex: Math.max(0, Math.floor(finiteNumber(value?.skillQuestionIndex, 0))),
      selectionId: requestedSelection?.selection_id || gradeSelection,
      selectionMode: value?.selectionMode === "standardized" ? "standardized" : "level",
      selectionLevel: Math.min(10, Math.max(1, Math.floor(finiteNumber(value?.selectionLevel, 1)))),
      selectionStage: value?.selectionStage === "assessment" ? "assessment" : "detail",
      selectionQuestionIndex: Math.max(0, Math.floor(finiteNumber(value?.selectionQuestionIndex, 0))),
      infoPage: requestedInfoPage,
      infoReturn: sanitizeInfoReturn(value?.infoReturn),
      buildReadingLevel: Math.min(100, Math.max(1, Math.floor(finiteNumber(value?.buildReadingLevel, 1)))),
      buildReadingTextId: typeof value?.buildReadingTextId === "string" ? value.buildReadingTextId : "",
      buildReadingQ: Math.min(4, Math.max(0, Math.floor(finiteNumber(value?.buildReadingQ, 0)))),
    };
  }

  function sanitizeInfoReturn(value) {
    if (!value || typeof value !== "object") return null;
    const clean = { ...value };
    clean.view = clean.view === "practice" || clean.view === "selection" ? clean.view : "dashboard";
    clean.infoPage = defaultInfoPage;
    clean.infoReturn = null;
    clean.scrollY = Math.max(0, finiteNumber(value.scrollY, 0));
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

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* preference stays in memory */ }
  }
  function writeJson(key, value) {
    // Storage full/blocked (quota, private mode) must not kill the tap
    // handler mid-answer; progress simply stays in memory for the session.
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* in-memory only */ }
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
    const scrollY = Math.max(0, finiteNumber(returnState.scrollY, 0));
    saveState();
    if (options.clearRoute !== false) clearInfoRoute(true);
    stopSpeech(false);
    render({ direction: options.direction || "pop" });
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  }

  function normalizeAccountState(value) {
    const profile = value?.profile && value.profile.id ? value.profile : null;
    // Corrupt entitlement ranges must not unlock: a stored 1e999
    // level_to parses to Infinity and matched every level (pass 8).
    // Finite ranges are clamped to the real level span; a missing
    // bound keeps the matchers' existing defaults.
    const entitlements = (Array.isArray(value?.entitlements) ? value.entitlements : [])
      .filter((entry) => entry && typeof entry === "object" && !Array.isArray(entry)
        && (entry.level_from == null || Number.isFinite(Number(entry.level_from)))
        && (entry.level_to == null || Number.isFinite(Number(entry.level_to))))
      .map((entry) => ({
        ...entry,
        ...(entry.level_from != null
          ? { level_from: clamp(Math.floor(Number(entry.level_from)), 1, 11) } : {}),
        ...(entry.level_to != null
          ? { level_to: clamp(Math.floor(Number(entry.level_to)), 1, 11) } : {}),
      }));
    return {
      status: profile ? "signed-in" : "guest",
      profile,
      entitlements,
      library: Array.isArray(value?.library)
        ? value.library.filter((entry) => entry && typeof entry === "object" && !Array.isArray(entry)) : [],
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
    const index = clamp(Math.floor(Number(state.skillQuestionIndex) || 0), 0, Math.max(0, items.length - 1));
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

  // ---- Reading Skills mastery (v169, v169) ----
  // IXL-style adaptive practice for ALL Reading Skills syllabi, replacing the
  // fixed level picker for skills only. Reading/grammar/spelling players are
  // untouched. Pure core below is DOM-free so Node can simulate it by
  // extracting the marked block (build-mastery-all/scripts/).
  /*MASTERY-CORE-START*/
  // Curve tuned by simulation (scripts/mastery-curve-simulation.js +
  // mastery-deep-simulation.js), pass 3 stricter: perfect ~44-48 answers
  // to Mastered, steady 75-80% still progresses, but guessing / low
  // accuracy and weak/struggling ability plateau low (see
  // reports/engine-fix3.md for the simulated table). Challenge moves on
  // recent accuracy, not streak luck: it rises after >=4 of the last 5
  // answers correct, >=5 correct since the last rise (4 when the last 5
  // are all correct), AND >=70% of the last 20 exposures correct — an
  // exposure is a question answered or first skipped, so skipping the
  // hard/unknown half cannot farm a rise. It drops only after <=2 of
  // the last 5 answers correct; a skip never drops the challenge and
  // Previous/Next are never gated. Gains/losses are steeply difficulty-
  // weighted (easy correct earns little, easy mistakes cost more) and
  // mastery has a ceiling per challenge level, so easy-question farming
  // cannot inflate the score. Free cap 70% / challenge 3 KEPT pending
  // Ahmad (ceiling at challenge 3 stays 70 so the cap stays reachable).
  function mClamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function masteryCeiling(diff) {
    return [0, 34, 47, 70, 73, 79, 84, 89, 94, 97, 100][mClamp(Math.round(diff) || 1, 1, 10)];
  }
  function newMasteryStore() {
    return { score: 0, diff: 2, streak: 0, answered: 0, correct: 0,
      history: [], cursor: -1, answers: {}, pendingSimilar: null, cycles: 0,
      recent: [], sinceRise: 0, skipStreak: 0, seenCorrect: {},
      exposure: [], skipCounted: {}, skipNotice: null };
  }
  // Exposure window: last 40 DISTINCT questions met (answered v=1/0,
  // first-skipped v=-1). The rise rule and skip allowance read the last
  // 20; the breadth ceiling reads all 40 so a lucky short window cannot
  // burst through it. Meeting a question again (a later cycle re-serves
  // it) replaces its old entry and moves it to the end, so the window
  // always counts distinct questions at their latest state: answering
  // a previously skipped question rewrites its entry wherever it sits,
  // so coming back and trying it always helps — skipping is a
  // deferral, not a permanent mark. (Pass 4: the old append-only
  // window double-counted re-served questions across cycles and left a
  // stale skipped entry behind after the question was answered.)
  function masteryExposurePush(store, id, value) {
    if (!Array.isArray(store.exposure)) store.exposure = [];
    store.exposure = [...store.exposure.filter((entry) => entry && entry.id !== id),
      { id, v: value }].slice(-40);
  }
  function masteryExposureAnswer(store, id, correct) {
    masteryExposurePush(store, id, correct ? 1 : 0);
  }
  function masteryExposureRiseOk(store) {
    const window20 = (Array.isArray(store.exposure) ? store.exposure : []).slice(-20);
    if (window20.length < 5) return true; // legacy/new store: window still filling
    const correct = window20.filter((entry) => entry && entry.v === 1).length;
    return correct * 20 >= 14 * window20.length; // >=70% of exposures correct
  }
  // Breadth ceiling: a learner who never answers wrong (skip every
  // unknown) could otherwise ratchet the challenge up on a lucky window
  // and never drop. So mastery itself is capped by how much of what was
  // met was actually tried, over the last 40 exposures. Trying skipped
  // questions (or answering most new ones) clears the cap within one
  // window; occasional skipping (about 1 in 10) is never capped.
  function masterySkipCeiling(store) {
    const window40 = Array.isArray(store.exposure) ? store.exposure : [];
    if (window40.length < 10) return 100;
    const skips = window40.filter((entry) => entry && entry.v === -1).length;
    const rate = skips / window40.length;
    return rate > 0.35 ? 47 : rate > 0.2 ? 70 : rate > 0.15 ? 85 : 100;
  }
  // Visible skip cost (pass 5): the -1 penalty and the breadth ceiling
  // used to change/hold the score silently. The core now records a
  // structured penalty notice the moment the -1 is actually applied
  // (never for a free/replay/above-cap/floor skip, where no point was
  // lost), and exposes the breadth state so the player can show a
  // student-friendly note whenever that ceiling is the binding limiter.
  // Notices never gate Previous/Next. A penalty notice lives until the
  // next answer or navigation, so it is seen on the landing question
  // (and survives a reload before that), then clears instead of going
  // stale.
  function masterySkipStatus(store, capDiff, capScore) {
    const window40 = Array.isArray(store.exposure) ? store.exposure : [];
    const skips40 = window40.filter((entry) => entry && entry.v === -1).length;
    const ceiling = masterySkipCeiling(store);
    const diffCeiling = masteryCeiling(mClamp(store.diff || 2, 1, capDiff || 10));
    const scoreCap = typeof capScore === "number" ? capScore : 100;
    const binding = ceiling < scoreCap && ceiling <= diffCeiling
      && (store.score || 0) < scoreCap;
    return { ceiling, skips40, total40: window40.length,
      // Binding only when the breadth ceiling is below the plan/free cap
      // and no higher than the challenge ceiling: otherwise another cap
      // is what actually holds mastery, and blaming skips would mislead
      // (e.g. a 70 breadth ceiling on the free 70 cap, or an 85 breadth
      // ceiling while the challenge ceiling is still 70). Binding drives
      // gain attribution; `near` drives the standing note (pass 6): a
      // "pause ahead" banner at score 10 under an 85 ceiling nagged on
      // every question long before the pause could bite. Within 5
      // points the next correct gain can actually be cut, so the note
      // appears then — and the penalty note / help copy disclose the
      // policy in the meantime, so nothing is hidden.
      binding, near: binding && (store.score || 0) >= ceiling - 5 };
  }
  function masteryPick(pool, store, capDiff, random, allowFar, avoidId) {
    const rand = typeof random === "function" ? random : Math.random;
    const seen = new Set(store.history || []);
    // Answered-but-not-in-history items (pass 7): a premium question
    // answered, pruned from history when the entitlement lapsed, then
    // reachable again on re-unlock (or a data prune/return) used to be
    // re-served locked — choices disabled, mastery counts once — and
    // could consume a similar-next promise. Treat answered as seen;
    // when only answered items remain the caller cycles, clearing
    // answers, so exhaustion never dead-ends.
    const unseen = (pool || []).filter((item) => item && !seen.has(item.id)
      && !(store.answers || {})[item.id] && item.difficulty <= capDiff);
    if (!unseen.length) return null; // pool exhausted (within the cap): caller starts a new cycle
    let candidates = null;
    let similar = false;
    if (store.pendingSimilar) {
      // Similar next: same sub-skill, NEVER harder than the missed question;
      // closest to one step easier (tie: the harder of the two, so a
      // same-difficulty similar beats a far-easier one instead of dropping
      // the student several levels for one mistake).
      const want = store.pendingSimilar;
      const maxDiff = Math.min(capDiff, Number(want.maxDiff) || (Number(want.diff) || 1) + 1);
      const same = unseen.filter((item) => item.focus === want.focus && item.difficulty <= maxDiff);
      if (same.length) {
        similar = true;
        const targetDiff = Number(want.diff) || 1;
        const bestDist = Math.min(...same.map((item) => Math.abs(item.difficulty - targetDiff)));
        const closest = same.filter((item) => Math.abs(item.difficulty - targetDiff) === bestDist);
        const bestDiff = Math.max(...closest.map((item) => item.difficulty));
        candidates = closest.filter((item) => item.difficulty === bestDiff);
      }
    }
    if (!candidates || !candidates.length) {
      // Normal pick at the current challenge. If that band is exhausted,
      // return null so the caller recycles the band instead of forcing a
      // far-harder question on a struggling learner (or a trivial one on a
      // strong learner) just because it is the only unseen item left.
      // While a similar-next promise is armed but no similar item exists,
      // the fallback pick is still never harder than the missed question.
      const pendingCap = store.pendingSimilar
        ? Math.min(capDiff, Number(store.pendingSimilar.maxDiff)
          || (Number(store.pendingSimilar.diff) || 1) + 1)
        : capDiff;
      const capped = unseen.filter((item) => item.difficulty <= pendingCap);
      if (!capped.length && store.pendingSimilar && !allowFar) return null; // cycle instead of harder
      const pickable = capped.length ? capped : unseen;
      const target = mClamp(store.diff || 2, 1, pendingCap);
      candidates = pickable.filter((item) => item.difficulty === target);
      if (!candidates.length) {
        const easier = pickable.filter((item) => item.difficulty < target);
        if (easier.length) {
          const best = Math.max(...easier.map((item) => item.difficulty));
          if (allowFar || target - best <= 2) candidates = easier.filter((item) => item.difficulty === best);
        }
      }
      if (!candidates.length) {
        const harder = pickable.filter((item) => item.difficulty > target);
        if (harder.length) {
          const best = Math.min(...harder.map((item) => item.difficulty));
          if (allowFar || best - target <= 1) candidates = harder.filter((item) => item.difficulty === best);
        }
      }
      if (!candidates.length) return null;
    }
    // Across a cycle boundary, never immediately re-serve the question
    // just shown when an alternative exists.
    if (avoidId && candidates.length > 1) {
      const notAvoided = candidates.filter((item) => item.id !== avoidId);
      if (notAvoided.length) candidates = notAvoided;
    }
    // Prefer a fresh passage (and, outside similar-next, a fresh sub-skill)
    // over repeating the last shown question's text/task back-to-back.
    const lastId = (store.history || [])[store.cursor];
    const last = lastId ? (pool || []).find((item) => item.id === lastId) : null;
    if (last && candidates.length > 1) {
      const freshPassage = candidates.filter((item) => !item.passageKey || item.passageKey !== last.passageKey);
      if (freshPassage.length) candidates = freshPassage;
      if (!similar && candidates.length > 1) {
        const freshFocus = candidates.filter((item) => item.focus !== last.focus);
        if (freshFocus.length) candidates = freshFocus;
      }
    }
    return candidates[Math.floor(rand() * candidates.length)] || candidates[0];
  }
  function masteryCurrentId(store) {
    return store && store.cursor >= 0 ? (store.history || [])[store.cursor] || null : null;
  }
  function masterySimilarInPool(store, pool, capDiff) {
    if (!store.pendingSimilar) return false;
    const want = store.pendingSimilar;
    const maxDiff = Math.min(capDiff, Number(want.maxDiff) || (Number(want.diff) || 1) + 1);
    const seen = new Set(store.history || []);
    return (pool || []).some((item) => item && !seen.has(item.id)
      && !(store.answers || {})[item.id] // answered ghost is not a similar (pass 7)
      && item.focus === want.focus && item.difficulty <= maxDiff);
  }
  function masteryAdvance(store, pool, capDiff, random, capScore) {
    // Last skip's notice was shown on the landing question; clear it on
    // real navigation (a new one may be set below). Serving the first
    // question of an empty history is not navigation — a notice stored
    // before a reload must survive until the student actually moves.
    if (masteryCurrentId(store)) store.skipNotice = null;
    // Free navigation: Next works answered or not (skip), and moving forward
    // through already-shown questions never re-picks or repeats.
    if (store.cursor < (store.history || []).length - 1) {
      store.cursor += 1;
      store.skipStreak = 0;
      return masteryCurrentId(store);
    }
    // Nothing servable at this cap (empty pool, or every item is premium):
    // return null WITHOUT starting a cycle, so renders cannot spin the
    // cycle counter / rewrite storage on an empty state.
    if (!(pool || []).some((item) => item && item.difficulty <= capDiff)) return null;
    const currentId = masteryCurrentId(store);
    const leavingUnanswered = Boolean(currentId && !(store.answers || {})[currentId]);
    store.skipStreak = leavingUnanswered ? (store.skipStreak || 0) + 1 : 0;
    // First skip of a question counts as an exposure (see header): it
    // holds back challenge rises until the question is tried, and after
    // 3 free skips in the last 20 exposures each further first-skip
    // costs 1 mastery (never below 0, never eroding an above-cap earned
    // score). Re-skipping an already-counted question, replaying history
    // with Previous/Next, and leaving an answered question are all free;
    // Next itself is never gated. The challenge never drops on a skip,
    // so skipping cannot cycle down to easier questions either.
    if (leavingUnanswered) {
      if (!store.skipCounted || typeof store.skipCounted !== "object") store.skipCounted = {};
      if (!store.skipCounted[currentId]) {
        store.skipCounted[currentId] = 1;
        masteryExposurePush(store, currentId, -1);
        const skipsInWindow = store.exposure.slice(-20).filter((entry) => entry && entry.v === -1).length;
        const scoreCap = typeof capScore === "number" ? capScore : 100;
        if (skipsInWindow > 3 && store.score > 0 && store.score <= scoreCap) {
          store.score = mClamp(store.score - 1, 0, scoreCap);
          store.skipNotice = { kind: "penalty", amount: 1 };
        }
      }
    }
    // Similar-next from a skipped question: if no unseen similar item is
    // left but an earlier skipped one fits, go straight to it.
    if (store.pendingSimilar && !masterySimilarInPool(store, pool, capDiff)) {
      const want = store.pendingSimilar;
      const maxDiff = Math.min(capDiff, Number(want.maxDiff) || (Number(want.diff) || 1) + 1);
      const byId = new Map((pool || []).map((item) => [item.id, item]));
      const jump = (store.history || []).findIndex((id, index) => {
        const item = byId.get(id);
        return index !== store.cursor && item && !(store.answers || {})[id]
          && item.focus === want.focus && item.difficulty <= maxDiff;
      });
      if (jump >= 0) {
        store.cursor = jump;
        store.pendingSimilar = null;
        store.skipStreak = 0;
        return masteryCurrentId(store);
      }
    }
    // Skipped questions come back: after 4 skips in a row, Next returns to
    // the oldest skipped question instead of serving a new one (it can be
    // skipped again — Next is never gated). This stops skip-through-the-
    // whole-band cycling and cherry-picking only known answers.
    // A pending similar-next promise outranks the skip-return: if an
    // unseen similar item exists (e.g. premium just unlocked it), Next
    // must serve that similar question, not jump to the oldest skipped
    // one and break the feedback promise. The skipped-similar jump
    // above already handled the no-unseen-similar case.
    if (store.skipStreak >= 4 && !masterySimilarInPool(store, pool, capDiff)) {
      const jump = (store.history || []).findIndex((id, index) =>
        index !== store.cursor && !(store.answers || {})[id]);
      if (jump >= 0) {
        store.cursor = jump;
        store.skipStreak = 0;
        return masteryCurrentId(store);
      }
    }
    let similarConsumed = masterySimilarInPool(store, pool, capDiff);
    let next = masteryPick(pool, store, capDiff, random, false);
    if (!next) {
      // No repeats until the challenge band is exhausted; then a fresh
      // cycle: score/challenge kept, shown/answered cleared so items can be
      // retried (seenCorrect survives, so re-answering a memorised item
      // earns half gain). A pending similar-next survives the cycle so the
      // promise made in the feedback still holds. allowFar is only a
      // sparse-pool fallback so a pool with no in-band items never dead-ends.
      const lastId = currentId;
      store.history = []; store.cursor = -1; store.answers = {};
      store.skipCounted = {}; // fresh cycle: questions met again count again
      store.cycles = (store.cycles || 0) + 1;
      similarConsumed = masterySimilarInPool(store, pool, capDiff);
      next = masteryPick(pool, store, capDiff, random, false, lastId)
        || masteryPick(pool, store, capDiff, random, true, lastId);
      if (!next) return null;
    }
    // Only a genuinely similar pick consumes the promise; if none was
    // available it stays armed, but expires after 6 new non-similar
    // questions so a stale promise cannot hijack a much later pick.
    if (similarConsumed) store.pendingSimilar = null;
    else if (store.pendingSimilar) {
      store.pendingSimilar.age = (store.pendingSimilar.age || 0) + 1;
      if (store.pendingSimilar.age > 6) store.pendingSimilar = null;
    }
    store.history.push(next.id);
    store.cursor = store.history.length - 1;
    return next.id;
  }
  function masteryBack(store) {
    if (store.cursor > 0) { store.skipNotice = null; store.cursor -= 1; }
    store.skipStreak = 0;
    return masteryCurrentId(store);
  }
  function masteryApplyAnswer(store, item, correct, capDiff, capScore) {
    if (!item || (store.answers || {})[item.id]) return { counted: false, correct: Boolean(correct), delta: 0 };
    store.skipNotice = null;
    const scoreBefore = store.score || 0;
    let skipCeilingApplied = null;
    store.answered = (store.answered || 0) + 1;
    store.skipStreak = 0;
    masteryExposureAnswer(store, item.id, correct);
    store.recent = [...(Array.isArray(store.recent) ? store.recent : []), correct ? 1 : 0].slice(-6);
    const lastFive = store.recent.slice(-5);
    const recentCorrect = lastFive.reduce((sum, value) => sum + value, 0);
    let delta = 0;
    // Earned mastery/challenge above the current cap (entitlement lapsed or
    // owner unlock switched off) is preserved, never eroded by capped play:
    // neither score nor challenge moves while above the cap.
    const aboveCap = store.score > capScore;
    if (correct) {
      store.correct = (store.correct || 0) + 1;
      store.streak = (store.streak || 0) + 1;
      store.sinceRise = (store.sinceRise || 0) + 1;
      if (!aboveCap) {
        const ceiling = Math.min(capScore, masterySkipCeiling(store),
          masteryCeiling(mClamp(store.diff || 2, 1, capDiff)));
        // Steep difficulty weighting: an easy correct answer earns
        // little, a hard one earns more — this is what lets a perfect
        // run still master in ~44-48 while low-challenge accuracy
        // plateaus low instead of inflating.
        let gain = Math.max(1, Math.round((100 - store.score) * 0.07 * (0.42 + 0.08 * item.difficulty)));
        // Re-answering a question answered correctly within the last 12
        // answers is partly memorised (tiny-pool / cycle farming): half
        // gain. A repeat after a real gap earns full gain — decaying every
        // repeat forever stalls genuinely improving slow learners, whose
        // band recycles after 24-48 answers (simulation-verified).
        const lastCorrectAt = store.seenCorrect ? store.seenCorrect[item.id] : undefined;
        if (typeof lastCorrectAt === "number" && store.answered - lastCorrectAt <= 12 && gain > 1) {
          gain = Math.max(1, Math.floor(gain / 2));
        }
        delta = Math.max(0, Math.min(gain, ceiling - store.score));
        // Record when the breadth ceiling (not the plan/free cap or the
        // challenge ceiling) is what cut this gain, so feedback can say
        // so plainly instead of a generic "top of this challenge level"
        // that also fired when skips were not the limiter at all.
        const breadth = masterySkipStatus(
          { ...store, score: scoreBefore }, capDiff, capScore);
        if (breadth.binding && delta < gain) skipCeilingApplied = breadth.ceiling;
        store.score = mClamp(store.score + delta, 0, capScore);
      }
      if (!store.seenCorrect || typeof store.seenCorrect !== "object") store.seenCorrect = {};
      store.seenCorrect[item.id] = store.answered;
      // Pass 6: entries older than the 12-answer repeat window can
      // never affect a future gain again; keeping them grew the
      // persisted store without bound across cycles. Prune to the
      // live window (at most 12 entries, one per answer count).
      Object.keys(store.seenCorrect).forEach((id) => {
        if (!(store.seenCorrect[id] >= store.answered - 11)) delete store.seenCorrect[id];
      });
      // Challenge rises on sustained recent accuracy, not streak luck,
      // and only when most questions met (answered or first-skipped)
      // were answered correctly — cherry-picking known answers while
      // skipping the rest holds the challenge (and its ceiling) down.
      // Five correct in a row may rise one answer sooner, which keeps
      // a perfect run at ~44-48 to Mastered under the stricter curve.
      if (!aboveCap && lastFive.length >= 5 && recentCorrect >= 4
        && store.sinceRise >= (recentCorrect === 5 ? 4 : 5)
        && masteryExposureRiseOk(store) && (store.diff || 2) < capDiff) {
        store.diff = mClamp((store.diff || 2) + 1, 1, capDiff);
        store.sinceRise = 0;
      }
      // A correct answer on a different sub-skill does not cancel the
      // similar-next promise made after a mistake; only practising that
      // same sub-skill correctly does.
      if (store.pendingSimilar && store.pendingSimilar.focus === item.focus) {
        store.pendingSimilar = null;
      }
    } else {
      store.streak = 0;
      if (!aboveCap) {
        // Mistakes cost more than before, and more on easy questions
        // than hard ones: low accuracy at low challenge now plateaus
        // low, while a steady 75-80% at rising challenge still gains.
        const baseLoss = store.score >= 90 ? 6 : store.score >= 70 ? 5 : store.score >= 40 ? 4 : 2;
        const loss = Math.max(1, Math.round(baseLoss * (1.18 - 0.055 * item.difficulty)));
        delta = -Math.min(loss, store.score);
        store.score = mClamp(store.score + delta, 0, capScore);
      }
      // One mistake brings a similar easier question; the challenge level
      // itself drops only when recent accuracy is genuinely low.
      if (!aboveCap && lastFive.length >= 5 && recentCorrect <= 2
        && (store.diff || 2) <= capDiff) {
        store.diff = mClamp((store.diff || 2) - 1, 1, capDiff);
      }
      // Next new question: similar — same sub-skill, same/easier challenge.
      store.pendingSimilar = { focus: item.focus, age: 0,
        diff: mClamp(item.difficulty - 1, 1, capDiff), maxDiff: item.difficulty };
    }
    store.answers[item.id] = { correct: Boolean(correct), delta,
      ...(skipCeilingApplied !== null ? { skipCeiling: skipCeilingApplied } : {}) };
    return { counted: true, correct: Boolean(correct), delta,
      ...(skipCeilingApplied !== null ? { skipCeiling: skipCeilingApplied } : {}) };
  }
  /*MASTERY-CORE-END*/

  const MASTERY_FREE_CAP_DIFF = freeLevelLimit; // challenge > 3 needs the existing premium unlock
  const MASTERY_FREE_CAP_SCORE = 70; // honest free cap: Mastered (100) needs harder challenge

  function masteryNormalizeFocus(value) {
    // Tag spellings vary across syllabi/files ("character-trait" vs
    // "character trait" vs "plot: problem"); without normalization the
    // same sub-skill fragments into separate similar-next pools.
    return String(value || "").toLowerCase().trim()
      .replace(/[\s_:\-]+/g, " ").replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, " ").trim();
  }
  function masteryDerivedFocus(question) {
    // Only used when the data carries no real focus/sub-skill tag (sets-shape
    // category is the skill name itself). Keyword buckets from the stem make
    // "similar next" mean same task type; weaker than real tags, by design.
    // Specific task words first: the old order let "first/last/before"
    // swallow main-idea, vocabulary and text-feature stems into sequence.
    const stem = String(question.stem || question.question || "").toLowerCase();
    const rules = [
      ["text_feature", /caption|heading|diagram|chart|map|picture|photo|label|sidebar|bold|glossary|index/],
      ["vocabulary", /means?|meaning|word .* (shows|tells)|synonym|antonym|definition/],
      ["author_purpose", /author|purpose|point of view|persuade|inform|entertain/],
      ["main_idea", /main idea|central idea|mostly about|best title|best summary|summar/],
      ["evidence", /evidence|detail (shows|supports|tells)|which sentence|supports the idea/],
      ["compare", /same|different|alike|compare|both|contrast/],
      ["prediction", /predict|will happen|might happen|next time/],
      ["sequence", /sequence|in order|order of|what order|what happens first|which .* first|first .* then|before .* after|beginning .* end/],
      ["inference", /infer|can you tell|probably|most likely|conclude|why does|why did|how does .* feel/],
      ["character_setting", /character|setting|where does|trait|feels|problem|solution/],
    ];
    for (const [focus, pattern] of rules) if (pattern.test(stem)) return `derived:${focus}`;
    return "derived:detail";
  }
  function masteryFocusOf(question, skillTitle) {
    const tagged = question.focus || question.sub_skill || question.subskill
      || question.mastery?.focus || question.mastery?.sub_skill;
    if (tagged && masteryNormalizeFocus(tagged)) return masteryNormalizeFocus(tagged);
    const category = String(question.category || "");
    if (category && category !== skillTitle
      && !["close_read", "first_read", "vocabulary"].includes(category)
      && masteryNormalizeFocus(category)) return masteryNormalizeFocus(category);
    return masteryDerivedFocus(question);
  }
  function masteryItem(question, difficulty, passage, excerptInQuestion, skillTitle) {
    return {
      id: question.item_id,
      question,
      difficulty: clamp(Math.round(Number(question.difficulty_level || question.difficulty
        || question.mastery?.difficulty_level) || difficulty || 1), 1, 10),
      focus: masteryFocusOf(question, skillTitle),
      passageTitle: passage?.title || skillTitle || "Reading Skill",
      passageText: passage?.passage_text || passage?.text || question.excerpt || "",
      passageReadAloud: passage?.passage_read_aloud || passage?.passage_text || question.excerpt || "",
      excerptInQuestion: Boolean(excerptInQuestion),
      passageKey: passage?.passage_id || passage?.title
        || String(question.excerpt || "").slice(0, 80) || question.item_id,
    };
  }
  // Descriptors are rebuilt on every dashboard render otherwise (thousands
  // of items + focus derivation on a phone); data is static per page load.
  const masteryDescriptorCache = new Map();
  function masteryPoolClean(pool) {
    const seen = new Set();
    return pool.filter((item) => {
      const q = item.question;
      if (!item.id || seen.has(item.id)) return false; // duplicate ids break history/answers keying
      if (!q || !(q.stem || q.question) || !q.choices || !q.choices[q.correct_choice]) return false;
      seen.add(item.id);
      return true;
    });
  }
  function masteryDescriptorSavvas(skill) {
    if (!skill) return null;
    const cacheKey = `myview|g${skill.grade}|${skill.skill_id}`;
    if (masteryDescriptorCache.has(cacheKey)) return masteryDescriptorCache.get(cacheKey);
    const pool = [];
    (skill.units || []).filter((unit) => Number(unit.level) <= 10).forEach((unit) => {
      (unit.passages || []).forEach((passage) => {
        (passage.questions || []).filter((q) => !q.retired).forEach((q) => {
          pool.push(masteryItem(q, unit.level, passage, true, skill.skill));
        });
      });
    });
    const stdUnit = (skill.units || []).find((unit) => Number(unit.level) === 11);
    const standardizedCount = stdUnit
      ? (stdUnit.passages || []).reduce((sum, p) => sum + (p.questions || []).length, 0)
      : (skill.standardized_test?.passages || []).reduce((sum, p) => sum + (p.questions || []).length, 0);
    const descriptor = { kind: "savvas", key: cacheKey, id: skill.skill_id,
      title: skill.skill, description: skill.description || "", code: skill.code || "RS",
      grade: Number(skill.grade), pool: masteryPoolClean(pool), standardizedCount, skill };
    descriptor.byId = new Map(descriptor.pool.map((item) => [item.id, item]));
    masteryDescriptorCache.set(cacheKey, descriptor);
    return descriptor;
  }
  function masteryDescriptorSelection(selection) {
    if (!selection) return null;
    const cacheKey = `${selection.syllabus || state.syllabus}|g${selection.grade}|${selection.selection_id}`;
    if (masteryDescriptorCache.has(cacheKey)) return masteryDescriptorCache.get(cacheKey);
    const pool = [];
    (selection.assessment_levels || []).forEach((level) => {
      (level.questions || []).filter((q) => !q.retired).forEach((q) => {
        pool.push(masteryItem(q, level.level, null, false, selection.title));
      });
    });
    const descriptor = { kind: "selection", key: cacheKey,
      id: selection.selection_id, title: selection.title,
      description: selection.text_policy || "", code: "RS", grade: Number(selection.grade),
      pool: masteryPoolClean(pool),
      standardizedCount: (selection.standardized_test?.questions || []).length, selection };
    descriptor.byId = new Map(descriptor.pool.map((item) => [item.id, item]));
    masteryDescriptorCache.set(cacheKey, descriptor);
    return descriptor;
  }
  function masteryDescriptorsForGrade() {
    if (state.track !== "skills") return [];
    if (!isLessonSyllabus()) return skillsForGrade(state.grade).map(masteryDescriptorSavvas).filter(Boolean);
    return currentGradeSelections().map(masteryDescriptorSelection).filter(Boolean);
  }
  function currentMasteryDescriptor() {
    if (state.track !== "skills") return null;
    if (!isLessonSyllabus()) return masteryDescriptorSavvas(currentSkillPackage());
    const selection = currentSelection();
    return selection && selectionTrack(selection) === "skills" ? masteryDescriptorSelection(selection) : null;
  }
  function masteryCap(descriptor) {
    // Cap = highest CONTIGUOUS challenge level the learner can access
    // from the free levels up; the score cap is that challenge's
    // ceiling (free 3 -> 70% KEPT pending Ahmad, full premium 10 ->
    // 100%). Pass 4: the old binary check (access to level 4 = full
    // unlock) leaked challenge 7-10 / Mastered to a partial
    // entitlement covering only levels 4-6, and denied any rise to
    // one covering only 7-10. Contiguous derivation keeps both
    // honest; the shipped 4-10 products are unchanged.
    const accessible = (level) => descriptor?.kind === "savvas"
      ? canAccessSkillLevel(level, descriptor.skill, descriptor.grade)
      : descriptor?.selection ? canAccessSelectionLevel(descriptor.selection, level) : false;
    let capDiff = MASTERY_FREE_CAP_DIFF;
    while (capDiff < 10 && accessible(capDiff + 1)) capDiff += 1;
    return { unlocked: capDiff >= 10, capDiff,
      capScore: capDiff <= MASTERY_FREE_CAP_DIFF
        ? MASTERY_FREE_CAP_SCORE : masteryCeiling(capDiff) };
  }
  function masteryStoreFor(descriptor, create = false) {
    if (!descriptor) return newMasteryStore();
    let store = masteryProgress[descriptor.key];
    if (!store || typeof store !== "object" || Array.isArray(store)) {
      store = newMasteryStore();
      if (create) masteryProgress[descriptor.key] = store;
      return store;
    }
    // Full sanitization: corrupt/legacy fields must not render as NaN,
    // wedge navigation, or farm mastery through malformed answers.
    // Pass 8: a stored 1e999 parses to Infinity — score clamped to a
    // corrupt 100% Mastered, answered/streak/cycles rendered as
    // "Infinity" and saved back as null. Non-finite reads as absent.
    const nonNegInt = (value) => Math.max(0, Math.floor(finiteNumber(value, 0)));
    // Score/delta are integers by construction; a corrupt float used
    // to render as "42.6%" / "+2.6 mastery" forever (pass 7).
    store.score = clamp(Math.round(finiteNumber(store.score, 0)), 0, 100);
    store.diff = clamp(Math.round(finiteNumber(store.diff, 2)) || 2, 1, 10);
    store.streak = nonNegInt(store.streak);
    store.answered = nonNegInt(store.answered);
    store.correct = Math.min(nonNegInt(store.correct), store.answered);
    store.cycles = nonNegInt(store.cycles);
    // History ids outside the loaded pool (retired/renamed questions)
    // are pruned here, not only when the player opens: dashboard-only
    // visits used to persist unbounded ghost history (pass 8). An
    // empty/unloaded pool prunes nothing, so a data-load failure
    // cannot wipe the student's place. Above-cap pool ids stay —
    // ensureMasteryCurrent owns the lapse landing.
    const poolLoaded = Boolean(descriptor.pool.length && descriptor.byId);
    const rawHistory = Array.isArray(store.history) ? store.history : [];
    const rawCursor = Number.isInteger(store.cursor) ? store.cursor : rawHistory.length - 1;
    const seenHistory = new Set();
    const keptHistory = [];
    let keptCursor = -1;
    rawHistory.forEach((id, index) => {
      if (typeof id !== "string" || !id || seenHistory.has(id)) return;
      if (poolLoaded && !descriptor.byId.has(id)) return;
      seenHistory.add(id);
      if (index <= rawCursor) keptCursor = keptHistory.length;
      keptHistory.push(id);
    });
    store.history = keptHistory;
    store.cursor = clamp(keptCursor, -1, store.history.length - 1);
    const answers = {};
    if (store.answers && typeof store.answers === "object" && !Array.isArray(store.answers)) {
      Object.entries(store.answers).forEach(([id, saved]) => {
        // Answers for ids outside the current pool (retired/renamed
        // questions) are dead weight that grew without bound; prune
        // them when the pool is loaded (pass 7). Pool answers pruned
        // from history by a lapse are kept — the core treats them as
        // seen, so they cannot be re-served locked or re-farmed.
        if (poolLoaded && !descriptor.byId.has(id)) return;
        if (saved && typeof saved === "object") {
          // A stored selection that is not one of the item's choices
          // (corrupt/legacy) is dropped, and correctness is re-derived
          // from a valid selection so feedback can never say Correct
          // over a wrong highlighted choice (pass 8). The answer
          // record itself stays, so the question cannot be re-farmed.
          const item = poolLoaded ? descriptor.byId.get(id) : null;
          const selected = typeof saved.selected === "string"
            && (!item || item.question.choices?.[saved.selected] != null)
            ? saved.selected : null;
          answers[id] = { correct: selected && item
              ? selected === item.question.correct_choice : saved.correct === true,
            delta: clamp(Math.round(Number.isFinite(Number(saved.delta))
              ? Number(saved.delta) : 0), -10, 10),
            ...(selected ? { selected } : {}),
            ...(saved.skipCeiling != null && Number.isFinite(Number(saved.skipCeiling))
              ? { skipCeiling: clamp(Math.round(Number(saved.skipCeiling)), 0, 100) } : {}) };
        }
      });
    }
    store.answers = answers;
    store.recent = (Array.isArray(store.recent) ? store.recent : [])
      .filter((value) => value === 0 || value === 1).slice(-6);
    store.sinceRise = Math.min(nonNegInt(store.sinceRise), 999);
    store.skipStreak = Math.min(nonNegInt(store.skipStreak), 99);
    const seenCorrect = {};
    if (store.seenCorrect && typeof store.seenCorrect === "object" && !Array.isArray(store.seenCorrect)) {
      Object.entries(store.seenCorrect).forEach(([id, at]) => {
        const when = Number.isFinite(Number(at)) ? Math.max(0, Math.floor(Number(at))) : 0;
        // Only the 12-answer repeat window is live (see core); older
        // entries are dead weight in localStorage (pass 6). Ids
        // outside the loaded pool are dead weight too — a corrupt
        // map of ghost ids all stamped "now" persisted unbounded
        // through dashboard visits (pass 8).
        if (id && when >= store.answered - 11
          && (!poolLoaded || descriptor.byId.has(id))) seenCorrect[id] = when;
      });
    }
    store.seenCorrect = seenCorrect;
    const exposureById = new Map(); // distinct questions, latest state wins
    (Array.isArray(store.exposure) ? store.exposure : [])
      .filter((entry) => entry && typeof entry === "object"
        && typeof entry.id === "string" && entry.id
        && (entry.v === -1 || entry.v === 0 || entry.v === 1)
        // Retired/ghost ids must not count as skipped exposures:
        // 40 ghost skips held the breadth ceiling at 47% and blocked
        // challenge rises for questions that no longer exist (pass 8).
        && (!poolLoaded || descriptor.byId.has(entry.id)))
      .forEach((entry) => {
        exposureById.delete(entry.id);
        exposureById.set(entry.id, { id: entry.id, v: entry.v });
      });
    store.exposure = [...exposureById.values()].slice(-40);
    const skipCounted = {};
    if (store.skipCounted && typeof store.skipCounted === "object" && !Array.isArray(store.skipCounted)) {
      // Keep counted skips for pool questions even when history no
      // longer holds them: a premium question skipped, pruned from
      // history on lapse, then re-served on re-unlock used to lose
      // its counted mark, so skipping it again re-counted the
      // exposure and could charge a second -1 (pass 8). The pool
      // bound keeps the map finite; a fresh cycle clears it in the
      // core, so cycle re-skips still count again by design. With
      // no pool loaded, fall back to the history bound.
      const keep = poolLoaded ? descriptor.byId : new Set(store.history);
      Object.keys(store.skipCounted).forEach((id) => {
        if (id && keep.has(id)) skipCounted[id] = 1;
      });
    }
    store.skipCounted = skipCounted;
    // Only the structured penalty notice the core itself sets survives;
    // stored text is never rendered (wording is generated at render).
    store.skipNotice = store.skipNotice && typeof store.skipNotice === "object"
      && store.skipNotice.kind === "penalty"
      ? { kind: "penalty", amount: 1 } : null;
    // Similar-next is same/easier than the missed question, whose
    // difficulty is diff + 1 by construction; a stored maxDiff beyond
    // that (corrupt/legacy) must not serve a harder similar question.
    // A focus no pool question carries (renamed tag / corrupt store)
    // can never be served, yet it capped the next 6 picks at the
    // missed difficulty while feedback honestly said no similar was
    // coming — clear the impossible promise (pass 8). A focus that
    // exists only above the current cap is kept for re-unlock.
    const pendingDiff = clamp(Math.round(finiteNumber(store.pendingSimilar?.diff, 1)) || 1, 1, 10);
    const pendingFocus = store.pendingSimilar && typeof store.pendingSimilar === "object"
      && typeof store.pendingSimilar.focus === "string"
      ? masteryNormalizeFocus(store.pendingSimilar.focus) : "";
    store.pendingSimilar = pendingFocus
      && (!poolLoaded || descriptor.pool.some((item) => item.focus === pendingFocus))
      ? { focus: pendingFocus,
          age: Math.min(nonNegInt(store.pendingSimilar.age), 99),
          diff: pendingDiff,
          maxDiff: clamp(Math.round(finiteNumber(store.pendingSimilar.maxDiff, pendingDiff + 1))
            || pendingDiff + 1, 1, Math.min(10, pendingDiff + 1)) }
      : null;
    return store;
  }
  function saveMastery() { writeJson(masteryKey, masteryProgress); }
  function ensureMasteryCurrent(descriptor) {
    const store = masteryStoreFor(descriptor, true);
    const cap = masteryCap(descriptor);
    let dirty = false;
    // Prune only what cannot be served now: unknown ids (data updated) and
    // above-cap items (entitlement lapsed — premium questions must not be
    // served on the free path). Score, answers and earned challenge stay.
    const kept = [];
    let keptCursor = -1;
    store.history.forEach((id, index) => {
      const item = descriptor.byId.get(id);
      if (!item || item.difficulty > cap.capDiff) return;
      // Pass 6: land on the same question the student was on, not on
      // whatever slides into the old cursor index after pruning (a
      // premium item before the cursor used to shift the landing one
      // question forward). If the current question itself was pruned,
      // land on the nearest kept question at or before it.
      if (index <= store.cursor) keptCursor = kept.length;
      kept.push(id);
    });
    if (kept.length !== store.history.length) {
      store.history = kept;
      store.cursor = keptCursor;
      dirty = true;
    }
    if (!masteryCurrentId(store)) {
      // Dirty only when a question was actually served: on an
      // unservable pool (empty / all premium) advance returns null
      // and every render used to rewrite localStorage for nothing.
      if (masteryAdvance(store, descriptor.pool, cap.capDiff, null, cap.capScore)) dirty = true;
    }
    if (dirty) saveMastery(); // renders alone must not rewrite storage
    return store;
  }
  function currentMasteryItem(descriptor, store) {
    const id = masteryCurrentId(store);
    return (id && descriptor?.byId.get(id)) || null;
  }
  function masterySimilarAvailable(descriptor, store, item, cap) {
    // The promise is bounded by the pending similar's own cap, not by
    // the question whose feedback is on screen: replaying an older,
    // harder wrong answer used to promise a similar next when the
    // only same-focus questions left were harder than the pending
    // cap, so Next served a different question (pass 9).
    const pendingCap = store.pendingSimilar?.focus === item.focus
      && Number.isFinite(Number(store.pendingSimilar.maxDiff))
      ? Number(store.pendingSimilar.maxDiff) : item.difficulty;
    const limit = Math.min(cap.capDiff, pendingCap);
    const seen = new Set(store.history || []);
    if (descriptor.pool.some((entry) => !seen.has(entry.id)
      && !store.answers[entry.id] // answered ghost cannot serve as similar (pass 7)
      && entry.focus === item.focus && entry.difficulty <= limit)) return true;
    // A skipped earlier question can also serve as the similar next.
    return store.history.some((id, index) => {
      const entry = descriptor.byId.get(id);
      return index !== store.cursor && entry && !store.answers[id]
        && entry.focus === item.focus && entry.difficulty <= limit;
    });
  }
  function masteryGradeStats() {
    const descriptors = masteryDescriptorsForGrade();
    let answered = 0, total = 0, scoreSum = 0, mastered = 0;
    descriptors.forEach((descriptor) => {
      const store = masteryStoreFor(descriptor);
      answered += store.answered || 0;
      total += descriptor.pool.length;
      scoreSum += store.score || 0;
      if (store.score >= 100) mastered += 1;
    });
    return { skillCount: descriptors.length, answered, total, mastered,
      averageMastery: descriptors.length ? Math.round(scoreSum / descriptors.length) : 0 };
  }
  function masteryDotsHtml(store, cap) {
    const effective = Math.min(store.diff, cap.capDiff);
    const dots = Array.from({ length: 10 }, (_, i) => {
      const n = i + 1;
      const cls = n <= effective ? "on" : n > cap.capDiff ? "locked" : "";
      return `<span class="mastery-dot ${cls}"></span>`;
    }).join("");
    return `<span class="mastery-dots" role="img" aria-label="Challenge ${effective} of 10${cap.unlocked ? "" : `, ${cap.capDiff > MASTERY_FREE_CAP_DIFF ? "your plan" : "free path"} up to ${cap.capDiff}`}">${dots}</span>`;
  }
  function masteryCapNoteHtml(cap, store) {
    if (cap.unlocked) return "";
    const preserved = store && store.score > cap.capScore
      ? ` Your earned ${store.score}% is kept safe and will keep rising with premium.` : "";
    return `<p class="mastery-cap-note">${cap.capDiff > MASTERY_FREE_CAP_DIFF ? "Your plan" : "Free path"}: challenge up to ${cap.capDiff} dots and mastery up to ${cap.capScore}%. Premium unlocks the harder challenge needed to reach Mastered (100%).${preserved}</p>`;
  }
  function masterySkipNoteHtml(store, cap, saved) {
    // Visible skip cost (pass 5): shown in the player status whenever
    // the -1 penalty was just applied and/or the breadth ceiling is the
    // binding limiter. It is a note, never a gate: Previous/Next stay
    // free, and the wording says so. The breadth line is suppressed
    // when this question's feedback already explains the same pause.
    const lines = [];
    if (store.skipNotice?.kind === "penalty") {
      lines.push(`<strong>Skip note:</strong> You can always skip and come back — Previous and Next stay free. Several recent questions were skipped, so mastery went down by 1 point this time. Trying some skipped questions helps it rise again.`);
    }
    const breadth = masterySkipStatus(store, cap.capDiff, cap.capScore);
    // Standing note only when the pause is at hand (pass 6 `near`);
    // far below the ceiling it nagged on every surface. Gain-cut
    // feedback attribution still uses full `binding` in the core.
    if (breadth.near && saved?.skipCeiling == null) {
      lines.push(store.score >= breadth.ceiling
        ? `<strong>Skip pause:</strong> Many recent questions were skipped, so mastery will not rise further for now, even on correct answers. You can keep skipping — Previous and Next stay free — but trying some skipped questions (Previous helps you find them) and answering most new questions will lift this pause.`
        : `<strong>Skip pause ahead:</strong> Many recent questions were skipped, so mastery can rise to ${breadth.ceiling}% and then pauses until more of the questions you meet are tried. You can keep skipping — Previous and Next stay free — and trying skipped questions lifts the pause sooner.`);
    }
    if (!lines.length) return "";
    return `<div class="mastery-skip-note" role="status" aria-live="polite">${lines.map((line) => `<p>${line}</p>`).join("")}</div>`;
  }
  function masteryCardHtml(descriptor) {
    const store = masteryStoreFor(descriptor);
    const cap = masteryCap(descriptor);
    const mastered = store.score >= 100;
    return `
      <p class="access-line">${mastered ? "🏆 Mastered" : `Mastery ${store.score}%`}${cap.unlocked ? "" : ` · ${cap.capDiff > MASTERY_FREE_CAP_DIFF ? "up to" : "free up to"} ${cap.capScore}%`}</p>
      <div class="selection-progress-row">
        <div class="card-progress mastery-progress" aria-label="Mastery ${store.score}%"><span style="width: ${store.score}%"></span></div>
        <span>${store.answered || 0} answered</span>
      </div>`;
  }
  function renderMasteryChoices(item, saved) {
    return Object.entries(item.question.choices || {})
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([letter, text]) => {
        const selected = saved?.selected === letter;
        const correct = item.question.correct_choice === letter;
        let className = "choice-button";
        if (saved && selected && correct) className += " correct";
        else if (saved && selected && !correct) className += " incorrect";
        else if (saved && correct) className += " correct";
        return `
          <button class="${className}" type="button" data-action="mastery-answer" data-item="${escapeHtml(item.id)}" data-choice="${letter}" aria-pressed="${selected ? "true" : "false"}" ${saved ? "disabled" : ""}>
            <span class="choice-letter">${letter}</span>
            <span>${richText(text)}</span>
          </button>`;
      }).join("");
  }
  function renderMasteryFeedback(item, saved, cap, descriptor, store) {
    if (!saved) return "";
    const question = item.question;
    const correctText = question.choices?.[question.correct_choice] || "";
    const delta = Number(saved.delta) || 0;
    const deltaText = delta > 0 ? `+${delta} mastery` : delta < 0 ? `${delta} mastery` : "mastery unchanged";
    return `
      <div class="feedback ${saved.correct ? "correct" : "incorrect"} mastery-feedback">
        <strong>${saved.correct ? "✅ Correct!" : "💪 Not yet."}</strong> ${deltaText}.
        ${saved.correct ? "" : `Correct answer: <b>${escapeHtml(question.correct_choice)}. ${escapeHtml(correctText)}</b>`}
        ${question.rationale ? `<p>${escapeHtml(question.rationale)}</p>` : ""}
        ${question.text_evidence ? `<p><strong>Evidence:</strong> ${escapeHtml(question.text_evidence)}</p>` : ""}
        ${saved.correct ? "" : store?.pendingSimilar?.focus === item.focus
            && store.cursor < store.history.length - 1 && descriptor
            && masterySimilarAvailable(descriptor, store, item, cap)
          ? `<p><b>A similar question is coming</b> — after the questions you have already seen, same part of the skill, so you can master it.</p>`
          : store?.pendingSimilar?.focus === item.focus && descriptor
              && masterySimilarAvailable(descriptor, store, item, cap)
            ? `<p><b>Next question will be a similar one</b> — same part of the skill, so you can master it.</p>`
            : `<p><b>Keep practising this part of the skill</b> — use the evidence above on the next question.</p>`}
        ${saved.correct && saved.skipCeiling != null
          ? delta === 0
            ? `<p><b>Skip pause:</b> that answer was correct, but mastery did not rise because many recent questions were skipped. Trying some skipped questions (Previous helps you find them) and answering most new questions will lift the pause. Previous and Next stay free.</p>`
            : `<p><b>Skip pause:</b> mastery rose by less than usual because many recent questions were skipped, so it pauses at ${saved.skipCeiling}% until more of the questions you meet are tried. Trying skipped questions lifts the pause sooner. Previous and Next stay free.</p>`
          : saved.correct && delta === 0 && !cap.unlocked && store && store.score > cap.capScore
          ? `<p>Your earned ${store.score}% is kept safe. Premium unlocks the harder challenge so it can keep rising to 100%.</p>`
          : saved.correct && delta === 0 && !cap.unlocked && store && store.score >= cap.capScore
            ? `<p>You are at the ${cap.capDiff > MASTERY_FREE_CAP_DIFF ? "mastery cap for your plan" : "free mastery cap"} (${cap.capScore}%). Premium unlocks harder challenge to keep rising to 100%.</p>`
            : saved.correct && delta === 0
              ? `<p>You are at the top of this challenge level. Keep getting most questions right to raise the challenge and unlock more mastery.</p>` : ""}
      </div>`;
  }
  function renderMasteryPlayer() {
    if (state.track !== "skills") return renderDashboard();
    const descriptor = currentMasteryDescriptor();
    const emptyMastery = `<div class="empty-state"><p>No questions are available for this skill yet.</p>
      <button class="nav-button primary" type="button" data-action="dashboard">Back to Skills</button></div>`;
    if (!descriptor || !descriptor.pool.length) return emptyMastery;
    const store = ensureMasteryCurrent(descriptor);
    const cap = masteryCap(descriptor);
    const item = currentMasteryItem(descriptor, store);
    if (!item) return emptyMastery;
    const question = item.question;
    const saved = store.answers[item.id] || null;
    const mastered = store.score >= 100;
    return `
      <div class="assessment-player mastery-player" data-player="mastery">
        <section class="assessment-header">
          <button class="back-button" type="button" data-action="mastery-back">Back</button>
          <div>
            <p class="practice-kicker">${escapeHtml(syllabusLabel())} · Grade ${descriptor.grade} Reading Skills</p>
            <h2>${escapeHtml(descriptor.title)}</h2>
            <div class="practice-meta">Mastery path — correct answers raise mastery; getting most questions right raises the challenge. No fixed levels.</div>
          </div>
          <div class="mastery-score-box">
            <strong>${store.score}%</strong>
            <span>${mastered ? "🏆 Mastered" : "Mastery"}</span>
          </div>
        </section>
        <div class="mastery-status">
          <div class="progress-track mastery-progress" aria-label="Mastery ${store.score}%"><span style="width: ${store.score}%"></span></div>
          <div class="mastery-status-row">
            <span>Challenge ${masteryDotsHtml(store, cap)}</span>
            ${store.streak > 1 ? `<span>🔥 ${store.streak} in a row</span>` : ""}
            <span>${store.correct || 0}/${store.answered || 0} correct</span>
            ${descriptor.standardizedCount ? `<button class="listen-button" type="button" data-action="mastery-standardized">Standardized Test (${descriptor.standardizedCount})</button>` : ""}
            <button class="listen-button" type="button" data-action="mastery-reset">Reset skill</button>
          </div>
          ${masteryCapNoteHtml(cap, store)}
          ${masterySkipNoteHtml(store, cap, saved)}
        </div>
        <section class="assessment-grid">
          <article class="reader-panel">
            <div class="block-head">
              <h3>${escapeHtml(item.passageTitle)}</h3>
              <button class="listen-button" type="button" data-speak="${escapeHtml(item.passageReadAloud)}">Listen</button>
            </div>
            <div class="passage-text">${escapeHtml(item.passageText)}</div>
          </article>
          <div class="question-panel">
            <section class="question-block assessment-question-card" data-question-id="${escapeHtml(item.id)}">
              <div class="question-title">
                <div class="listen-row"><button class="listen-button" type="button" data-speak-question="${escapeHtml(item.id)}">Listen</button>${voicePickerHtml()}</div>
                <div>
                  <span class="question-count">Question ${store.cursor + 1} · ${store.answered || 0} answered</span>
                  ${question.illustration_src && (window.GS_ILLUSTRATIONS || window.G1_GS_ILLUSTRATIONS)?.[question.illustration_src] ? `<figure class="question-figure"><img class="question-illustration" src="${(window.GS_ILLUSTRATIONS || window.G1_GS_ILLUSTRATIONS)[question.illustration_src]}" alt="${escapeHtml(question.visual_alt || "")}" loading="lazy">${question.visual_caption ? `<figcaption>${escapeHtml(question.visual_caption)}</figcaption>` : ""}</figure>` : ""}
                  ${item.excerptInQuestion && question.excerpt ? `<p class="question-excerpt">${richText(question.excerpt)}</p>` : ""}
                  <p>${richText(question.stem)}</p>
                </div>
              </div>
              <div class="choice-list">${renderMasteryChoices(item, saved)}</div>
              <div class="question-action-bar">
                <button class="nav-button" type="button" data-action="mastery-prev" ${store.cursor === 0 ? "disabled" : ""}>Previous</button>
                <span>${store.answered || 0} answered</span>
                <button class="nav-button primary" type="button" data-action="mastery-next">${saved ? "Next Question" : "Skip / Next"}</button>
              </div>
              ${renderMasteryFeedback(item, saved, cap, descriptor, store)}
            </section>
          </div>
        </section>
      </div>`;
  }
  function renderMasteryDetail(selection) {
    const descriptor = masteryDescriptorSelection(selection);
    const store = masteryStoreFor(descriptor);
    const cap = masteryCap(descriptor);
    const standardized = selection.standardized_test?.questions || [];
    return `
      <div class="selection-shell app-detail-screen">
        <section class="selection-header detail-header">
          <button class="back-button" type="button" data-action="dashboard">Back</button>
          <div>
            <p class="practice-kicker">${escapeHtml(selection.curriculum)} - Grade ${selection.grade} Reading Skills</p>
            <h2>${escapeHtml(selection.title)}</h2>
            <div class="practice-meta">Mastery path — no fixed levels. Correct answers raise the challenge; a mistake brings a similar question.</div>
          </div>
          <div class="mastery-score-box">
            <strong>${store.score}%</strong>
            <span>${store.score >= 100 ? "🏆 Mastered" : "Mastery"}</span>
          </div>
        </section>
        <section class="detail-progress-panel">
          <div>
            <span class="section-label">Skill Mastery</span>
            <strong>${store.score}% · Challenge ${masteryDotsHtml(store, cap)}</strong>
          </div>
          <div class="progress-track mastery-progress" aria-label="Mastery ${store.score}%"><span style="width: ${store.score}%"></span></div>
          ${masteryCapNoteHtml(cap, store)}
          ${masterySkipNoteHtml(store, cap, null)}
        </section>
        <section class="selection-overview native-detail-grid">
          <article class="selection-text-card app-reader-card">
            <div class="block-head">
              <h3>How it works</h3>
              <button class="listen-button" type="button" data-speak="${escapeHtml(selection.read_aloud)}">Listen</button>
            </div>
            <p>Answer questions one at a time. Correct answers raise your mastery, and getting most of your recent questions right raises the challenge. A mistake shows the correct answer with evidence, then a similar question on the same part of the skill. Previous and Next are always free — you may skip and come back; skipped questions return after a few skips. Skipping does not lower the challenge, but skipped questions count as not yet answered: the challenge rises only when most questions you meet are answered correctly, and The first few skips are free; skipping many recent questions can lower mastery by 1 point at a time or pause it — a note in the player tells you whenever that happens. Trying a skipped question later always helps.</p>
            <div class="module-metrics">
              <span>${formatNumber(descriptor.pool.length)} questions in the pool</span>
              <span>${store.answered || 0} answered</span>
              <span>${store.correct || 0} correct</span>
            </div>
          </article>
          <div class="selection-question-list app-detail-actions">
            <button class="module-action primary" type="button" data-action="start-mastery">${store.answered ? "Continue Mastery" : "Start Mastery"}</button>
            ${standardized.length ? renderStandardizedStartCard(selection, standardized) : ""}
            <button class="nav-button" type="button" data-action="mastery-reset">Reset this skill's mastery</button>
          </div>
        </section>
      </div>`;
  }
  function masteryPlayerOpen() {
    // The mastery player renders in three shells: its own view, the
    // Into/Obelas skills assessment shell, and the Savvas practice
    // shell when not in the standardized check. Answer/navigation
    // handlers must only act while one of those is on screen: a stale
    // button on the dashboard/detail used to answer a question never
    // shown and to skip (with exposure/penalty) off-screen (pass 9).
    // Previous/Next inside the player are untouched and never gated.
    if (state.track !== "skills") return false;
    if (state.view === "mastery") return true;
    if (state.view === "selection") {
      return state.selectionStage === "assessment"
        && state.selectionMode !== "standardized"
        && currentSelection()?.track === "skills";
    }
    return state.view === "practice"
      && !(state.skillMode === "standardized" && state.level === 11);
  }
  function chooseMasteryAnswer(itemId, choice) {
    if (!masteryPlayerOpen()) return;
    const descriptor = currentMasteryDescriptor();
    if (!descriptor) return;
    const store = ensureMasteryCurrent(descriptor);
    const item = descriptor.byId.get(itemId);
    const cap = masteryCap(descriptor);
    // Only the question on screen can be answered, with one of its
    // real choices: a stale/tampered button for another pool item
    // used to count mastery for a question never shown (creating an
    // answered ghost), and an invalid choice letter counted as a
    // wrong answer (pass 8).
    if (!item || itemId !== masteryCurrentId(store)
      || item.question.choices?.[choice] == null
      || item.difficulty > cap.capDiff || store.answers[itemId]) return; // answered once: mastery counts once
    const correct = choice === item.question.correct_choice;
    const result = masteryApplyAnswer(store, item, correct, cap.capDiff, cap.capScore);
    if (result.counted && store.answers[itemId]) store.answers[itemId].selected = choice;
    const record = { selected: choice, correct, answered_at: new Date().toISOString() };
    if (!descriptorStandardizedIds(descriptor).has(itemId)) {
      if (descriptor.kind === "savvas") progress[itemId] = record; else selectionProgress[itemId] = record;
    }
    saveMastery();
    saveState();
    speakFeedback(correct);
    render({ direction: "fade" });
  }
  function moveMastery(delta) {
    if (!masteryPlayerOpen()) return;
    const descriptor = currentMasteryDescriptor();
    if (!descriptor) return;
    const store = ensureMasteryCurrent(descriptor);
    const cap = masteryCap(descriptor);
    if (delta < 0) masteryBack(store); else masteryAdvance(store, descriptor.pool, cap.capDiff, null, cap.capScore);
    saveMastery();
    stopSpeech(false);
    render({ direction: delta < 0 ? "pop" : "push" });
  }
  function descriptorStandardizedIds(descriptor) {
    // Ids owned by the separate standardized check. A pool question
    // sharing one of these ids must never overwrite/delete the
    // standardized record through the mastery mirror (pass 10).
    const ids = new Set();
    (descriptor?.selection?.standardized_test?.questions || [])
      .forEach((question) => { if (question.item_id) ids.add(question.item_id); });
    const skill = descriptor?.skill;
    if (skill) {
      const stdUnit = (skill.units || []).find((unit) => Number(unit.level) === 11);
      flatSkillItems(stdUnit).forEach((entry) => {
        if (entry.question.item_id) ids.add(entry.question.item_id);
      });
      (skill.standardized_test?.passages || []).forEach((passage) =>
        (passage.questions || []).forEach((question) => {
          if (question.item_id) ids.add(question.item_id);
        }));
      (skill.standardized_test?.questions || []).forEach((question) => {
        if (question.item_id) ids.add(question.item_id);
      });
    }
    return ids;
  }
  function clearMasteryItemRecords(descriptor) {
    const standardizedIds = descriptorStandardizedIds(descriptor);
    descriptor.pool.forEach((item) => {
      if (standardizedIds.has(item.id)) return;
      delete progress[item.id];
      delete selectionProgress[item.id];
    });
  }
  function resetMasterySkill() {
    const descriptor = currentMasteryDescriptor();
    if (!descriptor) return;
    delete masteryProgress[descriptor.key];
    clearMasteryItemRecords(descriptor);
    saveMastery();
    saveState();
    closeModal();
    showToast("Skill mastery reset");
    render({ direction: "fade" });
  }
  function resetMasteryGrade() {
    masteryDescriptorsForGrade().forEach((descriptor) => {
      delete masteryProgress[descriptor.key];
      clearMasteryItemRecords(descriptor);
    });
    saveMastery();
    saveState();
    closeModal();
    showToast("Reading Skills mastery reset for this grade");
    render({ direction: "fade" });
  }
  function showMasteryResetModal(scope) {
    showModal({
      title: scope === "grade" ? "Reset Reading Skills mastery?" : "Reset this skill's mastery?",
      body: scope === "grade"
        ? "This clears mastery scores for every Reading Skill in this syllabus and grade on this device."
        : "This clears this skill's mastery score and answered questions on this device.",
      actions: `
        <button class="nav-button" type="button" data-layer-close="modal">Cancel</button>
        <button class="nav-button destructive" type="button" data-action="${scope === "grade" ? "mastery-reset-grade-now" : "mastery-reset-now"}">Reset Mastery</button>`,
    });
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

  function canAccessSkillLevel(level, skillPackage, grade) {
    if (isFreeLevel(level)) return true;
    const skill = skillPackage || currentSkillPackage();
    return effectiveEntitlements().some((entitlement) => {
      // Respect the entitlement's level range, as the selection path
      // already does; a levels 4-6 plan must not unlock 7-10.
      const levelFrom = Number(entitlement.level_from || premiumLevelStart);
      const levelTo = Number(entitlement.level_to || 10);
      if (Number(level) < levelFrom || Number(level) > levelTo) return false;
      if (entitlement.entitlement_type === "all_access") return true;
      if (entitlement.entitlement_type === "grade"
        && Number(entitlement.grade) === Number(grade ?? state.grade)) return true;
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
    writeJson(masteryKey, masteryProgress);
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
    const saved = storageGet(voiceKey);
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
    const speed = storageGet("passagePathSpeed") || "slow";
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
    const normal = storageGet("passagePathSpeed") === "normal";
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
        if (cleaned.length <= 180) return [cleaned];
        const sentences = cleaned.match(/[^.!?]+[.!?]+/g) || [];
        // Keep a final fragment with no end punctuation: the sentence
        // split used to drop the tail of long Listen text (pass 10).
        const tail = cleaned.slice(sentences.join("").length).trim();
        return [...sentences.map((part) => part.trim()), tail].filter(Boolean);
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
    if (question.choices_not_read_aloud || question.do_not_read_choices
      || question.listen_flag === "do_not_read_choices" || question.listen_safe === false) {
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
    document.querySelectorAll(".br-sentence.speaking").forEach((el) => el.classList.remove("speaking"));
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
    const screenName = state.view === "practice" ? "practice" : state.view === "selection" ? "selection" : state.view === "info" ? "info" : state.view === "intro" ? "intro" : state.view === "mastery" ? "mastery" : state.view === "buildreading" ? "buildreading" : "home";
    const direction = options.direction || (lastScreenName && lastScreenName !== screenName ? "push" : "fade");
    const screenHtml = screenName === "practice"
      ? renderPracticeShell()
      : screenName === "selection"
        ? renderSelectionShell()
        : screenName === "info"
          ? renderInfoScreen()
          : screenName === "intro"
            ? renderIntro()
            : screenName === "mastery"
              ? renderMasteryPlayer()
              : screenName === "buildreading"
                ? renderBuildReadingScreen()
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
    if (syllabus === "build") return track === "selections" ? "reading" : "grammar";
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
      { id: "skills", cls: "skills", icon: "🧭", title: "Reading Skills", meta: "Main idea, inference, evidence & more — mastery path, challenge rises as you succeed",
        sample: "Bees visit flowers. They carry pollen from flower to flower, helping new plants grow.", q: "What is the main idea?", choices: ["Bees help plants grow", "Bees sleep all day", "Flowers are boats"], answer: 0 },
      { id: "grammar", cls: "grammar", icon: "🧩", title: "Grammar", meta: "Apply the week's lesson in new sentences",
        sample: "The happy dog runs in the park.", q: "Which word names an animal?", choices: ["happy", "dog", "runs"], answer: 1 },
      { id: "spelling", cls: "spelling", icon: "🔤", title: "Spelling", meta: "Exact book words · listen, choose, master",
        sample: "Listen to the word in your head: mat.", q: "Which choice spells the word correctly?", choices: ["matt", "mat", "nat"], answer: 1 },
    ];
    if (isBuild()) {
      tracks.splice(0, tracks.length,
        { id: "grammar", cls: "grammar", icon: "🧩", title: "Grammar", meta: "77 topics in 8 stages · explanation, then practice step by step",
          sample: "The young baker opened the shop.", q: "Which words tell us who the sentence is about?", choices: ["opened the shop", "The young baker", "the shop"], answer: 1 },
        { id: "selections", cls: "reading", icon: "📖", title: "Reading", meta: "100 levels · 1,000 graded texts · 5 questions each",
          sample: "Maya climbs the lighthouse steps. The big door is shut tight. She cannot find the brass key.", q: "What can Maya not find?", choices: ["The brass key", "The lighthouse", "The big door"], answer: 0 },
        { id: "spelling", cls: "spelling", icon: "🔤", title: "Spelling", meta: "Step-by-step spelling · coming soon", soon: true,
          sample: "Spelling is being prepared.", q: "Coming soon", choices: ["Soon"], answer: 0 },
        { id: "skills", cls: "skills", icon: "🧭", title: "Vocabulary", meta: "Words in context · coming soon", soon: true,
          sample: "Vocabulary is being prepared.", q: "Coming soon", choices: ["Soon"], answer: 0 });
    } else if (isLessonSyllabus()) {
      tracks[0].meta = "Lessons · Vocabulary → First Read → Close Read";
      tracks[1].meta = "One skill at a time — mastery path, no fixed levels";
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
          <small>Grades 1–5 live · reading, skills, grammar &amp; spelling</small>
        </button>
        <button class="intro-card intro-build${isBuild() ? " selected" : ""}" type="button" data-action="intro-syllabus" data-syllabus="build" aria-pressed="${isBuild()}">
          <span class="intro-badge">LIVE · GRAMMAR + READING</span><b>Build Your English</b>
          <small>For every learner · Grammar 77 topics · Reading 100 levels, 1,000 texts · Spelling &amp; Vocabulary coming soon</small>
        </button>

        <h2 class="intro-step">2 · ${isBuild() ? "Your path" : "Choose your grade"}</h2>
        <div class="intro-grades" role="group" aria-label="Choose grade">
          ${gradesForSyllabus().map((grade) => {
            const soon = false;
            return `
            <button class="intro-grade intro-stone intro-g${grade}${grade === state.grade && introGradeChosen && !soon ? " selected" : ""}${soon ? " intro-grade-soon" : ""}" type="button"
              data-action="${soon ? "intro-soon" : "intro-grade"}" data-grade="${grade}" data-name="${syllabusLabel()} Grade ${grade}" aria-pressed="${grade === state.grade && introGradeChosen && !soon}">${isBuild() ? "Start" : `G${grade}`}${soon ? "<small>SOON</small>" : ""}</button>`;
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
          <p class="intro-sample-kicker">Sample${isBuild() ? "" : ` · Grade ${state.grade}`} · ${preview.title}</p>
          <p class="intro-sample-text">${preview.sample}</p>
          <p class="intro-sample-q">${preview.q}</p>
          <div class="intro-sample-choices">
            ${preview.choices.map((c, i) => `<button type="button" data-action="intro-sample" data-index="${i}" class="${introSampleAnswered === String(i) ? (i === preview.answer ? "right" : "wrong") : ""}">${c}</button>`).join("")}
          </div>
          ${introSampleAnswered !== "" ? `<p class="intro-sample-feedback">${Number(introSampleAnswered) === preview.answer ? "⭐ Well done! That is how it feels." : "Good try — tap the green idea and try again."}</p>` : ""}
          ${preview.soon
            ? `<button class="intro-start" type="button" data-action="intro-soon" data-name="${syllabusLabel()} ${preview.title}">${preview.title} — Coming Soon</button>`
            : `<button class="intro-start" type="button" data-action="intro-track" data-track="${preview.id}">Start ${preview.title} →</button>`}
        </div>` : `<p class="intro-chosen">Your path: ${syllabusLabel()}${isBuild() ? "" : ` → Grade ${state.grade}`} → tap a track to preview a sample.</p>`}
        ${renderSecondaryFooter()}
      </section>
    `;
  }


  // ---- Build Your English: Reading (v172) ----
  // 100 levels x 10 texts x 5 questions. Band data (10 levels each) is
  // fetched lazily as JSON only when a level is opened, so opening the
  // app or the Grammar branch never downloads reading texts.
  const buildReadingProgressKey = "passagePathBuildReadingProgress";
  let buildReadingProgress = plainObject(readJson(buildReadingProgressKey, {}));
  const buildReadingBands = {}; // band -> {status:"loading"|"ready"|"error", data}
  const buildBandOf = (level) => Math.min(10, Math.max(1, Math.ceil(level / 10)));
  function buildReadingAnsweredCount() {
    return Object.values(buildReadingProgress).reduce((n, rec) => n + (rec && typeof rec === "object" ? Object.keys(rec).length : 0), 0);
  }
  function ensureBuildBand(band) {
    const entry = buildReadingBands[band];
    if (entry && entry.status !== "error") return entry;
    const fresh = { status: "loading", data: null };
    buildReadingBands[band] = fresh;
    fetch(`data/build-reading-band-${String(band).padStart(2, "0")}.json?v=br172`)
      .then((r) => { if (!r.ok) throw new Error("load"); return r.json(); })
      .then((data) => { fresh.status = "ready"; fresh.data = data; if (state.view === "buildreading") render({ direction: "fade" }); })
      .catch(() => { fresh.status = "error"; if (state.view === "buildreading") render({ direction: "fade" }); });
    return fresh;
  }
  function buildLevelData(level) {
    const entry = ensureBuildBand(buildBandOf(level));
    if (entry.status !== "ready") return { entry, levelData: null };
    return { entry, levelData: (entry.data.levels || []).find((l) => l.level === level) || null };
  }
  function buildTextScore(textId) {
    const rec = buildReadingProgress[textId] || {};
    return Object.keys(rec).length;
  }
  function renderBuildReadingDashboard() {
    const answered = buildReadingAnsweredCount();
    const bands = [];
    for (let band = 1; band <= 10; band += 1) {
      const levels = [];
      for (let level = (band - 1) * 10 + 1; level <= band * 10; level += 1) {
        levels.push(`<button class="br-level br-band-${band}${level === state.buildReadingLevel ? " current" : ""}" type="button" data-action="build-reading-level" data-level="${level}" aria-label="Reading level ${level}">${level}</button>`);
      }
      bands.push(`<div class="br-band"><div class="br-band-head"><strong>Levels ${(band - 1) * 10 + 1}–${band * 10}</strong><span>${band <= 2 ? "Starter" : band <= 4 ? "Growing" : band <= 6 ? "Confident" : band <= 8 ? "Advanced" : "Expert"} · 100 texts</span></div><div class="br-levels">${levels.join("")}</div></div>`);
    }
    return `
      <article class="selection-hero app-feature-card">
        <div class="module-topline"><span class="module-code rose">RD</span><span class="status-pill ready">Live · 100 levels</span></div>
        <h3>Build Your English · Reading</h3>
        <p>1,000 graded texts, ten at every level, five questions on each. Read the whole text, listen sentence by sentence, tap any sentence to hear from there, and use the highlighted vocabulary.</p>
        <div class="module-metrics"><span>100 levels</span><span>1,000 texts</span><span>5,000 questions</span><span>${answered}/5,000 answered</span></div>
        <button class="module-action primary" type="button" data-action="build-reading-level" data-level="${state.buildReadingLevel}">Continue Level ${state.buildReadingLevel}</button>
      </article>
      <div class="br-bands">${bands.join("")}</div>`;
  }
  function brHighlightVocab(sentence, vocabulary) {
    let html = escapeHtml(sentence);
    (vocabulary || []).forEach((v) => {
      const word = String(v.word || "").trim();
      if (!word) return;
      const esc = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`\\b(${esc}(?:s|es|ed|ing|d)?)\\b`, "i");
      html = html.replace(re, `<mark class="br-vocab" title="${escapeHtml(v.definition || "")}">$1</mark>`);
    });
    return html;
  }
  function renderBuildReadingScreen() {
    const level = state.buildReadingLevel;
    const { entry, levelData } = buildLevelData(level);
    const head = `
      <section class="dashboard-shell app-home grade-1">
        <div class="br-topbar">
          <button class="back-button" type="button" data-action="${state.buildReadingTextId ? "build-reading-texts" : "dashboard"}">Back</button>
          <div><p class="practice-kicker">Build Your English · Reading</p><h2>Level ${level}${levelData?.cefr ? ` <span class="br-cefr">${escapeHtml(levelData.cefr)}</span>` : ""}</h2></div>
        </div>`;
    if (entry.status === "loading") return `${head}<div class="empty-state">Loading Level ${level} texts…</div></section>`;
    if (entry.status === "error" || !levelData) return `${head}<div class="empty-state"><p>These texts could not load. Check your connection and try again.</p><button class="module-action primary" type="button" data-action="build-reading-retry">Try again</button></div></section>`;
    const text = (levelData.texts || []).find((t) => t.id === state.buildReadingTextId);
    if (!text) {
      const cards = (levelData.texts || []).map((t, i) => {
        const done = buildTextScore(t.id);
        return `<article class="mini-card clickable selection-app-card br-text-card" role="button" tabindex="0" data-action="build-reading-text" data-text="${escapeHtml(t.id)}">
          <span class="module-code ${["teal","blue","amber","rose","green"][i % 5]}">${i + 1}</span>
          <div class="selection-card-copy"><p class="unit-week">${escapeHtml(t.genre)} · ${t.words} words</p><h3>${escapeHtml(t.title)}</h3>
          <p>${done ? `${done}/5 questions answered` : "5 questions · highlighted vocabulary · listen along"}</p></div>
          <span class="status-pill ${done === 5 ? "ready" : "soft"}">${done === 5 ? "Done ✓" : done ? "Continue" : "Ready"}</span></article>`;
      }).join("");
      return `${head}<div class="selection-grid native-selection-grid">${cards}</div>${renderSecondaryFooter()}</section>`;
    }
    const qIndex = Math.min(4, Math.max(0, state.buildReadingQ));
    const question = text.questions[qIndex];
    const record = buildReadingProgress[text.id] || {};
    const selected = record[qIndex];
    const answeredAll = Object.keys(record).length === 5;
    const correctCount = text.questions.filter((q, i) => record[i] === q.answer_index).length;
    const paragraphs = (text.paragraphs && text.paragraphs.length ? text.paragraphs : [text.sentences.map((_, i) => i)])
      .map((idxs) => `<p class="br-para${text.genre === "Poem" ? " br-poem" : ""}">${idxs.map((i) => `<span class="br-sentence" role="button" tabindex="0" data-action="build-reading-sentence" data-index="${i}" title="Tap to listen from here">${brHighlightVocab(text.sentences[i] || "", text.vocabulary)}</span>`).join(" ")}</p>`).join("");
    const letters = ["A", "B", "C", "D"];
    const choices = question.choices.map((choice, i) => {
      const cls = selected == null ? "" : i === question.answer_index ? " correct" : i === selected ? " incorrect" : "";
      return `<button class="choice-button${cls}${selected === i ? " selected" : ""}" type="button" data-action="build-reading-answer" data-index="${i}" aria-pressed="${selected === i}"><span class="choice-letter">${letters[i]}</span><span>${escapeHtml(choice)}</span></button>`;
    }).join("");
    const feedback = selected == null ? "" : `<div class="feedback ${selected === question.answer_index ? "correct" : "incorrect"}" role="status">
        <p><strong>${selected === question.answer_index ? "⭐ Well done!" : "Good try."}</strong>${selected === question.answer_index ? "" : ` Correct answer: <b>${escapeHtml(question.choices[question.answer_index])}</b>`}</p>
        ${question.explanation ? `<p>${escapeHtml(question.explanation)}</p>` : ""}</div>`;
    const dots = text.questions.map((q, i) => `<button class="br-dot${i === qIndex ? " current" : ""}${record[i] != null ? (record[i] === q.answer_index ? " right" : " wrong") : ""}" type="button" data-action="build-reading-q" data-index="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join("");
    const textIdx = levelData.texts.findIndex((t) => t.id === text.id);
    return `${head}
      <div class="br-player">
        <article class="br-text-panel app-feature-card">
          <div class="module-topline"><span class="module-code rose">${textIdx + 1}/10</span><span class="status-pill soft">${escapeHtml(text.genre)}</span></div>
          <h3>${escapeHtml(text.title)}</h3>
          ${text.genre === "News Report" ? `<p class="br-note">A practice report written for learning.</p>` : ""}
          <div class="br-listen-row"><button class="listen-button" type="button" data-action="build-reading-listen">🔊 Listen to the text</button>${voicePickerHtml()}</div>
          <p class="br-hint">Tap any sentence to listen from there. Highlighted words are your vocabulary.</p>
          <div class="br-text">${paragraphs}</div>
          ${(text.vocabulary || []).length ? `<div class="br-vocab-list"><h4>Vocabulary</h4>${text.vocabulary.map((v) => `<p><mark class="br-vocab">${escapeHtml(v.word)}</mark> — ${escapeHtml(v.definition || "")}</p>`).join("")}</div>` : ""}
        </article>
        <section class="br-question-panel app-feature-card">
          <div class="br-dots" role="group" aria-label="Questions">${dots}</div>
          <p class="practice-kicker">Question ${qIndex + 1} of 5 · ${escapeHtml(question.type || "")}</p>
          ${question.excerpt ? `<p class="question-excerpt">${escapeHtml(question.excerpt)}</p>` : ""}
          <h3 class="br-stem">${escapeHtml(question.stem)}</h3>
          <div class="br-listen-row"><button class="listen-button" type="button" data-action="build-reading-listen-q">🔊 Listen to the question</button></div>
          <div class="choice-list">${choices}</div>
          ${feedback}
          ${answeredAll ? `<div class="feedback neutral"><p><strong>Text complete: ${correctCount}/5 correct.</strong> ${correctCount === 5 ? "Perfect reading! ⭐" : "Re-read the text and try the ones you missed."}</p></div>` : ""}
          <div class="br-nav">
            <button class="nav-button" type="button" data-action="build-reading-prev" ${qIndex === 0 ? "disabled" : ""}>Previous</button>
            <button class="nav-button primary" type="button" data-action="build-reading-next" ${qIndex === 4 ? "disabled" : ""}>Next</button>
          </div>
          <div class="br-nav">
            <button class="nav-button" type="button" data-action="build-reading-texts">All texts in Level ${level}</button>
            ${textIdx < 9 ? `<button class="nav-button" type="button" data-action="build-reading-text" data-text="${escapeHtml(levelData.texts[textIdx + 1].id)}">Next text →</button>` : level < 100 ? `<button class="nav-button" type="button" data-action="build-reading-level" data-level="${level + 1}">Level ${level + 1} →</button>` : ""}
          </div>
        </section>
      </div>
      ${renderSecondaryFooter()}</section>`;
  }
  function speakBuildReadingFrom(fromIndex) {
    const level = state.buildReadingLevel;
    const { levelData } = buildLevelData(level);
    const text = levelData?.texts.find((t) => t.id === state.buildReadingTextId);
    if (!text) return;
    if (!("speechSynthesis" in window)) { showToast("Read-aloud is not available in this browser."); return; }
    const token = ++speechQueueToken;
    window.speechSynthesis.cancel();
    if (speechPauseTimer) clearTimeout(speechPauseTimer);
    const voice = selectedVoice();
    const normal = storageGet("passagePathSpeed") === "normal";
    const rate = Math.min(0.98, 0.7 + (level / 100) * 0.26 + (normal ? 0.12 : 0));
    const pauseMs = level <= 20 ? 600 : level <= 50 ? 450 : 320;
    let index = Math.max(0, fromIndex || 0);
    const speakNext = () => {
      if (token !== speechQueueToken) return;
      document.querySelectorAll(".br-sentence.speaking").forEach((el) => el.classList.remove("speaking"));
      if (index >= text.sentences.length) { setAudioActive(false); return; }
      const el = document.querySelector(`.br-sentence[data-index="${index}"]`);
      if (el) { el.classList.add("speaking"); el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      const utterance = new SpeechSynthesisUtterance(cleanSpeechText(text.sentences[index]).replace(/_+/g, " "));
      if (voice) { utterance.voice = voice; utterance.lang = voice.lang; } else utterance.lang = "en-US";
      utterance.rate = rate;
      index += 1;
      utterance.onend = () => { speechPauseTimer = setTimeout(speakNext, pauseMs); };
      utterance.onerror = () => { if (token === speechQueueToken) speechPauseTimer = setTimeout(speakNext, pauseMs); };
      activeUtterance = utterance;
      window.speechSynthesis.speak(utterance);
    };
    setAudioActive(true);
    showToast("Reading aloud — tap a sentence to start there");
    speakNext();
  }

  function renderDashboard() {
    const skillStats = gradeSkillStats(state.grade);
    const selectionGradeStatsValue = gradeSelectionStats(state.grade);
    const usingSkills = state.track === "skills";
    const masteryStats = usingSkills ? masteryGradeStats() : null;
    const stats = usingSkills ? masteryStats : selectionGradeStatsValue;
    const currentPercent = usingSkills ? masteryStats.averageMastery : selectionCompletionPercent(state.grade);
    const unitLabel = usingSkills || state.track === "skills" ? "skills" : isLessonSyllabus() ? "lessons" : state.track === "grammar" || state.track === "spelling" ? "lessons" : "selections";
    return `
      <section class="dashboard-shell app-home grade-${state.grade}">
        <section class="hero-band app-home-summary">
          <div class="hero-copy">
            <span class="kicker">${isBuild() ? `Build Your English · ${state.track === "selections" ? "Reading" : "Grammar"}` : `${syllabusLabel()} · Grade ${state.grade} Reading Studio`}</span>
            <h2>PassagePath</h2>
            <p>${isBuild() ? (state.track === "selections" ? "100 levels, 1,000 graded texts, five questions on every text" : "Grammar step by step: explanation, examples, then practice") : "Reading, Grammar and Spelling Assessments"}</p>
          </div>
          <div class="hero-meter" aria-label="${currentPercent}% ${usingSkills ? "average mastery" : "complete"}">
            <div class="meter-ring" style="--value: ${currentPercent}">
              <strong>${currentPercent}%</strong>
              <span>${usingSkills ? "Avg mastery" : "Complete"}</span>
            </div>
            <div class="hero-stats">
              <span><strong>${usingSkills ? masteryStats.skillCount : selectionGradeStatsValue.selectionCount}</strong> ${unitLabel}</span>${usingSkills ? `<span><strong>${masteryStats.mastered}</strong> mastered</span>` : ""}
              <span><strong>${stats.answered}</strong> answered</span>
              <span><strong>${formatNumber(stats.total)}</strong> questions</span>
            </div>
          </div>
        </section>

        <section class="grade-band app-picker-band" aria-label="Grade">
          <div>
            <div class="section-label">${isBuild() ? "Section" : "Current Grade"}</div>
            ${isBuild() ? `<button class="grade-chip grade-1" type="button" data-action="intro-home">${state.track === "selections" ? "Reading" : "Grammar"}<span aria-hidden="true"></span></button>` : `<button class="grade-chip grade-${state.grade}" type="button" data-action="grade-sheet">Grade ${state.grade}<span aria-hidden="true"></span></button>`}
            <button class="intro-change-path" type="button" data-action="intro-home">Syllabus · Grade · Track</button>
          </div>
          <div class="grade-list" role="group" aria-label="Choose grade">
            ${isBuild() ? "" : gradesForSyllabus().map((grade) => renderGradeButton(grade)).join("")}
          </div>
        </section>

        ${isBuild() ? `<nav class="track-tabs app-segmented" aria-label="Build Your English branches">
          <button class="track-tab grammar ${state.track === "grammar" ? "active" : ""}" type="button" data-action="track" data-track="grammar"><span class="tab-mark grammar-mark" aria-hidden="true">GR</span><span>Grammar</span></button>
          <button class="track-tab selections ${state.track === "selections" ? "active" : ""}" type="button" data-action="track" data-track="selections"><span class="tab-mark selections-mark" aria-hidden="true">RD</span><span>Reading</span></button>
          <button class="track-tab spelling" type="button" data-action="intro-soon" data-name="Build Your English Spelling"><span class="tab-mark spelling-mark" aria-hidden="true">SP</span><span>Spelling · Soon</span></button>
          <button class="track-tab skills" type="button" data-action="intro-soon" data-name="Build Your English Vocabulary"><span class="tab-mark skills-mark" aria-hidden="true">VB</span><span>Vocabulary · Soon</span></button>
        </nav>` : `<nav class="track-tabs app-segmented" aria-label="Reading assessment tracks">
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
        </nav>`}

        <section class="dashboard-grid app-tab-panel">
          ${isBuild() && state.track === "selections" ? renderBuildReadingDashboard() : state.track === "skills" && !isLessonSyllabus() ? renderSkillsDashboard(masteryStats, currentPercent) : renderSelectionsDashboard()}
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
    const descriptor = masteryDescriptorSavvas(currentSkill);
    const store = masteryStoreFor(descriptor);
    const cap = masteryCap(descriptor);
    if (!gradeSkills.length) {
      return `
        <article class="selection-hero app-feature-card">
          <div class="module-topline"><span class="module-code blue">RS</span><span class="status-pill soft">Planned</span></div>
          <h3>Grade ${state.grade} Reading Skills</h3>
          <p>Skill-by-skill practice for this grade will be added soon.</p>
          <button class="module-action primary" type="button" data-action="track" data-track="selections">Open Reading Selections</button>
        </article>
        <div class="selection-grid">${skillCards.map((card) => renderComingCard({ ...card, status: "Planned" })).join("")}</div>`;
    }
    return `
      <article class="module-card live-module app-feature-card">
        <div class="module-topline"><span class="module-code teal">RS</span><span class="status-pill ready">Mastery</span></div>
        <h3>Grade ${state.grade} Reading Skills</h3>
        <p>${gradeSkills.length} skill mastery paths with original English excerpts. No fixed levels: correct answers raise the challenge, a mistake brings a similar question, and each skill shows its mastery score.</p>
        <div class="module-metrics">
          <span>${gradeSkills.length} skills</span>
          <span>${stats.mastered} mastered</span>
          <span>${formatNumber(stats.total)} questions</span>
        </div>
        <div class="progress-track mastery-progress" aria-label="Average mastery ${currentPercent}%"><span style="width: ${currentPercent}%"></span></div>
        <button class="module-action primary" type="button" data-action="open-skill" data-skill="${escapeHtml(currentSkill?.skill_id || "")}">Continue Current Skill</button>
        <button class="nav-button" type="button" data-action="mastery-reset-grade">Reset Reading Skills mastery (this grade)</button>
      </article>
      <div class="selection-grid native-selection-grid">
        ${gradeSkills.map((skill, index) => renderSkillCard(skill, index)).join("")}
      </div>
      <aside class="map-panel app-feature-card">
        <div class="map-title">
          <span class="module-code green">${escapeHtml(currentSkill?.code || "RS")}</span>
          <div>
            <h3>${escapeHtml(currentSkill?.skill || "Reading Skills")}</h3>
            <p>${store.score >= 100 ? "🏆 Mastered" : `Mastery ${store.score}%`} · ${store.answered || 0} answered · Challenge ${masteryDotsHtml(store, cap)}</p>
          </div>
        </div>
        <div class="progress-track mastery-progress" aria-label="Mastery ${store.score}%"><span style="width: ${store.score}%"></span></div>
        ${masteryCapNoteHtml(cap, store)}
      </aside>`;
  }

  function renderSkillCard(skill, index) {
    const descriptor = masteryDescriptorSavvas(skill);
    const store = masteryStoreFor(descriptor);
    const tones = ["teal", "blue", "amber", "rose", "green"];
    const status = store.score >= 100 ? "Mastered ✓" : store.answered ? "Continue" : "Ready";
    return `
      <article class="mini-card clickable skill-app-card" role="button" tabindex="0" data-action="open-skill" data-skill="${escapeHtml(skill.skill_id)}">
        <span class="module-code ${tones[index % tones.length]}">${escapeHtml(skill.code || "RS")}</span>
        <div class="selection-card-copy">
          <p class="unit-week">Grade ${skill.grade} - Reading Skill</p>
          <h3>${escapeHtml(skill.skill)}</h3>
          <p>${escapeHtml(skill.description || "Mastery reading skill practice")}</p>
          ${masteryCardHtml(descriptor)}
        </div>
        <span class="status-pill ${status === "Ready" ? "ready" : "soft"}">${status}</span>
      </article>`;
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
        <h3>${isBuild() ? "Build Your English · Grammar" : `Grade ${state.grade} ${state.track === "grammar" ? "Grammar" : state.track === "spelling" ? "Spelling" : state.track === "skills" ? "Reading Skills" : "Selection"} Assessments`}</h3>
        <p>${selection ? (isLessonSyllabus()
          ? state.track === "skills" ? `${syllabusLabel()} reading skills, one skill at a time: a mastery path with no fixed levels, plus a separate standardized test check.`
            : state.track === "grammar" ? (isBuild() ? "77 grammar topics in 8 stages. Read the explanation on the left, then practise on the right, level by level." : `${syllabusLabel()} grammar lessons by topic, with leveled practice and standardized tests.`)
            : state.track === "spelling" ? (isObelas() ? "Obelas spelling lessons from each lesson's spelling pattern, with leveled practice and standardized tests." : "HMH Into Reading spelling lessons from the exact word lists, with leveled practice and standardized tests.")
            : `${syllabusLabel()} reading lessons, one lesson for each text, with leveled practice and standardized tests.`
          : `${escapeHtml(selection.curriculum)} selections by unit and week, with leveled practice and standardized tests.`) : "Publisher stories, paired passages, vocabulary, and spelling-linked reading checks."}</p>
        ${selection ? `
          <div class="module-metrics">
            <span>${gradeSelections.length} ${isBuild() ? "topics" : state.track === "skills" ? "skills" : isLessonSyllabus() || state.track === "grammar" || state.track === "spelling" ? "lessons" : "selections"}</span>
            <span>${formatNumber(stats.total)} questions</span>
            <span>${stats.answered}/${stats.total} answered</span>
          </div>
          <button class="module-action primary" type="button" data-action="open-selection" data-selection="${escapeHtml(selection.selection_id)}">Continue Current ${state.track === "skills" ? "Skill" : "Selection"}</button>
          ${state.track === "skills" ? `<button class="nav-button" type="button" data-action="mastery-reset-grade">Reset Reading Skills mastery (this grade)</button>` : ""}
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
    if (selection.syllabus === "build") return `Stage ${selection.unit} · ${selection.stage_name || ""} · Topic ${selection.week}`;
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
    if (selection.syllabus === "build") return `T${selection.week}`;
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
    if (isObelas() && state.grade === 5 && (state.track === "grammar" || state.track === "spelling")) {
      const label = state.track === "grammar" ? "Grammar" : "Spelling";
      const soon = [4, 5].map((u) => renderComingCard({ title: `Unit ${u} ${label}`, code: `U${u}`, tone: "amber", status: "Coming Soon", meta: "Workbook Units 4–5 not yet supplied" })).join("");
      return gradeSelections.map((entry, index) => renderSelectionCard(entry, index)).join("") + soon;
    }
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
    const isSkill = selection.track === "skills";
    const stats = selectionStats(selection);
    const currentPercent = percent(stats.answered, stats.total);
    const perLevel = (selection.assessment_levels?.[0]?.questions || []).filter((q) => !q.retired).length || selection.assessment_levels?.[0]?.item_count || 0;
    const tone = index % 3 === 0 ? "teal" : index % 3 === 1 ? "blue" : "amber";
    const descriptor = isSkill ? masteryDescriptorSelection(selection) : null;
    const store = descriptor ? masteryStoreFor(descriptor) : null;
    const status = store?.score >= 100 ? "Mastered ✓" : (isSkill ? store.answered : stats.answered) ? "Continue" : "Ready";
    return `
      <article class="mini-card clickable selection-app-card" role="button" tabindex="0" data-action="open-selection" data-selection="${escapeHtml(selection.selection_id)}">
        <span class="module-code ${tone}">${escapeHtml(selectionCodeLabel(selection))}</span>
        <div class="selection-card-copy">
          <p class="unit-week">${escapeHtml(selectionPlaceLabel(selection))}</p>
          <h3>${escapeHtml(selection.title)}</h3>
          ${isSkill ? `<p>Mastery path — challenge rises as you succeed</p>${masteryCardHtml(descriptor)}` : `
          <p>${escapeHtml(selection.genre)} - ${perLevel} questions per level</p>
          <p class="access-line">Levels 1-3 Free - Levels 4-10 Premium</p>
          <div class="selection-progress-row">
            <div class="card-progress" aria-label="${currentPercent}% complete"><span style="width: ${currentPercent}%"></span></div>
            <span>${stats.answered}/${stats.total}</span>
          </div>`}
        </div>
        <span class="status-pill ${status === "Ready" ? "ready" : "soft"}">${status}</span>
      </article>`;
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

  function renderSelectionShell() {
    const selection = currentSelection();
    if (!selection) return `<div class="empty-state"><p>No reading selection has been loaded yet.</p>
      <button class="nav-button primary" type="button" data-action="dashboard">Back</button></div>`;
    if (selection.track === "skills" && state.selectionStage === "assessment" && state.selectionMode !== "standardized") return renderMasteryPlayer();
    return state.selectionStage === "assessment"
      ? renderSelectionAssessmentPlayer(selection)
      : renderSelectionDetailScreen(selection);
  }

  function renderSelectionDetailScreen(selection) {
    if (selection.track === "skills") return renderMasteryDetail(selection);
    const stats = selectionStats(selection);
    const currentPercent = percent(stats.answered, stats.total);
    const standardized = selection.standardized_test?.questions || [];
    return `
      <div class="selection-shell app-detail-screen">
        <section class="selection-header detail-header">
          <button class="back-button" type="button" data-action="dashboard">Back</button>
          <div>
            <p class="practice-kicker">${selection.syllabus === "build" ? "Build Your English · Grammar" : `${escapeHtml(selection.curriculum)} - Grade ${selection.grade}`}</p>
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
              <h3>${selection.syllabus === "build" ? "Grammar Explanation" : "Reading Source"}</h3>
              <button class="listen-button" type="button" data-speak="${escapeHtml(selection.read_aloud)}">Listen</button>
            </div>
            ${selection.syllabus === "build" ? `<div class="publisher-note build-explanation"><p>${escapeHtml(selection.explanation || selection.text_policy)}</p>${(selection.examples || []).length ? `<p><strong>Examples</strong></p><ul>${selection.examples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join("")}</ul>` : ""}</div>` : `<div class="publisher-note">
              <strong>Publisher text not included.</strong>
              <p>${escapeHtml(selection.text_policy)}</p>
            </div>`}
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
          ${submitted ? "Retake Test" : stats.answered ? "Continue Test" : "Start Test"}
        </button>
      </article>
    `;
  }

  function renderSelectionAssessmentPlayer(selection) {
    const questions = currentSelectionQuestions(selection);
    if (!questions.length) return `<div class="empty-state"><p>No questions are available for this assessment.</p>
      <button class="nav-button primary" type="button" data-action="back-selection-detail">Back</button></div>`;
    // Lapse guard (pass 8): the start handler checks access, but a
    // restored assessment state (entitlement lapsed since the level
    // was opened) rendered and graded premium questions on the free
    // path. The SAVVAS player already re-checks on render; do the
    // same here. Standardized mode is the free separate check and
    // is never locked; Previous/Next stay free wherever a player
    // is legitimately open.
    if (state.selectionMode !== "standardized") {
      const level = currentSelectionLevel(selection)?.level ?? state.selectionLevel;
      if (!canAccessSelectionLevel(selection, level)) {
        return `<div class="empty-state"><p>Level ${level} is a premium level. Your saved answers are kept safe.</p>
          <button class="nav-button primary" type="button" data-action="back-selection-detail">Back</button></div>`;
      }
    }
    state.selectionQuestionIndex = clamp(Math.floor(Number(state.selectionQuestionIndex) || 0), 0, questions.length - 1);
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
          <button class="listen-button" type="button" data-action="open-reader">${selection.syllabus === "build" ? "Open Explanation" : "Open Passage"}</button>
        </section>

        <div class="question-progress" aria-label="${currentPercent}% answered">
          <span style="width: ${currentPercent}%"></span>
        </div>

        <section class="assessment-grid">
          <article class="reader-panel">
            <div class="block-head">
              <h3>${selection.syllabus === "build" ? "Grammar Explanation" : "Reading Context"}</h3>
              <button class="listen-button" type="button" data-speak="${escapeHtml(selection.read_aloud)}">Listen</button>
            </div>
            ${selection.syllabus === "build" ? `<div class="publisher-note build-explanation"><p>${escapeHtml(selection.explanation || selection.text_policy)}</p>${(selection.examples || []).length ? `<p><strong>Examples</strong></p><ul>${selection.examples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join("")}</ul>` : ""}</div>` : `<p class="question-excerpt">${escapeHtml(selection.essential_question || selection.weekly_question || selection.text_policy)}</p>
            <div class="publisher-note">
              <strong>Publisher text not included.</strong>
              <p>${escapeHtml(selection.text_policy)}</p>
            </div>`}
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
        <div class="choice-list">${renderChoiceButtons(question, saved, "selection-answer", reveal,
          state.selectionMode === "standardized" && Boolean(submitted))}</div>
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
    // Savvas skills now run on the mastery path; this shell is only the
    // separate standardized-test check (no fixed level picker for skills).
    if (state.track !== "skills") return renderDashboard();
    if (state.skillMode !== "standardized" || state.level !== 11) return renderMasteryPlayer();
    return `
      <div class="practice-layout app-practice-shell mastery-standardized-shell">
        <section class="practice-panel native-practice-panel" aria-live="polite">${renderPracticePanel()}</section>
      </div>`;
  }

  function renderPracticePanel() {
    const { unit, items, index, item } = currentSkillItem();
    const skill = currentSkillPackage();
    if (!unit) return `<div class="empty-state"><p>No questions are available for this skill.</p>
      <button class="nav-button primary" type="button" data-action="mastery-back">Back to Mastery</button></div>`;
    const stats = levelStats(unit.level);
    if (!isLevelUnlocked(unit.level)) return renderLockedLevel(unit, stats);
    if (!item) return `<div class="empty-state"><p>No questions are available for this level.</p>
      <button class="nav-button primary" type="button" data-action="mastery-back">Back to Mastery</button></div>`;

    const currentPercent = percent(stats.answered, stats.total);
    const saved = itemProgress(item.question.item_id);
    const isLast = index >= items.length - 1;

    return `
      <div class="assessment-player skill-player" data-player="skill">
        <section class="assessment-header">
          <button class="back-button" type="button" data-action="dashboard">Home</button>
          <div>
            <p class="practice-kicker">${escapeHtml(skill?.skill || "Reading Skill")}</p>
            <h2>Standardized Test</h2>
            <div class="practice-meta">Separate check — does not change your mastery score · Question ${index + 1} of ${items.length}</div>
          </div>
          <button class="listen-button" type="button" data-action="mastery-back">Back to Mastery</button>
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
        <button class="listen-button" type="button" data-action="mastery-back">Back to Mastery</button>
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

  function renderChoiceButtons(question, saved, action, reveal, disabled = false) {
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
          <button class="${className}" type="button" data-action="${action}" data-item="${escapeHtml(question.item_id)}" data-choice="${letter}" aria-pressed="${selected ? "true" : "false"}" ${disabled ? "disabled" : ""}>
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

  function currentSpeakQuestionId() {
    if (masteryPlayerOpen()) {
      const descriptor = currentMasteryDescriptor();
      return descriptor ? masteryCurrentId(ensureMasteryCurrent(descriptor)) : null;
    }
    if (selectionPlayerOpen(currentSelection())) {
      const selection = currentSelection();
      return currentSelectionQuestions(selection)[state.selectionQuestionIndex]?.item_id || null;
    }
    if (state.view === "practice" && state.skillMode === "standardized"
      && state.level === 11) {
      return currentSkillItem().item?.question.item_id || null;
    }
    return null;
  }

  function findQuestionById(itemId) {
    // Scope to the current player: duplicate item ids elsewhere must
    // never make Listen/answering act on a different question. Pass 7:
    // the selection search used leveled+standardized combined, so a
    // standardized question sharing an id with a leveled one was
    // spoken and graded as the leveled question; and a miss in the
    // current player fell through to a global search. Search the
    // current mode's questions first, then this selection, and never
    // leave the current player/selection while in one.
    if (state.view === "mastery") {
      return currentMasteryDescriptor()?.byId.get(itemId)?.question || null;
    }
    if (state.view === "selection") {
      const selection = currentSelection();
      if (!selection) return null;
      return currentSelectionQuestions(selection).find((entry) => entry.item_id === itemId)
        || selectionAllQuestions(selection).find((entry) => entry.item_id === itemId)
        || null;
    }
    if (state.view === "practice") {
      return currentSkillItem().items.map((entry) => entry.question)
        .find((entry) => entry.item_id === itemId) || null;
    }
    return [...selections.flatMap((sel) => selectionAllQuestions(sel)),
      ...skillPackages.flatMap((skill) => [...skillAllQuestions(skill),
        ...(skill.standardized_test?.passages || []).flatMap((passage) => passage.questions || [])])]
      .find((entry) => entry.item_id === itemId) || null;
  }

  function chooseAnswer(itemId, choice) {
    // Only the standardized question on screen can be answered here:
    // outside the practice player findQuestionById falls back to a
    // global search, so a stale button on the dashboard used to
    // record answers for questions never shown, premium included,
    // and a non-current standardized question could be pre-answered
    // (pass 9; same scoping as pass 8 fix 5). Changing the current
    // standardized answer remains the existing product behaviour.
    if (state.view !== "practice" || state.skillMode !== "standardized"
      || state.level !== 11) return;
    if (itemId !== currentSkillItem().item?.question.item_id) return;
    const question = findQuestionById(itemId);
    if (!question || question.choices?.[choice] == null) return;

    progress[itemId] = {
      selected: choice,
      correct: choice === question.correct_choice,
      answered_at: new Date().toISOString(),
    };
    saveState();
    speakFeedback(choice === question.correct_choice);
    refreshSkillQuestion();
  }

  function selectionPlayerOpen(selection) {
    // The selection assessment player is on screen (the skills
    // level-mode surface is the mastery player, not this one).
    return state.view === "selection" && state.selectionStage === "assessment"
      && !(selection?.track === "skills" && state.selectionMode !== "standardized");
  }
  function chooseSelectionAnswer(itemId, choice) {
    const selection = currentSelection();
    if (!selectionPlayerOpen(selection)) return;
    const question = findQuestionById(itemId);
    if (!selection || !question) return;
    // Isolation guards (pass 8): only a question in the current
    // mode's set can be answered here (standardized mode could
    // record answers for leveled/mastery-pool items and vice versa
    // through a stale button), only with a real choice, never in a
    // premium level the entitlement no longer covers (lapse), and
    // never after the standardized test was submitted — feedback
    // reveals the correct answers then, so flipping choices used
    // to rewrite the submitted score to 100%. Retaking is the
    // explicit Retake Test path, which clears the old records.
    // Previous/Next navigation is untouched and stays free.
    if (!currentSelectionQuestions(selection).some((entry) => entry.item_id === itemId)) return;
    // Current question only, as in the mastery and Savvas standardized
    // players: a stale button used to pre-answer a later standardized/
    // level question that had never been shown (pass 10).
    if (currentSelectionQuestions(selection)[state.selectionQuestionIndex]?.item_id !== itemId) return;
    if (question.choices?.[choice] == null) return;
    if (state.selectionMode === "standardized") {
      if (submittedSelectionTests[selection.selection_id]) return;
    } else if (!canAccessSelectionLevel(selection,
      currentSelectionLevel(selection)?.level ?? state.selectionLevel)) return;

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
    masteryProgress = {};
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

          ${state.track === "skills" ? `<button class="sheet-option" type="button" data-action="mastery-reset-grade">
            <span>Reset Reading Skills Mastery</span>
            <small>Clear mastery scores for this syllabus and grade on this device</small>
          </button>` : ""}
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
    const descriptor = currentMasteryDescriptor();
    const store = descriptor ? masteryStoreFor(descriptor) : newMasteryStore();
    const cap = descriptor ? masteryCap(descriptor) : { unlocked: false, capDiff: 3, capScore: 70 };
    showBottomSheet({
      title: "Mastery Path",
      body: `
        <p class="sheet-copy">Reading Skills have no fixed levels. Correct answers raise your mastery score and challenge dots; a mistake shows the correct answer and evidence, then a similar question on the same part of the skill. Previous and Next are always free — you may skip and come back. Skipped questions count as not yet answered, so the challenge rises only when most questions you meet are answered correctly, The first few skips are free; skipping many recent questions can lower mastery by 1 point at a time or pause it — a note in the player tells you whenever that happens.</p>
        <p class="sheet-copy">Mastery ${store.score}% · Challenge ${masteryDotsHtml(store, cap)}</p>
        ${masteryCapNoteHtml(cap, store)}
        ${masterySkipNoteHtml(store, cap, null)}
        <div class="unlock-actions">
          <button class="nav-button primary" type="button" data-action="mastery-back">Back to Mastery</button>
          <button class="nav-button" type="button" data-action="mastery-reset">Reset this skill</button>
        </div>`,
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

    if (state.view === "mastery") {
      const descriptor = currentMasteryDescriptor();
      const item = descriptor ? currentMasteryItem(descriptor, ensureMasteryCurrent(descriptor)) : null;
      showBottomSheet({
        title: item?.passageTitle || "Reading Passage",
        wide: true,
        body: `<div class="reader-mode"><div class="passage-text">${escapeHtml(item?.passageText || "")}</div>
          <button class="listen-button" type="button" data-speak="${escapeHtml(item?.passageReadAloud || "")}">Listen</button></div>`,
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
    const stats = levelStats(11);
    showModal({
      title: "Standardized Test Complete",
      body: `Score: ${stats.correct}/${stats.total}. Accuracy: ${stats.total ? Math.round((stats.correct / stats.total) * 100) : 0}%. This separate check does not change your mastery score.`,
      actions: `
        <button class="nav-button" type="button" data-layer-close="modal">Review Answers</button>
        <button class="nav-button primary" type="button" data-action="mastery-back">Back to Mastery</button>`,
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
    if (state.view !== "practice" || state.skillMode !== "standardized"
      || state.level !== 11) return;
    const current = currentSkillItem();
    const nextIndex = clamp(current.index + delta, 0, current.items.length - 1);
    state.skillQuestionIndex = nextIndex;
    state.passage = current.items[nextIndex]?.passageIndex || 0;
    stopSpeech(false);
    commit({ direction: delta < 0 ? "pop" : "push" });
  }

  function moveSelectionQuestion(delta) {
    const selection = currentSelection();
    if (!selectionPlayerOpen(selection)) return;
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

  // Destructive confirmations only act while their modal is open: a
  // stale reset-now/mastery-reset-now button used to wipe progress
  // with no confirmation ever shown (pass 10).
  function modalActionOpen(action) {
    return Boolean(layers.modal.innerHTML)
      && layers.modal.innerHTML.includes(`data-action="${action}"`);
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
      // Listen speaks only the question on screen: findQuestionById
      // falls back to a global search off-player, so a stale button on
      // the dashboard used to read out unseen (premium/standardized)
      // questions and choices, and a non-current question could be
      // heard early inside a player (pass 10).
      if (itemId && itemId === currentSpeakQuestionId()) {
        const question = findQuestionById(itemId);
        if (question) speak(questionSpeechText(question));
      }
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
      state.syllabus = ["into", "obelas", "build"].includes(actionButton.dataset.syllabus) ? actionButton.dataset.syllabus : "myview";
      if (isBuild()) { state.grade = 1; state.track = "grammar"; }
      else if (!gradesForSyllabus().includes(state.grade)) state.grade = isObelas() ? 1 : 5;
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
      } else if (isBuild() && track === "selections") {
        state.buildReadingTextId = "";
      } else {
        const first = currentGradeSelections()[0];
        if (first) state.selectionId = first.selection_id;
      }
      saveState();
      render({ direction: "push" });
      return;
    }


    if (action === "build-reading-level") {
      state.buildReadingLevel = Math.min(100, Math.max(1, Number(actionButton.dataset.level) || 1));
      state.buildReadingTextId = "";
      state.buildReadingQ = 0;
      state.view = "buildreading";
      saveState(); stopSpeech(false);
      ensureBuildBand(buildBandOf(state.buildReadingLevel));
      render({ direction: "push" });
      return;
    }
    if (action === "build-reading-retry") {
      delete buildReadingBands[buildBandOf(state.buildReadingLevel)];
      ensureBuildBand(buildBandOf(state.buildReadingLevel));
      render({ direction: "fade" });
      return;
    }
    if (action === "build-reading-text") {
      state.buildReadingTextId = actionButton.dataset.text || "";
      state.buildReadingQ = 0;
      state.view = "buildreading";
      saveState(); stopSpeech(false);
      render({ direction: "push" });
      return;
    }
    if (action === "build-reading-texts") {
      state.buildReadingTextId = "";
      state.buildReadingQ = 0;
      saveState(); stopSpeech(false);
      render({ direction: "pop" });
      return;
    }
    if (action === "build-reading-q" || action === "build-reading-prev" || action === "build-reading-next") {
      const delta = action === "build-reading-prev" ? -1 : action === "build-reading-next" ? 1 : 0;
      state.buildReadingQ = action === "build-reading-q"
        ? Math.min(4, Math.max(0, Number(actionButton.dataset.index) || 0))
        : Math.min(4, Math.max(0, state.buildReadingQ + delta));
      saveState(); stopSpeech(false);
      render({ direction: delta < 0 ? "pop" : "push" });
      return;
    }
    if (action === "build-reading-answer") {
      const { levelData } = buildLevelData(state.buildReadingLevel);
      const text = levelData?.texts.find((t) => t.id === state.buildReadingTextId);
      if (!text) return;
      const index = Number(actionButton.dataset.index);
      const record = { ...(buildReadingProgress[text.id] || {}) };
      record[state.buildReadingQ] = index;
      buildReadingProgress[text.id] = record;
      writeJson(buildReadingProgressKey, buildReadingProgress);
      saveState();
      render({ direction: "fade" });
      speakFeedback(index === text.questions[state.buildReadingQ].answer_index);
      return;
    }
    if (action === "build-reading-listen") { speakBuildReadingFrom(0); return; }
    if (action === "build-reading-sentence") { speakBuildReadingFrom(Number(actionButton.dataset.index) || 0); return; }
    if (action === "build-reading-listen-q") {
      const { levelData } = buildLevelData(state.buildReadingLevel);
      const text = levelData?.texts.find((t) => t.id === state.buildReadingTextId);
      const question = text?.questions[state.buildReadingQ];
      if (!question) return;
      const clean = (t) => String(t || "").replace(/_+/g, " ");
      speak([clean(question.excerpt), clean(question.stem), "Now listen to the choices.", ...question.choices.map(clean)].filter(Boolean), { quiet: true });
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
      if ((state.track === "grammar" || state.track === "spelling" || (state.track === "skills" && isLessonSyllabus())) && !(isBuild() && state.track === "selections")) { const first = currentGradeSelections()[0]; if (first) state.selectionId = first.selection_id; }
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
      if (isBuild()) return;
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
      state.view = "mastery";
      state.track = "skills";
      state.skillMode = "mastery";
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
      const requestedSkill = skillsForGrade(state.grade).find((skill) => skill.skill_id === actionButton.dataset.skill);
      if (!requestedSkill) return;
      state.view = "mastery";
      state.track = "skills";
      state.skillMode = "mastery";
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
      // Skills have no fixed level picker; level 11 is only the separate
      // standardized check, everything else returns to the mastery path.
      const level = Number(actionButton.dataset.level);
      closeModal();
      closeSheet();
      if (level === 11 && currentSkillLevels().some((entry) => entry.level === 11)) {
        state.level = 11;
        state.skillMode = "standardized";
        state.passage = 0;
        state.skillQuestionIndex = 0;
        state.view = "practice";
      } else {
        state.skillMode = "mastery";
        state.view = "mastery";
      }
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
      if (state.view !== "practice" || state.skillMode !== "standardized"
        || state.level !== 11) return;
      const unit = currentUnit();
      if (!unit?.passages?.length) return;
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
      if (state.view !== "practice" || state.skillMode !== "standardized"
        || state.level !== 11) return;
      const unit = currentUnit();
      if (!unit?.passages?.length) return;
      const passageIndex = clamp(Math.floor(Number(actionButton.dataset.passage)) || 0,
        0, unit.passages.length - 1);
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
      // Free navigation: Next works whether or not the question is answered
      // (same as the selection player; students may skip and come back).
      moveSkillQuestion(1);
      return;
    }

    if (action === "finish-skill-level") {
      if (state.view !== "practice" || state.skillMode !== "standardized"
        || state.level !== 11) return;
      showSkillCompletionModal();
      return;
    }

    if (action === "start-mastery") {
      if (state.view !== "selection" || state.selectionStage !== "detail"
        || currentSelection()?.track !== "skills") return;
      state.track = "skills";
      state.skillMode = "mastery";
      state.view = "mastery";
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "mastery-answer") {
      chooseMasteryAnswer(actionButton.dataset.item, actionButton.dataset.choice);
      return;
    }

    if (action === "mastery-next") { moveMastery(1); return; }
    if (action === "mastery-prev") { moveMastery(-1); return; }

    if (action === "mastery-back") {
      closeModal();
      closeSheet();
      const fromStandardized = state.view === "practice";
      state.skillMode = "mastery";
      if (fromStandardized && state.track === "skills") {
        state.view = "mastery";
      } else if (isLessonSyllabus() && state.track === "skills") {
        state.view = "selection";
        state.selectionStage = "detail";
        state.selectionMode = "level";
      } else {
        state.view = "dashboard";
      }
      saveState();
      stopSpeech(false);
      render({ direction: "pop" });
      return;
    }

    if (action === "mastery-standardized") {
      if (!masteryPlayerOpen()) return;
      closeModal();
      closeSheet();
      if (isLessonSyllabus()) {
        const selection = currentSelection();
        state.standardizedReturn = "mastery";
        state.selectionMode = "standardized";
        state.selectionStage = "assessment";
        state.view = "selection";
        state.selectionQuestionIndex = firstUnansweredIndex(currentSelectionQuestions(selection), selectionItemProgress);
      } else {
        state.level = 11;
        state.skillMode = "standardized";
        state.passage = 0;
        state.skillQuestionIndex = 0;
        state.view = "practice";
      }
      saveState();
      stopSpeech(false);
      render({ direction: "push" });
      return;
    }

    if (action === "mastery-reset") { closeSheet(); showMasteryResetModal("skill"); return; }
    if (action === "mastery-reset-now") {
      if (modalActionOpen("mastery-reset-now")) resetMasterySkill();
      return;
    }
    if (action === "mastery-reset-grade") { closeSheet(); showMasteryResetModal("grade"); return; }
    if (action === "mastery-reset-grade-now") {
      if (modalActionOpen("mastery-reset-grade-now")) resetMasteryGrade();
      return;
    }

    if (action === "open-selection") {
      const opened = selections.find((entry) => entry.selection_id === actionButton.dataset.selection);
      // Only a card for the current syllabus/grade/track opens: an
      // unknown/stale id used to flip the saved syllabus/track and
      // land on an empty or wrong selection (pass 10).
      if (!opened || opened.grade !== state.grade
        || (opened.syllabus || "myview") !== state.syllabus
        || selectionTrack(opened) !== state.track) return;
      state.view = "selection";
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
      if (state.view !== "selection") return;
      const selection = currentSelection();
      if (selection?.track === "skills") {
        state.view = "mastery"; state.skillMode = "mastery";
        saveState(); stopSpeech(false); render({ direction: "push" });
        return;
      }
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
      // Start/Continue/Retake lives on the detail card only: a stale
      // button elsewhere used to clear a submitted test and its
      // answers with no Retake confirmation surface shown (pass 10).
      if (state.view !== "selection" || state.selectionStage !== "detail") return;
      const selection = currentSelection();
      const questions = selection?.standardized_test?.questions || [];
      // Retake (pass 8): a submitted test's answers are locked in
      // the player, so starting again from the detail card is the
      // explicit fresh attempt — clear the submitted flag and the
      // standardized records only; mastery is untouched.
      if (selection && submittedSelectionTests[selection.selection_id]) {
        delete submittedSelectionTests[selection.selection_id];
        questions.forEach((question) => { delete selectionProgress[question.item_id]; });
      }
      state.standardizedReturn = "detail";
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
      if (state.standardizedReturn === "mastery" && state.track === "skills" && isLessonSyllabus()) {
        state.standardizedReturn = "detail";
        state.selectionMode = "level";
        state.selectionStage = "detail";
        state.skillMode = "mastery";
        state.view = "mastery";
        saveState();
        stopSpeech(false);
        render({ direction: "pop" });
        return;
      }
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
      if (!selectionPlayerOpen(currentSelection())) return;
      showReviewBeforeFinish();
      return;
    }

    if (action === "review-jump") {
      if (!selectionPlayerOpen(currentSelection())) return;
      const reviewQuestions = currentSelectionQuestions(currentSelection());
      state.selectionQuestionIndex = clamp(
        Math.floor(Number(actionButton.dataset.index)) || 0,
        0, Math.max(0, reviewQuestions.length - 1));
      closeSheet();
      stopSpeech(false);
      saveState();
      render({ direction: "pop" });
      return;
    }

    if (action === "finish-selection-assessment") {
      if (!selectionPlayerOpen(currentSelection())) return;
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
      // Submit only from the open standardized player, once: a stale
      // submit from the detail/level surface used to lock and reveal
      // a test that had not been taken (pass 9).
      if (!selection || !selectionPlayerOpen(selection)
        || state.selectionMode !== "standardized"
        || submittedSelectionTests[selection.selection_id]) return;
      submittedSelectionTests[selection.selection_id] = new Date().toISOString();
      closeSheet();
      saveState();
      showStandardizedResultsModal(selection);
      refreshSelectionQuestion();
      return;
    }

    if (action === "review-standardized") {
      const selection = currentSelection();
      if (state.view !== "selection" || state.selectionMode !== "standardized"
        || !selection || !submittedSelectionTests[selection.selection_id]) return;
      closeModal();
      state.selectionStage = "assessment";
      state.selectionQuestionIndex = 0;
      saveState();
      render({ direction: "pop" });
      return;
    }

    if (action === "open-reader") {
      if (!selectionPlayerOpen(currentSelection()) && !masteryPlayerOpen()
        && !(state.view === "practice" && state.skillMode === "standardized"
          && state.level === 11)) return;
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
      if (modalActionOpen("reset-now")) resetAllProgress();
    }
  });

  document.addEventListener("change", (event) => {
    const speedPicker = event.target.closest("[data-speed-picker]");
    if (speedPicker) {
      storageSet("passagePathSpeed", speedPicker.value);
      speak("Hello! I will read at this speed.", { quiet: true });
      return;
    }
    const picker = event.target.closest("[data-voice-picker]");
    if (!picker) return;
    storageSet(voiceKey, picker.value);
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
      : player === "mastery"
        ? direction === "next" ? "mastery-next" : "mastery-prev"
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
