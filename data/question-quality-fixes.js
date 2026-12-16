(function () {
  const report = {
    questionsReviewed: 0,
    stemsRevised: 0,
    choicesRevised: 0,
    excerptsRevised: 0,
    rationalesRevised: 0,
    readAloudRebuilt: 0,
    duplicateStemGroups: 0,
    answersBalanced: 0,
    excerptsAssigned: 0,
  };

  const letters = ["A", "B", "C", "D"];
  const duplicateStemTemplates = [
    "Which answer is best supported by the excerpt?",
    "Which conclusion is best supported by the excerpt?",
    "What should a careful reader infer from the excerpt?",
    "Which choice uses the excerpt most accurately?",
    "Which detail-based answer is strongest?",
    "What idea is most clearly supported by the excerpt?",
    "Which answer follows best from the text evidence?",
    "What can the reader conclude from the excerpt?",
    "Which idea does the excerpt support most strongly?",
    "What does the excerpt show most clearly?",
    "Which answer is most accurate based on the excerpt?",
    "What should the reader understand from this part of the text?",
    "Which choice is best supported by the details given?",
    "What conclusion do the details in the excerpt lead to?",
    "Which answer matches the evidence in the excerpt?",
    "What is the best inference from this part of the selection?",
    "Which statement is best supported by the text?",
    "What do the details in the excerpt help the reader conclude?",
    "Which answer uses the evidence most accurately?",
    "What idea is supported by this part of the selection?",
    "Which conclusion follows from the excerpt?",
    "What does this part of the text mainly show?",
    "Which answer is supported by the strongest evidence?",
    "What can be inferred from the details in the excerpt?",
  ];

  function compactText(value) {
    return String(value ?? "")
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .replace(/\s+([,.;:!?])/g, "$1")
      .replace(/([([{])\s+/g, "$1")
      .replace(/\s+([)\]}])/g, "$1")
      .trim();
  }

  function ensureEndMark(value, fallbackMark = "?") {
    const text = compactText(value);
    if (!text) return text;
    return /[.!?]$/.test(text) ? text : `${text}${fallbackMark}`;
  }

  function normalizeStem(value) {
    let next = compactText(value);
    next = next.replace(/^\*\s*/, "");
    next = next.replace(/\s*Options:\s*$/i, "");
    next = next.replace(/\s*Choose the answer for practice item \d+\.\s*$/i, "");
    next = next.replace(/^Read the excerpt and choose the best answer\.\s*/i, "");
    next = next.replace(/^Use the evidence in the excerpt to answer\.\s*/i, "");
    next = next.replace(/Which answer best uses the excerpt to respond to this question:\s*\?/i, "Which answer is best supported by the excerpt?");
    next = next.replace(/Which choice best answers this question using text evidence:\s*$/i, "Which choice is best supported by the excerpt?");
    next = next.replace(/Which choice best answers this question using text evidence:\s*\?/i, "Which choice is best supported by the excerpt?");
    next = next.replace(/Which answer is best supported by the excerpt about\s*\?/i, "Which answer is best supported by the excerpt?");
    next = next.replace(/Which answer is best supported by the excerpt about\s*$/i, "Which answer is best supported by the excerpt?");
    next = next.replace(/Which choice is best supported about\s*\?/i, "Which choice is best supported by the excerpt?");
    next = next.replace(/Which choice is best supported about\s*$/i, "Which choice is best supported by the excerpt?");
    next = next.replace(/Which choice gives the strongest evidence-based answer about\s*\?/i, "Which choice is best supported by the excerpt?");
    next = next.replace(/Which choice gives the strongest evidence-based answer about\s*$/i, "Which choice is best supported by the excerpt?");
    next = next.replace(/What is the strongest conclusion about\s*\?/i, "What conclusion is best supported by the excerpt?");
    next = next.replace(/What is the strongest conclusion about\s*$/i, "What conclusion is best supported by the excerpt?");
    next = next.replace(/Use details from the selection to answer this question:\s*\?/i, "Which answer is best supported by details from the selection?");
    next = next.replace(/What conclusion should a careful reader draw about\s*\?/i, "What conclusion is best supported by the excerpt?");
    next = next.replace(/What should readers understand about\s*\?/i, "What should readers understand from the excerpt?");
    next = next.replace(/How does the detail in the excerpt help answer\s*\?/i, "Which answer does the detail in the excerpt best support?");
    next = next.replace(/How does the excerpt help explain this idea:\s*\?/i, "Which answer is best supported by the excerpt?");
    next = next.replace(/Which answer is best supported by the excerpt about\s+Use text evidence\.\?/i, "Which answer is best supported by the excerpt?");
    next = next.replace(/about\s+Use text evidence\.\?/i, "using text evidence?");
    next = next.replace(/\s+\?/g, "?");
    next = next.replace(/:\s*$/g, "?");
    next = next.replace(/\?\?/g, "?");
    next = next.replace(/\s+Use text evidence\.\?$/i, "?");
    next = next.replace(/Which choice most clearly connects the evidence to\?/i, "Which choice most clearly connects the evidence to the author's claim?");
    next = next.replace(/What should a careful reader infer from the detail connected to\?/i, "What should a careful reader infer from this detail?");
    return ensureEndMark(next, "?");
  }

  function normalizeChoice(value) {
    let next = compactText(value);
    next = next.replace(/,\s*$/g, "");
    next = next.replace(/\s*\.\s*\.$/g, ".");
    return next;
  }

  function normalizeExcerpt(value, context) {
    let next = compactText(value);
    next = next.replace(/\s*\.\s*\.$/g, ".");
    next = next.replace(/\b64-\s*colors\b/gi, "64-color");
    next = next.replace(/\b24hour\b/gi, "twenty-four-hour");
    if (/includes details that help readers answer questions with text evidence about/i.test(next)) {
      const focus = context.weeklyQuestion || context.skill || "the selection";
      next = `${context.title} includes details that support careful, text-based answers about ${focus}.`;
    }
    return next;
  }

  function normalizeEvidence(value, question) {
    let next = compactText(value);
    next = next.replace(/\banswer b\b/gi, "answer B");
    next = next.replace(/\boption b\b/gi, "option B");
    next = next.replace(/\banswer c\b/gi, "answer C");
    next = next.replace(/\boption c\b/gi, "option C");
    next = next.replace(/\banswer d\b/gi, "answer D");
    next = next.replace(/\boption d\b/gi, "option D");
    next = next.replace(/\b64-\s*colors\b/gi, "64-color");
    next = next.replace(/\b24hour\b/gi, "twenty-four-hour");
    if (/^Use details from the selection to support the answer\.?$/i.test(next) && question.excerpt) {
      next = `Use the excerpt: ${question.excerpt}`;
    }
    return ensureEndMark(next, ".");
  }

  function buildReadAloud(question) {
    const choices = question.choices || {};
    const parts = [question.stem];
    letters.forEach((letter) => {
      if (choices[letter]) parts.push(`${letter}. ${choices[letter]}`);
    });
    return compactText(parts.join(" "));
  }

  function cleanQuestion(question, context) {
    if (!question || typeof question !== "object") return;
    report.questionsReviewed += 1;

    const originalStem = question.stem;
    question.stem = normalizeStem(question.stem || "");
    if (question.stem !== originalStem) report.stemsRevised += 1;

    if (question.choices && typeof question.choices === "object") {
      letters.forEach((letter) => {
        if (!(letter in question.choices)) return;
        const original = question.choices[letter];
        const cleaned = normalizeChoice(original);
        if (cleaned !== original) {
          question.choices[letter] = cleaned;
          report.choicesRevised += 1;
        }
      });
    }

    if ("excerpt" in question) {
      const original = question.excerpt;
      question.excerpt = normalizeExcerpt(question.excerpt, context);
      if (question.excerpt !== original) report.excerptsRevised += 1;
    }

    ["rationale", "text_evidence"].forEach((field) => {
      if (!(field in question)) return;
      const original = question[field];
      question[field] = normalizeEvidence(question[field], question);
      if (question[field] !== original) report.rationalesRevised += 1;
    });

    const rebuilt = buildReadAloud(question);
    if (rebuilt && question.read_aloud !== rebuilt) {
      question.read_aloud = rebuilt;
      report.readAloudRebuilt += 1;
    }
  }

  function shouldVaryDuplicateStem(stem) {
    return /best supported|careful reader|text evidence|detail-based answer|from the excerpt|uses the excerpt/i.test(stem);
  }

  function reduceDuplicateStems(questions) {
    const groups = new Map();
    questions.forEach((question) => {
      if (!question?.stem) return;
      const key = question.stem.toLowerCase();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(question);
    });

    groups.forEach((group, stem) => {
      if (group.length < 2 || !shouldVaryDuplicateStem(stem)) return;
      report.duplicateStemGroups += 1;
      group.forEach((question, index) => {
        if (index === 0) return;
        question.stem = duplicateStemTemplates[index % duplicateStemTemplates.length];
        question.read_aloud = buildReadAloud(question);
        report.stemsRevised += 1;
        report.readAloudRebuilt += 1;
      });
    });
  }


  function hashText(value) {
    let hash = 2166136261;
    const text = String(value || "");
    for (let i = 0; i < text.length; i += 1) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededShuffle(items, seedText) {
    const result = [...items];
    let seed = hashText(seedText) || 1;
    const next = () => {
      seed ^= seed << 13; seed >>>= 0;
      seed ^= seed >> 17;
      seed ^= seed << 5; seed >>>= 0;
      return seed / 4294967296;
    };
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(next() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  // Balance correct-answer positions within a set (one level, or the
  // standardized test) so no letter is correct far more often than others.
  // Choice texts and the correct content do not change; only positions move.
  function balanceAnswerPositions(questions) {
    if (!Array.isArray(questions)) return;
    const usable = questions.filter(
      (q) => q && q.choices && letters.every((letter) => q.choices[letter]) && letters.includes(q.correct_choice)
    );
    if (usable.length < 4) return;
    const base = Math.floor(usable.length / 4);
    const extra = usable.length % 4;
    const extraLetters = seededShuffle(letters, `extra:${usable[0].item_id}:${usable.length}`).slice(0, extra);
    const targets = [];
    letters.forEach((letter) => {
      const count = base + (extraLetters.includes(letter) ? 1 : 0);
      for (let i = 0; i < count; i += 1) targets.push(letter);
    });
    const shuffledTargets = seededShuffle(targets, `targets:${usable[0].item_id}:${usable.length}`);
    const ordered = [...usable].sort(
      (a, b) => hashText(a.item_id) - hashText(b.item_id) || String(a.item_id).localeCompare(String(b.item_id))
    );
    ordered.forEach((question, index) => {
      const target = shuffledTargets[index];
      const oldCorrect = question.correct_choice;
      if (target === oldCorrect) return;
      const distractorLetters = letters.filter((letter) => letter !== oldCorrect);
      const shuffledDistractors = seededShuffle(distractorLetters, `distractors:${question.item_id}`);
      const remainingSlots = letters.filter((letter) => letter !== target);
      const oldToNew = { [oldCorrect]: target };
      const newChoices = { [target]: question.choices[oldCorrect] };
      shuffledDistractors.forEach((oldLetter, slotIndex) => {
        const slot = remainingSlots[slotIndex];
        newChoices[slot] = question.choices[oldLetter];
        oldToNew[oldLetter] = slot;
      });
      question.choices = newChoices;
      question.correct_choice = target;
      ["rationale", "text_evidence"].forEach((field) => {
        if (typeof question[field] !== "string") return;
        question[field] = question[field].replace(
          /\b(answer|option|choice) ([A-D])\b/gi,
          (match, word, letter) => `${word} ${oldToNew[letter.toUpperCase()] || letter}`
        );
      });
      question.read_aloud = buildReadAloud(question);
      report.answersBalanced += 1;
      report.readAloudRebuilt += 1;
    });
  }

  const excerptStopWords = new Set(
    "the a an and or of to in is are was were what which who why how when where does do did best most mainly about from with that this these those selection excerpt story text author reader following".split(" ")
  );

  function excerptTokens(value) {
    return new Set(
      String(value || "")
        .toLowerCase()
        .replace(/[^a-z0-9 ]/g, " ")
        .split(/\s+/)
        .filter((word) => word.length > 2 && !excerptStopWords.has(word))
    );
  }

  // Give questions that have no excerpt the best-matching excerpt already
  // used elsewhere in the same selection, scored by shared key words with
  // the stem, correct answer, and rationale. Weak matches are left for
  // expert revision rather than guessed.
  function assignMissingExcerpts(allQuestions) {
    const pool = [...new Set(allQuestions.map((q) => q.excerpt).filter((e) => e && String(e).trim() && !/includes details that support careful/i.test(e)))]
      .map((excerpt) => ({ excerpt, tokens: excerptTokens(excerpt) }));
    if (!pool.length) return;
    allQuestions.forEach((question) => {
      const hasRealExcerpt = question.excerpt && String(question.excerpt).trim()
        && !/includes details that support careful/i.test(question.excerpt);
      if (hasRealExcerpt) return;
      const questionTokens = excerptTokens(
        `${question.stem || ""} ${question.choices?.[question.correct_choice] || ""} ${question.rationale || ""}`
      );
      let best = null;
      let bestScore = 0;
      pool.forEach((candidate) => {
        let score = 0;
        questionTokens.forEach((token) => { if (candidate.tokens.has(token)) score += 1; });
        if (score > bestScore) { bestScore = score; best = candidate; }
      });
      if (best && bestScore >= 3) {
        question.excerpt = best.excerpt;
        if (!question.text_evidence || /use details from the selection/i.test(question.text_evidence)) {
          question.text_evidence = `Use the excerpt: ${best.excerpt}`;
        }
        report.excerptsAssigned += 1;
      }
    });
  }

  function cleanQuestionSet(questions, context) {
    if (!Array.isArray(questions)) return;
    questions.forEach((question) => cleanQuestion(question, context));
    reduceDuplicateStems(questions);
    balanceAnswerPositions(questions);
  }

  function cleanSelection(selection) {
    const context = {
      title: selection.title || "This selection",
      weeklyQuestion: selection.weekly_question || "",
      skill: selection.reading_skill || "",
    };
    (selection.assessment_levels || []).forEach((level) => cleanQuestionSet(level.questions, context));
    cleanQuestionSet(selection.standardized_test?.questions, context);
    cleanQuestionSet(selection.questions, context);
    assignMissingExcerpts([
      ...(selection.assessment_levels || []).flatMap((level) => level.questions || []),
      ...(selection.standardized_test?.questions || []),
    ]);
  }

  function cleanSkillData(data) {
    (data?.units || []).forEach((unit) => {
      (unit.passages || []).forEach((passage) => {
        cleanQuestionSet(passage.questions, {
          title: passage.title || unit.title || "This passage",
          weeklyQuestion: unit.focus || "",
          skill: unit.skill || "",
        });
      });
    });
  }

  cleanSkillData(window.AUTHORS_PURPOSE_DATA);
  (window.READING_SKILLS_DATA?.skills || []).forEach(cleanSkillData);
  (window.READING_SELECTIONS_DATA?.selections || []).forEach(cleanSelection);
  window.PASSAGEPATH_QUESTION_QUALITY_REPORT = report;
})();
