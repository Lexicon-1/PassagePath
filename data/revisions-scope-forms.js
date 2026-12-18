// Scope-and-sequence forms fix (2026-12-18): G3 scope lists "dreams" (not dream);
// preparations exact in body; Ivy scope words tested via in-text related forms
// (migration/opportunities/struggling/discrimination) and dated entries for chronological.
// No invented quotations; choices/answers unchanged.
(function () {
  const revisions = {
 "g3-u1-w2-why-the-sky-is-far-away-l04-q001": {
  "excerpt": "The musicians practiced, the mask makers carved their masks in secret, and everywhere the children watched the preparations in wonder."
 },
 "g3-u1-w2-why-the-sky-is-far-away-l08-q001": {
  "excerpt": "The musicians practiced, the mask makers carved their masks in secret, and everywhere the children watched the preparations in wonder."
 },
 "g3-u1-w2-why-the-sky-is-far-away-std-q002": {
  "excerpt": "The musicians practiced, the mask makers carved their masks in secret, and everywhere the children watched the preparations in wonder."
 },
 "g3-u1-w3-cocoliso-l01-q001": {
  "stem": "What does Alejandro dreams of doing one day?",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l02-q005": {
  "stem": "In this sentence, dreams means Alejandro ____.",
  "excerpt": "Alejandro dreams of flying.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l03-q004": {
  "stem": "Which word is closest in meaning to dreams here?",
  "excerpt": "He dreams of being an airplane pilot.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l04-q003": {
  "stem": "Dreams are something a person ____.",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l05-q002": {
  "stem": "Which sentence shows Alejandro's dreams best?",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. \u201cIf I could fly,\u201d sighs Alejandro, \u201cthat would be amazing.\u201d",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l06-q001": {
  "stem": "Papi's words show he believes Alejandro's dreams ____.",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. \u201cOne day, Ale,\u201d says Papi with a smile. \u201cOne day, you will fly.\u201d",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l07-q005": {
  "stem": "Why does Alejandro say 'when' and not 'if' here?",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. \u201cWhen I am a pilot, I will zoom through the air,\u201d he says.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l08-q004": {
  "stem": "How does this action connect to Alejandro's dreams?",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. He puts out his arms like wings and looks up at the drifting clouds.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l09-q003": {
  "stem": "Dr. Fernanda's words support Alejandro's dreams by ____.",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. \u201cYou'll be a pilot for sure!\u201d says Dr. Fernanda.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-l10-q002": {
  "stem": "How does Alejandro's dreams grow at the end?",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. \u201cI still want to be a pilot. But I also want to be a scientist, just like Dr. Fernanda.\u201d",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-std-q001": {
  "stem": "Which idea best explains the word finally in his dreams?",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. And Alejandro feels as if he can finally fly.",
  "vocab_word": "dreams"
 },
 "g3-u1-w3-cocoliso-std-q006": {
  "stem": "What does just show about Alejandro's dreams here?",
  "excerpt": "Alejandro dreams of flying. He dreams of being an airplane pilot. \u201cOh, I don't want to be just a pilot anymore!\u201d says Alejandro.",
  "vocab_word": "dreams"
 },
 "g5-u1-w3-ivys-journal-l01-q006": {
  "excerpt": "May 2 ... May 11 ... May 18 ... \"Today is the first day of planting season.\""
 },
 "g5-u1-w3-ivys-journal-l02-q024": {
  "excerpt": "May 2 ... May 11 ... May 18 ... \"Today is my twelfth birthday.\""
 },
 "g5-u1-w3-ivys-journal-l04-q012": {
  "excerpt": "May 2 ... May 11 ... May 18 ... Harvest time is finally here"
 },
 "g5-u1-w3-ivys-journal-l05-q002": {
  "excerpt": "May 2 ... May 11 ... May 18 ... \"Today is my twelfth birthday.\" \u2026 \"It's Thanksgiving Day, so we all have the day off.\""
 },
 "g5-u1-w3-ivys-journal-l08-q003": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do. companies that manufacture equipment for the military cannot practice discrimination. ... Not everyone was welcoming when we arrived."
 },
 "g5-u1-w3-ivys-journal-l09-q018": {
  "excerpt": "May 2 ... May 11 ... May 18 ... Today is my twelfth birthday. ... Today is the first day of planting season. ... we were on our way to California! ... Today was a special day\u2014I went to a library for the first time!"
 },
 "g5-u1-w3-ivys-journal-l10-q006": {
  "excerpt": "May 2 ... May 11 ... May 18 ... Today is my twelfth birthday. ... It's Thanksgiving Day, so we all have the day off. ... this is our home now."
 }
};
  const selections = window.READING_SELECTIONS_DATA?.selections || [];
  selections.forEach((selection) => {
    if (Array.isArray(selection.vocabulary)) selection.vocabulary = selection.vocabulary.map(w => w === 'dream' ? 'dreams' : w);
    const sets = [...(selection.assessment_levels||[]).map(l=>l.questions||[]), selection.standardized_test?.questions||[], selection.questions||[]];
    sets.forEach(qs => qs.forEach(q => { const r = revisions[q.item_id]; if (r) Object.assign(q, r); }));
  });
})();
