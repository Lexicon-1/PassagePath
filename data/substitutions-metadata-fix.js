// Approved-substitutions metadata fix (2026-12-18). Prepared only, not wired by this worker.
// Verified against supplied text/transcriptions + audit reports: G5 U1W3, U3W2, U4W2, U4W3,
// U5W3 (temporary, body unverified), G4 U3W2, U4W1 metadata already correct in
// scope-sequence-metadata.js + live data; no change for those seven.
// Only G4 U4W5 carried copied/wrong metadata (author "Esther Mizrachi and
// Sally Hartin-Young", genre "Paired Traditional Text", skill "Selection Assessment").
// Author/skill below are frank placeholders: myView pp.373-391, Preview Vocabulary and
// Close Read margins are still unseen, so they are NOT textbook-verified.
(function () {
  const selections = window.READING_SELECTIONS_DATA?.selections || [];
  selections.forEach((selection) => {
    if (selection.grade === 4 && selection.unit === 4 && selection.week === 5) {
      selection.author = "Traditional tales (retold)";
      selection.genre = "Myth";
      selection.reading_skill = "Infer Theme";
      selection.reading_strategy = "Use Text Evidence";
      selection.title = "Unit 4, Week 5: The Story of Icarus and The Giant Turnip";
      selection.vocabulary = ["ornate", "commission", "maze", "glee", "cooperation"];
      selection.unit_title = "Impacts";
    }
  });
})();
