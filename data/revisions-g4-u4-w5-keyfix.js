// Grade 4 Unit 4 Week 5 pure key-fault fixes only (2026-12-17).
// Selection remains TEMPORARY and NOT textbook-verified: these six items were
// wrong or ambiguous under either the app retelling or the traditional tales.
// No traditional-tale story changes were applied. Loaded after reduced15.
(function () {
  const revisions = {
 "g4-u4-w5-icarus-great-turnip-l04-q025": {
  "stem": "In the excerpt, 'ornate' suggests the maze had —",
  "choices": {
   "A": "Broken, missing stone parts",
   "B": "Hidden, secret wooden parts",
   "C": "Many fancy, detailed parts",
   "D": "Few plain, simple parts"
  },
  "correct_choice": "C",
  "rationale": "Ornate means fancy, with many detailed parts.",
  "excerpt": "\"Daedalus was a talented and creative builder. … He was asked to build a special maze outside the royal palace. It was to have twists and turns and traps. It was to be the most confusing and ornate maze there ever was.\"",
  "text_evidence": "most confusing and ornate maze"
 },
 "g4-u4-w5-icarus-great-turnip-l06-q004": {
  "stem": "Whom did Feather Woman meet after she turned from the wildflowers?",
  "choices": {
   "A": "Morning Star shines brighter than before",
   "B": "The other women call her back to camp",
   "C": "Morning Star speaks to her nearby",
   "D": "The wildflowers cover the path to camp"
  },
  "correct_choice": "C",
  "rationale": "The excerpt ends as Morning Star speaks to her.",
  "excerpt": "\"One morning, as she and the other women were returning to the camp, Feather Woman turned away from the sky for a few moments to admire a patch of yellow wildflowers.\" I am the Morning Star,",
  "text_evidence": "I am the Morning Star"
 },
 "g4-u4-w5-icarus-great-turnip-l09-q001": {
  "stem": "Which use of 'commission' would be wrong for Daedalus's royal task?",
  "choices": {
   "A": "His commission came from the King himself",
   "B": "His commission was to build the maze",
   "C": "His commission was a feast held afterward",
   "D": "His commission honored his building skill"
  },
  "correct_choice": "C",
  "rationale": "Here commission is the royal order to build the maze, not a feast.",
  "excerpt": "\"Daedalus was a talented and creative builder. One day, Daedalus was given a high honor by the King... Daedalus accepted the commission with glee.\"",
  "text_evidence": "\"Daedalus was a talented and creative builder. One day, Daedalus was given a high honor by the King... Daedalus accepted the commission with glee.\""
 },
 "g4-u4-w5-icarus-great-turnip-l09-q006": {
  "stem": "Sky people guiding stars along their routes shows cooperation because they —",
  "choices": {
   "A": "Each work without knowing the others",
   "B": "Each guide only their own family",
   "C": "Work together on a shared sky job",
   "D": "Each rest while the stars move alone"
  },
  "correct_choice": "C",
  "rationale": "The sky people share the work of guiding the stars.",
  "excerpt": "\"The sky was very near, and the stars were bright and close overhead, even during the day. Feather Woman could see the sky people guiding them along their routes.\"",
  "text_evidence": "\"The sky was very near, and the stars were bright and close overhead, even during the day. Feather Woman could see the sky people guiding them along their routes.\""
 },
 "g4-u4-w5-icarus-great-turnip-l10-q003": {
  "stem": "Calling the maze 'ornate' as well as 'complicated' most helps readers picture it as —",
  "choices": {
   "A": "A broken ruin built long ago by kings",
   "B": "A plain path built to welcome guests",
   "C": "A fancy puzzle with rich, detailed parts",
   "D": "A bright garden built for royal parties"
  },
  "correct_choice": "C",
  "rationale": "Ornate means fancy and richly detailed.",
  "excerpt": "\"Careful not to be seen, Icarus stayed behind Daedalus all the way to the palace's rear courtyard, where he gasped at the complicated and ornate puzzle before him.\" \"By order of the King himself, the maze was to be large enough for people to walk through. It was to have twists and turns and traps. It was to be the most confusing maze there ever was. But most of all, the King ordered that nobody in the land would be able to figure out how to walk through it all the way to the end.\"",
  "text_evidence": "\"Careful not to be seen, Icarus stayed behind Daedalus all the way to the palace's rear courtyard, where he gasped at the complicated and ornate puzzle before him.\" \"By order of the King himself, the maze was to be large enough for people to walk through. It was to have twists and turns and traps. It was to be the most confusing maze there ever was. But most of all, the King ordered that nobody in the land would be able to figure out how to walk through it all the way to the end.\""
 },
 "g4-u4-w5-icarus-great-turnip-std-q022": {
  "stem": "Before pulling the turnip, Feather Woman can best be described as —",
  "choices": {
   "A": "Angry at Morning Star",
   "B": "Planning to leave the sky",
   "C": "Curious about the turnip",
   "D": "Sleepy in the garden"
  },
  "correct_choice": "C",
  "rationale": "She could not hold back her curiosity any more.",
  "excerpt": "\"Feather Woman could not hold back her curiosity any more … she went to the large turnip and began to dig the dirt up around it.\"",
  "text_evidence": "\"Feather Woman could not hold back her curiosity any more … she went to the large turnip and began to dig the dirt up around it.\""
 }
};
  const selections = window.READING_SELECTIONS_DATA?.selections || [];
  selections.forEach((selection) => {
    [...(selection.assessment_levels || []).flatMap((l) => l.questions || []), ...(selection.standardized_test?.questions || [])]
      .forEach((question) => {
        const revision = revisions[question.item_id];
        if (revision) {
          Object.assign(question, revision);
          const parts=[question.stem]; ["A","B","C","D"].forEach((l)=>{if(question.choices?.[l])parts.push(`${l}. ${question.choices[l]}`);});
          question.read_aloud=parts.join(" ").replace(/\s+/g," ").trim();
        }
      });
  });
})();
