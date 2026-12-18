// Grade 5 vocabulary-excerpt fix + U5 W2 "condenses" rebalance (prepared 2026-12-18, NOT wired/published).
// Ahmad rule: every vocabulary question's excerpt includes the exact target word from the text itself.
// 411 revisions: 188 exact-word misses + 211 gloss-only excerpts replaced with text sentences
// + 12 Close Read items in U5 W2 converted to "condenses" vocabulary (5/5/5 per level, std 10/20/20).
// EXCEPTION (frank): Ivy's Journal (U1 W3) - migrate/opportunity/struggle do not occur in exact form
// in the entries (migration/opportunities/struggling used); chronological does not occur at all
// (dated-entry excerpts kept). No quotations invented for these.
// WIRING: load AFTER data/question-categories.js AND data/scope-sequence-metadata.js
// (this overlay sets category on converted items and the U5 W2 vocabulary array).
(function () {
  const revisions = {
 "g5-u1-w1-path-to-paper-son-l01-q023": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "stem": "In the excerpt, what does \"immigration\" mean?"
 },
 "g5-u1-w1-path-to-paper-son-l02-q013": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-l02-q020": {
  "excerpt": "When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing.",
  "text_evidence": "Textbook: When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing."
 },
 "g5-u1-w1-path-to-paper-son-l02-q022": {
  "excerpt": "The Chinese Exclusion Act of 1882 prohibited Chinese laborers from sending for their families to join them in the United States. But merchants and U.S. citizens were allowed to do so.",
  "text_evidence": "Textbook: The Chinese Exclusion Act of 1882 prohibited Chinese laborers from sending for their families to join them in the United States. But merchants and U.S. citizens were allowed to do so."
 },
 "g5-u1-w1-path-to-paper-son-l03-q001": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-l03-q006": {
  "excerpt": "\"With the city's birth records destroyed, some Chinese saw an opportunity.\"",
  "text_evidence": "Textbook: \"With the city's birth records destroyed, some Chinese saw an opportunity.\""
 },
 "g5-u1-w1-path-to-paper-son-l03-q011": {
  "excerpt": "\"But merchants and U.S. citizens were allowed to do so.\"",
  "text_evidence": "Textbook: \"But merchants and U.S. citizens were allowed to do so.\""
 },
 "g5-u1-w1-path-to-paper-son-l03-q014": {
  "excerpt": "When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing.",
  "text_evidence": "Textbook: When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing."
 },
 "g5-u1-w1-path-to-paper-son-l03-q019": {
  "excerpt": "He received his Certificate of Identity, which stated he was admitted as the \"son of a native.\"",
  "text_evidence": "Textbook: He received his Certificate of Identity, which stated he was admitted as the \"son of a native.\""
 },
 "g5-u1-w1-path-to-paper-son-l07-q006": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-l07-q011": {
  "excerpt": "\"Once satisfied with the answers, Share Kim was allowed entry to America. He received his Certificate of Identity, which stated he was admitted as the 'son of a native.'\"",
  "text_evidence": "Textbook: \"Once satisfied with the answers, Share Kim was allowed entry to America. He received his Certificate of Identity, which stated he was admitted as the 'son of a native.'\""
 },
 "g5-u1-w1-path-to-paper-son-l08-q016": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-l09-q011": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-l10-q001": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-l10-q008": {
  "excerpt": "When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing.",
  "text_evidence": "Textbook: When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing."
 },
 "g5-u1-w1-path-to-paper-son-l10-q023": {
  "excerpt": "But merchants and U.S. citizens were allowed to do so.",
  "text_evidence": "Textbook: But merchants and U.S. citizens were allowed to do so."
 },
 "g5-u1-w1-path-to-paper-son-std-q003": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-std-q012": {
  "excerpt": "Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916.",
  "text_evidence": "Textbook: Fourteen-year-old Louie Share Kim arrived at the Angel Island Immigration Station from Guangdong Province, China, in 1916."
 },
 "g5-u1-w1-path-to-paper-son-std-q021": {
  "excerpt": "The Chinese Exclusion Act of 1882 prohibited Chinese laborers from sending for their families to join them in the United States. But merchants and U.S. citizens were allowed to do so.",
  "text_evidence": "Textbook: The Chinese Exclusion Act of 1882 prohibited Chinese laborers from sending for their families to join them in the United States. But merchants and U.S. citizens were allowed to do so."
 },
 "g5-u1-w1-path-to-paper-son-std-q023": {
  "excerpt": "When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing.",
  "text_evidence": "Textbook: When a \"paper son\" bought an identity, he also purchased a coaching book or notes that provided both the questions and answers that might be asked during immigration processing."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l01-q006": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "stem": "In the excerpt, what does “astrobiologists” mean?"
 },
 "g5-u1-w2-life-on-earth-and-beyond-l01-q024": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l03-q001": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l03-q006": {
  "excerpt": "The sensors measured the light and moisture inside the rocks year-round.",
  "text_evidence": "Textbook: The sensors measured the light and moisture inside the rocks year-round."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l03-q015": {
  "excerpt": "A colony of microbes was living in pores just under the surface.",
  "text_evidence": "Textbook: A colony of microbes was living in pores just under the surface."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l03-q021": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l03-q025": {
  "excerpt": "The atmosphere on Mars is too thin to block dangerous radiation from the sun.",
  "text_evidence": "Textbook: The atmosphere on Mars is too thin to block dangerous radiation from the sun."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l04-q001": {
  "excerpt": "The sensors measured the light and moisture inside the rocks year-round.",
  "text_evidence": "Textbook: The sensors measured the light and moisture inside the rocks year-round."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l04-q011": {
  "excerpt": "A colony of microbes was living in pores just under the surface.",
  "text_evidence": "Textbook: A colony of microbes was living in pores just under the surface.",
  "stem": "Microbes belong in which category, based on the excerpt?"
 },
 "g5-u1-w2-life-on-earth-and-beyond-l04-q014": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l04-q020": {
  "excerpt": "A colony of microbes was living in pores just under the surface.",
  "text_evidence": "Textbook: A colony of microbes was living in pores just under the surface."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l04-q025": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars.",
  "stem": "Rovers belong in which category, based on the excerpt?"
 },
 "g5-u1-w2-life-on-earth-and-beyond-l05-q001": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l05-q002": {
  "excerpt": "A colony of microbes was living in pores just under the surface.",
  "text_evidence": "Textbook: A colony of microbes was living in pores just under the surface."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l05-q003": {
  "excerpt": "A colony of microbes was living in pores just under the surface.",
  "text_evidence": "Textbook: A colony of microbes was living in pores just under the surface."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l05-q004": {
  "excerpt": "The sensors measured the light and moisture inside the rocks year-round.",
  "text_evidence": "Textbook: The sensors measured the light and moisture inside the rocks year-round."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l05-q005": {
  "excerpt": "The atmosphere on Mars is too thin to block dangerous radiation from the sun.",
  "text_evidence": "Textbook: The atmosphere on Mars is too thin to block dangerous radiation from the sun."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l05-q006": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l06-q001": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l06-q006": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l07-q020": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l07-q023": {
  "excerpt": "The sensors measured the light and moisture inside the rocks year-round.",
  "text_evidence": "Textbook: The sensors measured the light and moisture inside the rocks year-round."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l07-q024": {
  "excerpt": "The atmosphere on Mars is too thin to block dangerous radiation from the sun.",
  "text_evidence": "Textbook: The atmosphere on Mars is too thin to block dangerous radiation from the sun."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l07-q025": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l08-q018": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l08-q021": {
  "excerpt": "The sensors measured the light and moisture inside the rocks year-round.",
  "text_evidence": "Textbook: The sensors measured the light and moisture inside the rocks year-round."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l09-q006": {
  "excerpt": "The sensors measured the light and moisture inside the rocks year-round.",
  "text_evidence": "Textbook: The sensors measured the light and moisture inside the rocks year-round."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l09-q019": {
  "excerpt": "A colony of microbes was living in pores just under the surface.",
  "text_evidence": "Textbook: A colony of microbes was living in pores just under the surface."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l09-q024": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l10-q005": {
  "excerpt": "The sensors measured the light and moisture inside the rocks year-round.",
  "text_evidence": "Textbook: The sensors measured the light and moisture inside the rocks year-round."
 },
 "g5-u1-w2-life-on-earth-and-beyond-l10-q014": {
  "excerpt": "A colony of microbes was living in pores just under the surface.",
  "text_evidence": "Textbook: A colony of microbes was living in pores just under the surface."
 },
 "g5-u1-w2-life-on-earth-and-beyond-std-q002": {
  "excerpt": "The atmosphere on Mars is too thin to block dangerous radiation from the sun.",
  "text_evidence": "Textbook: The atmosphere on Mars is too thin to block dangerous radiation from the sun.",
  "stem": "In paragraph 15, life on Mars would need to be “shielded from solar radiation.” Radiation is best understood as —"
 },
 "g5-u1-w2-life-on-earth-and-beyond-std-q003": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w2-life-on-earth-and-beyond-std-q011": {
  "excerpt": "McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "text_evidence": "Textbook: McKay and other astrobiologists look for signs of life in extreme climates on Earth.",
  "stem": "Which sentence uses astrobiologists as the text does in the excerpt?"
 },
 "g5-u1-w2-life-on-earth-and-beyond-std-q035": {
  "excerpt": "In January 2004 two robotic rovers landed on Mars.",
  "text_evidence": "Textbook: In January 2004 two robotic rovers landed on Mars."
 },
 "g5-u1-w3-ivys-journal-l01-q001": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l01-q011": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l01-q015": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l02-q010": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l02-q015": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l02-q019": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l03-q001": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l03-q003": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l03-q006": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l04-q011": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l04-q013": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l04-q020": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l05-q001": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l05-q003": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l05-q005": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l06-q001": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l06-q003": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l06-q006": {
  "excerpt": "companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity.",
  "text_evidence": "Textbook: companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity."
 },
 "g5-u1-w3-ivys-journal-l06-q011": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l07-q001": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l07-q003": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l07-q004": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l07-q005": {
  "excerpt": "companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity.",
  "text_evidence": "Textbook: companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity."
 },
 "g5-u1-w3-ivys-journal-l08-q001": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l08-q004": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l08-q005": {
  "excerpt": "companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity.",
  "text_evidence": "Textbook: companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity."
 },
 "g5-u1-w3-ivys-journal-l09-q002": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l09-q006": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l09-q008": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-l10-q002": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-l10-q003": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-l10-q007": {
  "excerpt": "\"It's another part of the discrimination that we face.\"",
  "text_evidence": "Textbook: \"It's another part of the discrimination that we face.\""
 },
 "g5-u1-w3-ivys-journal-l10-q011": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-std-q001": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-std-q002": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-std-q003": {
  "excerpt": "companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity.",
  "text_evidence": "Textbook: companies that manufacture equipment for the military cannot practice discrimination. That means they can't refuse to hire workers because of their race or ethnicity."
 },
 "g5-u1-w3-ivys-journal-std-q011": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w3-ivys-journal-std-q019": {
  "excerpt": "This kind of movement of people from one place to another is called a “migration.”",
  "text_evidence": "Textbook: This kind of movement of people from one place to another is called a “migration.”"
 },
 "g5-u1-w3-ivys-journal-std-q021": {
  "excerpt": "Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do.",
  "text_evidence": "Textbook: Mama says that Jim Crow is a way to keep black people from having the same opportunities that white people do."
 },
 "g5-u1-w3-ivys-journal-std-q028": {
  "excerpt": "Our farm is struggling, and money is tight.",
  "text_evidence": "Textbook: Our farm is struggling, and money is tight."
 },
 "g5-u1-w4-poetry-collection-std-q022": {
  "excerpt": "They traversed their dreams, set their course / Voyaging over oceans and seas.",
  "text_evidence": "Textbook: They traversed their dreams, set their course / Voyaging over oceans and seas."
 },
 "g5-u1-w5-picturesque-journeys-l03-q011": {
  "excerpt": "There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading.",
  "text_evidence": "Textbook: There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading."
 },
 "g5-u1-w5-picturesque-journeys-l03-q014": {
  "excerpt": "Gauguin felt that many French artists imitated each other",
  "text_evidence": "Textbook: Gauguin felt that many French artists imitated each other"
 },
 "g5-u1-w5-picturesque-journeys-l07-q002": {
  "excerpt": "There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading.",
  "text_evidence": "Textbook: There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading."
 },
 "g5-u1-w5-picturesque-journeys-l08-q004": {
  "excerpt": "Gauguin felt that many French artists imitated each other rather than trying to create something new and different.",
  "text_evidence": "Textbook: Gauguin felt that many French artists imitated each other rather than trying to create something new and different."
 },
 "g5-u1-w5-picturesque-journeys-l09-q002": {
  "excerpt": "There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading.",
  "text_evidence": "Textbook: There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading."
 },
 "g5-u1-w5-picturesque-journeys-std-q031": {
  "excerpt": "There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading.",
  "text_evidence": "Textbook: There, she was inspired by the ideas of Arthur Wesley Dow, who believed that artists should express themselves using color, lines, and shading."
 },
 "g5-u2-w1-far-from-shore-l02-q006": {
  "excerpt": "All this information helps us have a more complete picture of the ecosystem of the tropical ocean.",
  "text_evidence": "Textbook: All this information helps us have a more complete picture of the ecosystem of the tropical ocean."
 },
 "g5-u2-w1-far-from-shore-l02-q011": {
  "excerpt": "We collect water samples from the surface down to 1,000 meters to look at the water's nutrients and chlorophyll.",
  "text_evidence": "Textbook: We collect water samples from the surface down to 1,000 meters to look at the water's nutrients and chlorophyll."
 },
 "g5-u2-w1-far-from-shore-l05-q001": {
  "excerpt": "All this information helps us have a more complete picture of the ecosystem of the tropical ocean.",
  "text_evidence": "Textbook: All this information helps us have a more complete picture of the ecosystem of the tropical ocean."
 },
 "g5-u2-w1-far-from-shore-l05-q005": {
  "excerpt": "“Bridge, flying bridge—we have dolphins,” she says. “Please turn twenty degrees to the left. Over.”",
  "text_evidence": "Textbook: “Bridge, flying bridge—we have dolphins,” she says. “Please turn twenty degrees to the left. Over.”"
 },
 "g5-u2-w1-far-from-shore-l05-q011": {
  "excerpt": "Beaufort 0 (a nautical scale that assigns numbers based on wind speed and waves)",
  "text_evidence": "Textbook: Beaufort 0 (a nautical scale that assigns numbers based on wind speed and waves)"
 },
 "g5-u2-w1-far-from-shore-l05-q018": {
  "excerpt": "We collect water samples from the surface down to 1,000 meters to look at the water's nutrients and chlorophyll.",
  "text_evidence": "Textbook: We collect water samples from the surface down to 1,000 meters to look at the water's nutrients and chlorophyll."
 },
 "g5-u2-w1-far-from-shore-l05-q020": {
  "excerpt": "\"The result was the formation of the United States Marine Mammal Protection Act, which protects dolphins and other marine mammals in U.S. waters. Now most marine mammals are also protected by international law.\"",
  "text_evidence": "Textbook: \"The result was the formation of the United States Marine Mammal Protection Act, which protects dolphins and other marine mammals in U.S. waters. Now most marine mammals are also protected by international law.\""
 },
 "g5-u2-w1-far-from-shore-l06-q001": {
  "excerpt": "Beaufort 0 (a nautical scale that assigns numbers based on wind speed and waves)",
  "text_evidence": "Textbook: Beaufort 0 (a nautical scale that assigns numbers based on wind speed and waves)"
 },
 "g5-u2-w1-far-from-shore-std-q012": {
  "excerpt": "All this information helps us have a more complete picture of the ecosystem of the tropical ocean.",
  "text_evidence": "Textbook: All this information helps us have a more complete picture of the ecosystem of the tropical ocean."
 },
 "g5-u2-w1-far-from-shore-std-q021": {
  "excerpt": "All this information helps us have a more complete picture of the ecosystem of the tropical ocean.",
  "text_evidence": "Textbook: All this information helps us have a more complete picture of the ecosystem of the tropical ocean."
 },
 "g5-u2-w2-a-place-for-frogs-l03-q015": {
  "excerpt": "When people work to restore these wild places, frogs can live and grow.\" When scientists noticed the problem, they began to carefully burn some forest areas so gopher frogs can survive.",
  "text_evidence": "Textbook: When people work to restore these wild places, frogs can live and grow.\" When scientists noticed the problem, they began to carefully burn some forest areas so gopher frogs can survive."
 },
 "g5-u2-w2-a-place-for-frogs-l03-q020": {
  "excerpt": "Now scientists are hoping the frogs can make a comeback.",
  "text_evidence": "Textbook: Now scientists are hoping the frogs can make a comeback."
 },
 "g5-u2-w2-a-place-for-frogs-l03-q021": {
  "excerpt": "Scientists think the fungus is growing and spreading quickly because Earth is warming up.",
  "text_evidence": "Textbook: Scientists think the fungus is growing and spreading quickly because Earth is warming up."
 },
 "g5-u2-w2-a-place-for-frogs-l04-q001": {
  "excerpt": "Some frogs are harmed by poisons used to kill insects. When people stop spraying these dangerous chemicals, frogs can live and grow. Join a group of people working to protect or restore wetlands near your home.",
  "text_evidence": "Textbook: Some frogs are harmed by poisons used to kill insects. When people stop spraying these dangerous chemicals, frogs can live and grow. Join a group of people working to protect or restore wetlands near your home."
 },
 "g5-u2-w2-a-place-for-frogs-l04-q020": {
  "excerpt": "Now scientists are hoping the frogs can make a comeback.",
  "text_evidence": "Textbook: Now scientists are hoping the frogs can make a comeback."
 },
 "g5-u2-w2-a-place-for-frogs-l04-q021": {
  "excerpt": "Many frogs are dying of a terrible disease caused by a fungus.",
  "text_evidence": "Textbook: Many frogs are dying of a terrible disease caused by a fungus."
 },
 "g5-u2-w2-a-place-for-frogs-l06-q015": {
  "excerpt": "When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road.",
  "text_evidence": "Textbook: When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road."
 },
 "g5-u2-w2-a-place-for-frogs-l08-q021": {
  "excerpt": "Many frogs are dying of a terrible disease caused by a fungus.",
  "text_evidence": "Textbook: Many frogs are dying of a terrible disease caused by a fungus.",
  "stem": "Based on the excerpt, which statement about a fungus is precise?"
 },
 "g5-u2-w2-a-place-for-frogs-l09-q003": {
  "excerpt": "They travel to the pools each spring to mate and lay eggs. When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road.",
  "text_evidence": "Textbook: They travel to the pools each spring to mate and lay eggs. When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road."
 },
 "g5-u2-w2-a-place-for-frogs-l10-q002": {
  "excerpt": "\"In some towns, people watch for wood frogs on warm, rainy nights in early spring. When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road.\"",
  "text_evidence": "Textbook: \"In some towns, people watch for wood frogs on warm, rainy nights in early spring. When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road.\""
 },
 "g5-u2-w2-a-place-for-frogs-l10-q015": {
  "excerpt": "In 2006, the Center for Biological Diversity forced people to stop using the chemicals that harm frogs. Now scientists are hoping the frogs can make a comeback.",
  "text_evidence": "Textbook: In 2006, the Center for Biological Diversity forced people to stop using the chemicals that harm frogs. Now scientists are hoping the frogs can make a comeback."
 },
 "g5-u2-w2-a-place-for-frogs-std-q022": {
  "excerpt": "They travel to the pools each spring to mate and lay eggs. When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road.",
  "text_evidence": "Textbook: They travel to the pools each spring to mate and lay eggs. When they see migrating frogs, the caring citizens stop traffic while the frogs hop across the road."
 },
 "g5-u2-w3-hatchet-l02-q001": {
  "excerpt": "His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf.",
  "text_evidence": "Textbook: His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf."
 },
 "g5-u2-w3-hatchet-l02-q002": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-l02-q004": {
  "excerpt": "The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died."
 },
 "g5-u2-w3-hatchet-l02-q005": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-l02-q006": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-l03-q015": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-l03-q020": {
  "excerpt": "His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf.",
  "text_evidence": "Textbook: His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf."
 },
 "g5-u2-w3-hatchet-l03-q021": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-l03-q022": {
  "excerpt": "The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died."
 },
 "g5-u2-w3-hatchet-l03-q024": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-l04-q006": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-l04-q015": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-l04-q020": {
  "excerpt": "His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf.",
  "text_evidence": "Textbook: His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf."
 },
 "g5-u2-w3-hatchet-l04-q021": {
  "excerpt": "He had no trouble getting sparks, but the tiny bits of hot stone or metal—he couldn’t tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: He had no trouble getting sparks, but the tiny bits of hot stone or metal—he couldn’t tell which they were—just sputtered and died."
 },
 "g5-u2-w3-hatchet-l04-q022": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-l05-q001": {
  "excerpt": "His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf.",
  "text_evidence": "Textbook: His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf."
 },
 "g5-u2-w3-hatchet-l05-q005": {
  "excerpt": "The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died."
 },
 "g5-u2-w3-hatchet-l05-q010": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-l05-q014": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-l05-q023": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-l07-q005": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-l07-q010": {
  "excerpt": "The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died."
 },
 "g5-u2-w3-hatchet-l07-q015": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-l07-q020": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-l08-q001": {
  "excerpt": "His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf.",
  "text_evidence": "Textbook: His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf."
 },
 "g5-u2-w3-hatchet-l08-q005": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-l08-q010": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-l08-q015": {
  "excerpt": "The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: The tiny bits of hot stone or metal—he couldn't tell which they were—just sputtered and died."
 },
 "g5-u2-w3-hatchet-l08-q020": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-l10-q001": {
  "excerpt": "His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf. He grasped one of the quills, held his breath, and jerked.",
  "text_evidence": "Textbook: His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf. He grasped one of the quills, held his breath, and jerked."
 },
 "g5-u2-w3-hatchet-l10-q004": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-l10-q016": {
  "excerpt": "He had no trouble getting sparks, but the tiny bits of hot stone or metal—he couldn’t tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: He had no trouble getting sparks, but the tiny bits of hot stone or metal—he couldn’t tell which they were—just sputtered and died."
 },
 "g5-u2-w3-hatchet-l10-q017": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-l10-q018": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-std-q001": {
  "excerpt": "His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf.",
  "text_evidence": "Textbook: His fingers gingerly touched a group of needles that had been driven through his pants and into the fleshy part of his calf."
 },
 "g5-u2-w3-hatchet-std-q027": {
  "excerpt": "Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?",
  "text_evidence": "Textbook: Clearly there had to be something for the sparks to ignite, some kind of tinder or kindling—but what?"
 },
 "g5-u2-w3-hatchet-std-q028": {
  "excerpt": "Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take.",
  "text_evidence": "Textbook: Working as fast as he could he carefully placed the dried grass and wood pieces he had tried at first on top of the bark and was gratified to see them take."
 },
 "g5-u2-w3-hatchet-std-q041": {
  "excerpt": "It was painstaking work, slow work, and he stayed with it for over two hours.",
  "text_evidence": "Textbook: It was painstaking work, slow work, and he stayed with it for over two hours."
 },
 "g5-u2-w3-hatchet-std-q050": {
  "excerpt": "He had no trouble getting sparks, but the tiny bits of hot stone or metal—he couldn’t tell which they were—just sputtered and died.",
  "text_evidence": "Textbook: He had no trouble getting sparks, but the tiny bits of hot stone or metal—he couldn’t tell which they were—just sputtered and died."
 },
 "g5-u2-w4-tracking-monsters-l02-q009": {
  "excerpt": "Are highways and fences separating Gila monsters and creating small, fragmented populations?",
  "text_evidence": "Textbook: Are highways and fences separating Gila monsters and creating small, fragmented populations?"
 },
 "g5-u2-w4-tracking-monsters-l02-q015": {
  "excerpt": "They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w4-tracking-monsters-l03-q001": {
  "excerpt": "Gila monsters aren't easy to study. They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: Gila monsters aren't easy to study. They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w4-tracking-monsters-l03-q018": {
  "excerpt": "They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w4-tracking-monsters-l04-q011": {
  "excerpt": "They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w4-tracking-monsters-l05-q005": {
  "excerpt": "They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w4-tracking-monsters-l05-q006": {
  "excerpt": "Are highways and fences separating Gila monsters and creating small, fragmented populations?",
  "text_evidence": "Textbook: Are highways and fences separating Gila monsters and creating small, fragmented populations?"
 },
 "g5-u2-w4-tracking-monsters-l06-q002": {
  "excerpt": "They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w4-tracking-monsters-l06-q009": {
  "excerpt": "Are highways and fences separating Gila monsters and creating small, fragmented populations?",
  "text_evidence": "Textbook: Are highways and fences separating Gila monsters and creating small, fragmented populations?"
 },
 "g5-u2-w4-tracking-monsters-l07-q001": {
  "excerpt": "Gila monsters aren't easy to study. They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: Gila monsters aren't easy to study. They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w4-tracking-monsters-l10-q006": {
  "excerpt": "\"Gila monsters are an iconic species of the Sonoran Desert,\" says Kevin.",
  "text_evidence": "Textbook: \"Gila monsters are an iconic species of the Sonoran Desert,\" says Kevin."
 },
 "g5-u2-w4-tracking-monsters-std-q013": {
  "excerpt": "Are highways and fences separating Gila monsters and creating small, fragmented populations?",
  "text_evidence": "Textbook: Are highways and fences separating Gila monsters and creating small, fragmented populations?"
 },
 "g5-u2-w4-tracking-monsters-std-q029": {
  "excerpt": "They're nocturnal much of the year and spend a lot of their time in underground burrows.",
  "text_evidence": "Textbook: They're nocturnal much of the year and spend a lot of their time in underground burrows."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l02-q002": {
  "excerpt": "The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive.",
  "text_evidence": "Textbook: The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l03-q001": {
  "excerpt": "The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive.",
  "text_evidence": "Textbook: The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l03-q002": {
  "excerpt": "Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered.",
  "text_evidence": "Textbook: Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l03-q003": {
  "excerpt": "These may include how to hunt for food, recognize enemies, and cooperate with others.",
  "text_evidence": "Textbook: These may include how to hunt for food, recognize enemies, and cooperate with others."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l03-q004": {
  "excerpt": "Animals in zoos and sanctuaries have plenty of food and water.",
  "text_evidence": "Textbook: Animals in zoos and sanctuaries have plenty of food and water."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l03-q005": {
  "excerpt": "But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs.",
  "text_evidence": "Textbook: But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l04-q001": {
  "excerpt": "Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered.",
  "text_evidence": "Textbook: Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l04-q002": {
  "excerpt": "These may include how to hunt for food, recognize enemies, and cooperate with others.",
  "text_evidence": "Textbook: These may include how to hunt for food, recognize enemies, and cooperate with others."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l04-q003": {
  "excerpt": "Animals in zoos and sanctuaries have plenty of food and water.",
  "text_evidence": "Textbook: Animals in zoos and sanctuaries have plenty of food and water."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l04-q004": {
  "excerpt": "But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs.",
  "text_evidence": "Textbook: But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l04-q005": {
  "excerpt": "The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive.",
  "text_evidence": "Textbook: The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l05-q003": {
  "excerpt": "But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs.",
  "text_evidence": "Textbook: But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l05-q004": {
  "excerpt": "The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive.",
  "text_evidence": "Textbook: The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l05-q005": {
  "excerpt": "Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered.",
  "text_evidence": "Textbook: Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l06-q002": {
  "excerpt": "But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs.",
  "text_evidence": "Textbook: But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l06-q003": {
  "excerpt": "The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive.",
  "text_evidence": "Textbook: The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l06-q004": {
  "excerpt": "Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered.",
  "text_evidence": "Textbook: Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l06-q005": {
  "excerpt": "These may include how to hunt for food, recognize enemies, and cooperate with others.",
  "text_evidence": "Textbook: These may include how to hunt for food, recognize enemies, and cooperate with others."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l08-q001": {
  "excerpt": "But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs.",
  "text_evidence": "Textbook: But during the past two centuries, the species diminished. Settlers shot and poisoned the condors and took their eggs."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l08-q002": {
  "excerpt": "The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive.",
  "text_evidence": "Textbook: The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l08-q003": {
  "excerpt": "Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered.",
  "text_evidence": "Textbook: Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l08-q004": {
  "excerpt": "But animals also learn important survival skills after they're born from their parents or other members of their species. These may include how to hunt for food, recognize enemies, and cooperate with others.",
  "text_evidence": "Textbook: But animals also learn important survival skills after they're born from their parents or other members of their species. These may include how to hunt for food, recognize enemies, and cooperate with others."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l08-q005": {
  "excerpt": "Animals in zoos and sanctuaries have plenty of food and water.",
  "text_evidence": "Textbook: Animals in zoos and sanctuaries have plenty of food and water."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l10-q001": {
  "excerpt": "Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered.",
  "text_evidence": "Textbook: Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered."
 },
 "g5-u2-w5-let-wild-animals-be-wild-l10-q003": {
  "excerpt": "Animals in zoos and sanctuaries have plenty of food and water.",
  "text_evidence": "Textbook: Animals in zoos and sanctuaries have plenty of food and water."
 },
 "g5-u2-w5-let-wild-animals-be-wild-std-q007": {
  "excerpt": "But during the past two centuries, the species diminished.",
  "text_evidence": "Textbook: But during the past two centuries, the species diminished."
 },
 "g5-u2-w5-let-wild-animals-be-wild-std-q008": {
  "excerpt": "The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive.",
  "text_evidence": "Textbook: The scientists found that the animals born in captivity had a much lower survival rate in the wild. That means their species as a whole was less likely to thrive."
 },
 "g5-u2-w5-let-wild-animals-be-wild-std-q009": {
  "excerpt": "Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered.",
  "text_evidence": "Textbook: Wild animals such as these may be safe and protected under human care, but they can truly thrive only in the wild, where their natural instincts and behaviors are unfettered."
 },
 "g5-u2-w5-let-wild-animals-be-wild-std-q010": {
  "excerpt": "These may include how to hunt for food, recognize enemies, and cooperate with others.",
  "text_evidence": "Textbook: These may include how to hunt for food, recognize enemies, and cooperate with others."
 },
 "g5-u3-w1-from-love-amalia-l02-q003": {
  "excerpt": "Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change.",
  "text_evidence": "Textbook: Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change."
 },
 "g5-u3-w1-from-love-amalia-l02-q006": {
  "excerpt": "“They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”",
  "text_evidence": "Textbook: “They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”"
 },
 "g5-u3-w1-from-love-amalia-l02-q020": {
  "excerpt": "Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes.",
  "text_evidence": "Textbook: Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes."
 },
 "g5-u3-w1-from-love-amalia-l02-q023": {
  "excerpt": "Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”",
  "text_evidence": "Textbook: Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”"
 },
 "g5-u3-w1-from-love-amalia-l02-q024": {
  "excerpt": "Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say.",
  "text_evidence": "Textbook: Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say."
 },
 "g5-u3-w1-from-love-amalia-l03-q015": {
  "excerpt": "Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”",
  "text_evidence": "Textbook: Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”"
 },
 "g5-u3-w1-from-love-amalia-l03-q018": {
  "excerpt": "Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say.",
  "text_evidence": "Textbook: Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say."
 },
 "g5-u3-w1-from-love-amalia-l03-q021": {
  "excerpt": "Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes.",
  "text_evidence": "Textbook: Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes."
 },
 "g5-u3-w1-from-love-amalia-l03-q022": {
  "excerpt": "“They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”",
  "text_evidence": "Textbook: “They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”"
 },
 "g5-u3-w1-from-love-amalia-l04-q002": {
  "excerpt": "Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”",
  "text_evidence": "Textbook: Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”"
 },
 "g5-u3-w1-from-love-amalia-l04-q006": {
  "excerpt": "Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes.",
  "text_evidence": "Textbook: Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes."
 },
 "g5-u3-w1-from-love-amalia-l04-q009": {
  "excerpt": "\"Reassuring her grandchild that she belonged to something that would never change.\"",
  "text_evidence": "Textbook: \"Reassuring her grandchild that she belonged to something that would never change.\""
 },
 "g5-u3-w1-from-love-amalia-l04-q021": {
  "excerpt": "“They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”",
  "text_evidence": "Textbook: “They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”"
 },
 "g5-u3-w1-from-love-amalia-l04-q025": {
  "excerpt": "Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say.",
  "text_evidence": "Textbook: Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say."
 },
 "g5-u3-w1-from-love-amalia-l05-q006": {
  "excerpt": "Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”",
  "text_evidence": "Textbook: Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”"
 },
 "g5-u3-w1-from-love-amalia-l05-q015": {
  "excerpt": "\"Reassuring her grandchild that she belonged to something that would never change.\"",
  "text_evidence": "Textbook: \"Reassuring her grandchild that she belonged to something that would never change.\""
 },
 "g5-u3-w1-from-love-amalia-l05-q017": {
  "excerpt": "Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes.",
  "text_evidence": "Textbook: Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes."
 },
 "g5-u3-w1-from-love-amalia-l05-q021": {
  "excerpt": "“They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”",
  "text_evidence": "Textbook: “They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”"
 },
 "g5-u3-w1-from-love-amalia-l05-q024": {
  "excerpt": "Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say.",
  "text_evidence": "Textbook: Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say."
 },
 "g5-u3-w1-from-love-amalia-l06-q015": {
  "excerpt": "Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”",
  "text_evidence": "Textbook: Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”"
 },
 "g5-u3-w1-from-love-amalia-l06-q016": {
  "excerpt": "Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change.",
  "text_evidence": "Textbook: Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change."
 },
 "g5-u3-w1-from-love-amalia-l06-q017": {
  "excerpt": "“They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”",
  "text_evidence": "Textbook: “They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”"
 },
 "g5-u3-w1-from-love-amalia-l06-q020": {
  "excerpt": "Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes.",
  "text_evidence": "Textbook: Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes."
 },
 "g5-u3-w1-from-love-amalia-l09-q016": {
  "excerpt": "Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change.",
  "text_evidence": "Textbook: Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change."
 },
 "g5-u3-w1-from-love-amalia-std-q001": {
  "excerpt": "Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”",
  "text_evidence": "Textbook: Today she did not feel much like listening, but making an effort to show some enthusiasm for her grandmother’s offer, she added, “You can tell me all about the people who sent them.”"
 },
 "g5-u3-w1-from-love-amalia-std-q002": {
  "excerpt": "Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say.",
  "text_evidence": "Textbook: Especially today, after Martha’s announcement had shattered her, it was good to hear once again the words she had anticipated Abuelita would say."
 },
 "g5-u3-w1-from-love-amalia-std-q003": {
  "excerpt": "Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change.",
  "text_evidence": "Textbook: Amalia wished Abuelita could just pick her up and hold her tightly as she used to do when Amalia was smaller, reassuring her grandchild that she belonged to something that would never change."
 },
 "g5-u3-w1-from-love-amalia-std-q005": {
  "excerpt": "\"Reassuring her grandchild that she belonged to something that would never change.\"",
  "text_evidence": "Textbook: \"Reassuring her grandchild that she belonged to something that would never change.\""
 },
 "g5-u3-w1-from-love-amalia-std-q012": {
  "excerpt": "“They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”",
  "text_evidence": "Textbook: “They were inseparable, those two. Whether they were jumping rope or playing jacks, they spent all their time together.”"
 },
 "g5-u3-w1-from-love-amalia-std-q042": {
  "excerpt": "Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes.",
  "text_evidence": "Textbook: Abuelita gestured with her hands as if to encompass the huge table, and Amalia could just see it covered with colorful paper doll clothes."
 },
 "g5-u3-w2-a-borrowed-bunny-l04-q002": {
  "excerpt": "The rabbit wriggled, trying to get away, but without success.",
  "text_evidence": "Textbook: The rabbit wriggled, trying to get away, but without success."
 },
 "g5-u3-w2-a-borrowed-bunny-l04-q005": {
  "excerpt": "Although she tingled with joy, Katya casually finished the story.",
  "text_evidence": "Textbook: Although she tingled with joy, Katya casually finished the story."
 },
 "g5-u3-w2-a-borrowed-bunny-l08-q002": {
  "excerpt": "The rabbit wriggled, trying to get away, but without success.",
  "text_evidence": "Textbook: The rabbit wriggled, trying to get away, but without success."
 },
 "g5-u3-w2-a-borrowed-bunny-l08-q005": {
  "excerpt": "Although she tingled with joy, Katya casually finished the story.",
  "text_evidence": "Textbook: Although she tingled with joy, Katya casually finished the story."
 },
 "g5-u3-w2-a-borrowed-bunny-l09-q004": {
  "excerpt": "\"It's not exactly a force field, but it should at least keep her in her quarters.\"",
  "text_evidence": "Textbook: \"It's not exactly a force field, but it should at least keep her in her quarters.\""
 },
 "g5-u3-w2-a-borrowed-bunny-std-q002": {
  "excerpt": "The rabbit wriggled, trying to get away, but without success.",
  "text_evidence": "Textbook: The rabbit wriggled, trying to get away, but without success."
 },
 "g5-u3-w2-a-borrowed-bunny-std-q005": {
  "excerpt": "Although she tingled with joy, Katya casually finished the story.",
  "text_evidence": "Textbook: Although she tingled with joy, Katya casually finished the story."
 },
 "g5-u3-w2-a-borrowed-bunny-std-q009": {
  "excerpt": "\"It's not exactly a force field, but it should at least keep her in her quarters.\"",
  "text_evidence": "Textbook: \"It's not exactly a force field, but it should at least keep her in her quarters.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l02-q001": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l02-q002": {
  "excerpt": "\"you are a conscientious worker, but your own doubts have held you back.\"",
  "text_evidence": "Textbook: \"you are a conscientious worker, but your own doubts have held you back.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l02-q019": {
  "excerpt": "\"prove it now, to quell the doubts inside you\"",
  "text_evidence": "Textbook: \"prove it now, to quell the doubts inside you\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l02-q022": {
  "excerpt": "\"Be more supportive of your brother.\"",
  "text_evidence": "Textbook: \"Be more supportive of your brother.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l02-q024": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l03-q009": {
  "excerpt": "\"you are a conscientious worker, but your own doubts have held you back.\"",
  "text_evidence": "Textbook: \"you are a conscientious worker, but your own doubts have held you back.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l03-q019": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l03-q020": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l04-q001": {
  "excerpt": "\"you are a conscientious worker, but your own doubts have held you back.\"",
  "text_evidence": "Textbook: \"you are a conscientious worker, but your own doubts have held you back.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l04-q006": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l04-q009": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l04-q018": {
  "excerpt": "\"Be more supportive of your brother.\"",
  "text_evidence": "Textbook: \"Be more supportive of your brother.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l04-q020": {
  "excerpt": "\"prove it now, to quell the doubts inside you\"",
  "text_evidence": "Textbook: \"prove it now, to quell the doubts inside you\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l05-q011": {
  "excerpt": "\"Be more supportive of your brother.\"",
  "text_evidence": "Textbook: \"Be more supportive of your brother.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l05-q013": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l05-q015": {
  "excerpt": "\"prove it now, to quell the doubts inside you\"",
  "text_evidence": "Textbook: \"prove it now, to quell the doubts inside you\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l05-q018": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l05-q024": {
  "excerpt": "\"you are a conscientious worker, but your own doubts have held you back.\"",
  "text_evidence": "Textbook: \"you are a conscientious worker, but your own doubts have held you back.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l06-q001": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l06-q011": {
  "excerpt": "\"you are a conscientious worker, but your own doubts have held you back.\"",
  "text_evidence": "Textbook: \"you are a conscientious worker, but your own doubts have held you back.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l06-q021": {
  "excerpt": "\"prove it now, to quell the doubts inside you\"",
  "text_evidence": "Textbook: \"prove it now, to quell the doubts inside you\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l06-q022": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l06-q023": {
  "excerpt": "\"Be more supportive of your brother.\"",
  "text_evidence": "Textbook: \"Be more supportive of your brother.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l07-q004": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l07-q011": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l07-q019": {
  "excerpt": "\"prove it now, to quell the doubts inside you\"",
  "text_evidence": "Textbook: \"prove it now, to quell the doubts inside you\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l07-q023": {
  "excerpt": "\"Be more supportive of your brother.\"",
  "text_evidence": "Textbook: \"Be more supportive of your brother.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l07-q025": {
  "excerpt": "\"you are a conscientious worker, but your own doubts have held you back.\"",
  "text_evidence": "Textbook: \"you are a conscientious worker, but your own doubts have held you back.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l09-q013": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l09-q014": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l09-q016": {
  "excerpt": "\"Be more supportive of your brother.\"",
  "text_evidence": "Textbook: \"Be more supportive of your brother.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l09-q020": {
  "excerpt": "\"prove it now, to quell the doubts inside you\"",
  "text_evidence": "Textbook: \"prove it now, to quell the doubts inside you\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-l10-q024": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-std-q004": {
  "excerpt": "\"you are a conscientious worker, but your own doubts have held you back.\"",
  "text_evidence": "Textbook: \"you are a conscientious worker, but your own doubts have held you back.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-std-q012": {
  "excerpt": "Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei.",
  "text_evidence": "Textbook: Rosetsu watched the carp as it twisted and turned and tried all sorts of tactics to reach the sembei."
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-std-q013": {
  "excerpt": "\"Be more supportive of your brother.\"",
  "text_evidence": "Textbook: \"Be more supportive of your brother.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-std-q020": {
  "excerpt": "\"I'll persevere until I gain my prize.\"",
  "text_evidence": "Textbook: \"I'll persevere until I gain my prize.\""
 },
 "g5-u3-w3-the-carp-and-the-hermit-thrush-std-q034": {
  "excerpt": "\"prove it now, to quell the doubts inside you\"",
  "text_evidence": "Textbook: \"prove it now, to quell the doubts inside you\""
 },
 "g5-u4-w2-planting-the-seeds-of-freedom-l10-q001": {
  "excerpt": "\"The police don't find chauffeurs in white areas suspicious,\" he said, removing the cap and smiling at it wryly.",
  "text_evidence": "Textbook: \"The police don't find chauffeurs in white areas suspicious,\" he said, removing the cap and smiling at it wryly."
 },
 "g5-u4-w2-planting-the-seeds-of-freedom-l10-q004": {
  "excerpt": "I looked at the ground, taking in the seriousness of what he was relaying to us.",
  "text_evidence": "Textbook: I looked at the ground, taking in the seriousness of what he was relaying to us."
 },
 "g5-u4-w3-the-us-constitution-l07-q002": {
  "excerpt": "Fifty-five delegates met in Philadelphia between May and September 1787 for the Constitutional Convention.",
  "text_evidence": "Textbook: Fifty-five delegates met in Philadelphia between May and September 1787 for the Constitutional Convention."
 },
 "g5-u4-w3-the-us-constitution-l08-q002": {
  "excerpt": "Fifty-five delegates met in Philadelphia between May and September 1787 for the Constitutional Convention.",
  "text_evidence": "Textbook: Fifty-five delegates met in Philadelphia between May and September 1787 for the Constitutional Convention."
 },
 "g5-u4-w3-the-us-constitution-l10-q005": {
  "excerpt": "During World War II, there were many violations of human rights. After the war, world leaders decided to form a group called the United Nations.",
  "text_evidence": "Textbook: During World War II, there were many violations of human rights. After the war, world leaders decided to form a group called the United Nations."
 },
 "g5-u4-w3-the-us-constitution-std-q006": {
  "excerpt": "In 1787, delegates from the states met in Philadelphia, Pennsylvania, to create that plan: the Constitution of the United States.",
  "text_evidence": "Textbook: In 1787, delegates from the states met in Philadelphia, Pennsylvania, to create that plan: the Constitution of the United States."
 },
 "g5-u4-w3-the-us-constitution-std-q007": {
  "excerpt": "Fifty-five delegates met in Philadelphia between May and September 1787 for the Constitutional Convention.",
  "text_evidence": "Textbook: Fifty-five delegates met in Philadelphia between May and September 1787 for the Constitutional Convention."
 },
 "g5-u4-w3-the-us-constitution-std-q010": {
  "excerpt": "During World War II, there were many violations of human rights. After the war, world leaders decided to form a group called the United Nations.",
  "text_evidence": "Textbook: During World War II, there were many violations of human rights. After the war, world leaders decided to form a group called the United Nations."
 },
 "g5-u4-w4-delivering-justice-l01-q001": {
  "excerpt": "White people in the community who supported Westley asked what they could do to end segregation and stop the boycott.",
  "text_evidence": "Textbook: White people in the community who supported Westley asked what they could do to end segregation and stop the boycott."
 },
 "g5-u4-w4-delivering-justice-l02-q001": {
  "excerpt": "Little by little, more and more white people began to sympathize with the protesters.",
  "text_evidence": "Textbook: Little by little, more and more white people began to sympathize with the protesters."
 },
 "g5-u4-w4-delivering-justice-l02-q011": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-l02-q014": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-l02-q018": {
  "excerpt": "White people in the community who supported Westley asked what they could do to end segregation and stop the boycott.",
  "text_evidence": "Textbook: White people in the community who supported Westley asked what they could do to end segregation and stop the boycott."
 },
 "g5-u4-w4-delivering-justice-l02-q024": {
  "excerpt": "So Westley became a mailman. The postal service hired qualified people, regardless of their color.",
  "text_evidence": "Textbook: So Westley became a mailman. The postal service hired qualified people, regardless of their color."
 },
 "g5-u4-w4-delivering-justice-l03-q001": {
  "excerpt": "So Westley became a mailman. The postal service hired qualified people, regardless of their color.",
  "text_evidence": "Textbook: So Westley became a mailman. The postal service hired qualified people, regardless of their color."
 },
 "g5-u4-w4-delivering-justice-l03-q005": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-l03-q010": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-l03-q020": {
  "excerpt": "City officials took the segregation laws off the books.",
  "text_evidence": "Textbook: City officials took the segregation laws off the books."
 },
 "g5-u4-w4-delivering-justice-l03-q022": {
  "excerpt": "Little by little, more and more white people began to sympathize with the protesters.",
  "text_evidence": "Textbook: Little by little, more and more white people began to sympathize with the protesters."
 },
 "g5-u4-w4-delivering-justice-l04-q005": {
  "excerpt": "Little by little, more and more white people began to sympathize with the protesters.",
  "text_evidence": "Textbook: Little by little, more and more white people began to sympathize with the protesters."
 },
 "g5-u4-w4-delivering-justice-l04-q006": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-l04-q019": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-l04-q020": {
  "excerpt": "So Westley became a mailman. The postal service hired qualified people, regardless of their color.",
  "text_evidence": "Textbook: So Westley became a mailman. The postal service hired qualified people, regardless of their color."
 },
 "g5-u4-w4-delivering-justice-l04-q022": {
  "excerpt": "City officials took the segregation laws off the books.",
  "text_evidence": "Textbook: City officials took the segregation laws off the books."
 },
 "g5-u4-w4-delivering-justice-l05-q001": {
  "excerpt": "Little by little, more and more white people began to sympathize with the protesters.",
  "text_evidence": "Textbook: Little by little, more and more white people began to sympathize with the protesters."
 },
 "g5-u4-w4-delivering-justice-l05-q013": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-l05-q018": {
  "excerpt": "White people in the community who supported Westley asked what they could do to end segregation and stop the boycott.",
  "text_evidence": "Textbook: White people in the community who supported Westley asked what they could do to end segregation and stop the boycott."
 },
 "g5-u4-w4-delivering-justice-l05-q024": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-l05-q025": {
  "excerpt": "So Westley became a mailman. The postal service hired qualified people, regardless of their color.",
  "text_evidence": "Textbook: So Westley became a mailman. The postal service hired qualified people, regardless of their color."
 },
 "g5-u4-w4-delivering-justice-l06-q001": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-l06-q004": {
  "excerpt": "So Westley became a mailman. The postal service hired qualified people, regardless of their color.",
  "text_evidence": "Textbook: So Westley became a mailman. The postal service hired qualified people, regardless of their color."
 },
 "g5-u4-w4-delivering-justice-l06-q015": {
  "excerpt": "Little by little, more and more white people began to sympathize with the protesters.",
  "text_evidence": "Textbook: Little by little, more and more white people began to sympathize with the protesters."
 },
 "g5-u4-w4-delivering-justice-l06-q020": {
  "excerpt": "City officials took the segregation laws off the books.",
  "text_evidence": "Textbook: City officials took the segregation laws off the books."
 },
 "g5-u4-w4-delivering-justice-l06-q021": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-l07-q017": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-l07-q021": {
  "excerpt": "City officials took the segregation laws off the books.",
  "text_evidence": "Textbook: City officials took the segregation laws off the books."
 },
 "g5-u4-w4-delivering-justice-l08-q006": {
  "excerpt": "Westley wanted to end segregation everywhere in Savannah.",
  "text_evidence": "Textbook: Westley wanted to end segregation everywhere in Savannah."
 },
 "g5-u4-w4-delivering-justice-l08-q009": {
  "excerpt": "\"They respected Westley. They saw how peaceful and committed to change the protesters were. Little by little, more and more white people began to sympathize with the protesters.\"",
  "text_evidence": "Textbook: \"They respected Westley. They saw how peaceful and committed to change the protesters were. Little by little, more and more white people began to sympathize with the protesters.\""
 },
 "g5-u4-w4-delivering-justice-l08-q021": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-l09-q005": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-l09-q023": {
  "excerpt": "Westley wanted to end segregation everywhere in Savannah—in libraries, theaters, public pools, beaches, and restrooms, as well as at lunch counters.",
  "text_evidence": "Textbook: Westley wanted to end segregation everywhere in Savannah—in libraries, theaters, public pools, beaches, and restrooms, as well as at lunch counters."
 },
 "g5-u4-w4-delivering-justice-l10-q010": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-l10-q021": {
  "excerpt": "Savannah was the first southern city in the United States to declare all its citizens equal, three years before the federal Civil Rights Act made all segregation illegal.",
  "text_evidence": "Textbook: Savannah was the first southern city in the United States to declare all its citizens equal, three years before the federal Civil Rights Act made all segregation illegal."
 },
 "g5-u4-w4-delivering-justice-std-q001": {
  "excerpt": "Westley wanted to end segregation everywhere in Savannah—in libraries, theaters, public pools, beaches, and restrooms, as well as at lunch counters.",
  "text_evidence": "Textbook: Westley wanted to end segregation everywhere in Savannah—in libraries, theaters, public pools, beaches, and restrooms, as well as at lunch counters."
 },
 "g5-u4-w4-delivering-justice-std-q002": {
  "excerpt": "Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor.",
  "text_evidence": "Textbook: Sometimes Westley got angry that black people were mistreated and that no matter how hard his mother worked, they were still poor."
 },
 "g5-u4-w4-delivering-justice-std-q013": {
  "excerpt": "So Westley became a mailman. The postal service hired qualified people, regardless of their color.",
  "text_evidence": "Textbook: So Westley became a mailman. The postal service hired qualified people, regardless of their color."
 },
 "g5-u4-w4-delivering-justice-std-q022": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-std-q031": {
  "excerpt": "City officials took the segregation laws off the books.",
  "text_evidence": "Textbook: City officials took the segregation laws off the books."
 },
 "g5-u4-w4-delivering-justice-std-q044": {
  "excerpt": "One day a large, burly white man punched one of the demonstrators in the face and broke his jaw.",
  "text_evidence": "Textbook: One day a large, burly white man punched one of the demonstrators in the face and broke his jaw."
 },
 "g5-u4-w4-delivering-justice-std-q049": {
  "excerpt": "Little by little, more and more white people began to sympathize with the protesters.",
  "text_evidence": "Textbook: Little by little, more and more white people began to sympathize with the protesters."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l02-q001": {
  "excerpt": "It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado.",
  "text_evidence": "Textbook: It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l02-q006": {
  "excerpt": "Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige.",
  "text_evidence": "Textbook: Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l02-q009": {
  "excerpt": "We've reached the Lamar settlement. This is as far as you go.",
  "text_evidence": "Textbook: We've reached the Lamar settlement. This is as far as you go."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l02-q016": {
  "excerpt": "We'll make good time getting out of St. Louis, but after that the terrain gets rough.",
  "text_evidence": "Textbook: We'll make good time getting out of St. Louis, but after that the terrain gets rough."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l02-q021": {
  "excerpt": "\"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\"",
  "text_evidence": "Textbook: \"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l04-q001": {
  "excerpt": "Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige.",
  "text_evidence": "Textbook: Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l04-q006": {
  "excerpt": "It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado.",
  "text_evidence": "Textbook: It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l04-q011": {
  "excerpt": "We'll make good time getting out of St. Louis, but after that the terrain gets rough.",
  "text_evidence": "Textbook: We'll make good time getting out of St. Louis, but after that the terrain gets rough."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l04-q022": {
  "excerpt": "\"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\"",
  "text_evidence": "Textbook: \"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l04-q024": {
  "excerpt": "We've reached the Lamar settlement. This is as far as you go.",
  "text_evidence": "Textbook: We've reached the Lamar settlement. This is as far as you go."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l05-q001": {
  "excerpt": "We'll make good time getting out of St. Louis, but after that the terrain gets rough.",
  "text_evidence": "Textbook: We'll make good time getting out of St. Louis, but after that the terrain gets rough."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l05-q007": {
  "excerpt": "Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige.",
  "text_evidence": "Textbook: Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l05-q022": {
  "excerpt": "\"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\"",
  "text_evidence": "Textbook: \"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l05-q023": {
  "excerpt": "\"We've reached the Lamar settlement. This is as far as you go.\" \"Everyone here has thirty square paces of land to call his own. Over there is open space. Find what suits you and mark it.\"",
  "text_evidence": "Textbook: \"We've reached the Lamar settlement. This is as far as you go.\" \"Everyone here has thirty square paces of land to call his own. Over there is open space. Find what suits you and mark it.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l05-q025": {
  "excerpt": "It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado.",
  "text_evidence": "Textbook: It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l06-q019": {
  "excerpt": "We'll make good time getting out of St. Louis, but after that the terrain gets rough.",
  "text_evidence": "Textbook: We'll make good time getting out of St. Louis, but after that the terrain gets rough."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l06-q021": {
  "excerpt": "\"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\"",
  "text_evidence": "Textbook: \"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l06-q023": {
  "excerpt": "We've reached the Lamar settlement. This is as far as you go.",
  "text_evidence": "Textbook: We've reached the Lamar settlement. This is as far as you go."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l06-q025": {
  "excerpt": "It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado.",
  "text_evidence": "Textbook: It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l07-q002": {
  "excerpt": "We can turn this settlement into something that we all can be proud of.\" \"I used some of the wagon bows to help strengthen some of the people's tents.",
  "text_evidence": "Textbook: We can turn this settlement into something that we all can be proud of.\" \"I used some of the wagon bows to help strengthen some of the people's tents."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l09-q013": {
  "excerpt": "We'll make good time getting out of St. Louis, but after that the terrain gets rough.",
  "text_evidence": "Textbook: We'll make good time getting out of St. Louis, but after that the terrain gets rough."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l09-q016": {
  "excerpt": "Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige.",
  "text_evidence": "Textbook: Good to see you, Ezekiel. I told the boss of what you did, and he was sure appreciative. I told him what you needed and he was quick to oblige."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l09-q018": {
  "excerpt": "\"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\"",
  "text_evidence": "Textbook: \"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l09-q021": {
  "excerpt": "\"We've reached the Lamar settlement. This is as far as you go.\" \"Everyone here has thirty square paces of land to call his own. Over there is open space. Find what suits you and mark it.\"",
  "text_evidence": "Textbook: \"We've reached the Lamar settlement. This is as far as you go.\" \"Everyone here has thirty square paces of land to call his own. Over there is open space. Find what suits you and mark it.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l10-q016": {
  "excerpt": "\"It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado. What stopped us for good was the twister about a month ago.\"",
  "text_evidence": "Textbook: \"It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado. What stopped us for good was the twister about a month ago.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l10-q022": {
  "excerpt": "We'll make good time getting out of St. Louis, but after that the terrain gets rough.",
  "text_evidence": "Textbook: We'll make good time getting out of St. Louis, but after that the terrain gets rough."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-l10-q023": {
  "excerpt": "\"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\"",
  "text_evidence": "Textbook: \"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-std-q020": {
  "excerpt": "It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado.",
  "text_evidence": "Textbook: It was a hard journey, especially after a run-in with bandits just outside Sterling, Colorado."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-std-q024": {
  "excerpt": "We've reached the Lamar settlement. This is as far as you go.",
  "text_evidence": "Textbook: We've reached the Lamar settlement. This is as far as you go."
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-std-q044": {
  "excerpt": "\"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\"",
  "text_evidence": "Textbook: \"It's about a two-week trip, so you best pack enough provisions. Coach leaves from here 5 a.m. sharp.\""
 },
 "g5-u4-w5-ezekiel-johnson-goes-west-std-q049": {
  "excerpt": "We'll make good time getting out of St. Louis, but after that the terrain gets rough.",
  "text_evidence": "Textbook: We'll make good time getting out of St. Louis, but after that the terrain gets rough."
 },
 "g5-u5-w1-rocks-and-fossils-l02-q001": {
  "excerpt": "Limestone is an example. It is composed mainly of the mineral calcite. Most rocks, however, are mixtures of two, three, or more minerals.",
  "text_evidence": "Textbook: Limestone is an example. It is composed mainly of the mineral calcite. Most rocks, however, are mixtures of two, three, or more minerals."
 },
 "g5-u5-w1-rocks-and-fossils-l03-q001": {
  "excerpt": "All rocks are solid and hard, but they come in an amazing variety of sizes, shapes, colors, and textures. They are all composed of mixtures of materials, usually (but not always) including substances called minerals.",
  "text_evidence": "Textbook: All rocks are solid and hard, but they come in an amazing variety of sizes, shapes, colors, and textures. They are all composed of mixtures of materials, usually (but not always) including substances called minerals."
 },
 "g5-u5-w1-rocks-and-fossils-l05-q001": {
  "excerpt": "\"While most rocks on Earth contain minerals, as defined by geologists, some do not.",
  "text_evidence": "Textbook: \"While most rocks on Earth contain minerals, as defined by geologists, some do not."
 },
 "g5-u5-w1-rocks-and-fossils-l05-q005": {
  "excerpt": "A couple of basic principles guide geologists in their work. One is called superposition. Another basic principle is called original horizontality.",
  "text_evidence": "Textbook: A couple of basic principles guide geologists in their work. One is called superposition. Another basic principle is called original horizontality."
 },
 "g5-u5-w1-rocks-and-fossils-l06-q001": {
  "excerpt": "\"While most rocks on Earth contain minerals, as defined by geologists, some do not.",
  "text_evidence": "Textbook: \"While most rocks on Earth contain minerals, as defined by geologists, some do not."
 },
 "g5-u5-w1-rocks-and-fossils-l06-q002": {
  "excerpt": "If you look at such a rock, you can see in it large bits or particles called grains, which contain one or more crystals.",
  "text_evidence": "Textbook: If you look at such a rock, you can see in it large bits or particles called grains, which contain one or more crystals."
 },
 "g5-u5-w1-rocks-and-fossils-l06-q005": {
  "excerpt": "\"A couple of basic principles guide geologists in their work. One is called superposition. This is the idea that in a stack of rock layers, the higher strata tend to be younger than the lower ones.\"",
  "text_evidence": "Textbook: \"A couple of basic principles guide geologists in their work. One is called superposition. This is the idea that in a stack of rock layers, the higher strata tend to be younger than the lower ones.\""
 },
 "g5-u5-w1-rocks-and-fossils-l07-q003": {
  "excerpt": "Stalagmites are deposits that build up from the floor.",
  "text_evidence": "Textbook: Stalagmites are deposits that build up from the floor."
 },
 "g5-u5-w1-rocks-and-fossils-l07-q004": {
  "excerpt": "Igneous rock on the surface undergoes erosion and weathering. These processes slowly break it down into tiny pieces.",
  "text_evidence": "Textbook: Igneous rock on the surface undergoes erosion and weathering. These processes slowly break it down into tiny pieces."
 },
 "g5-u5-w1-rocks-and-fossils-l07-q005": {
  "excerpt": "A couple of basic principles guide geologists in their work. One is called superposition. Another basic principle is called original horizontality.",
  "text_evidence": "Textbook: A couple of basic principles guide geologists in their work. One is called superposition. Another basic principle is called original horizontality."
 },
 "g5-u5-w1-rocks-and-fossils-l08-q001": {
  "excerpt": "The word mineral is sometimes used for all sorts of substances. For example, many vitamin pills contain not only vitamins but also minerals.",
  "text_evidence": "Textbook: The word mineral is sometimes used for all sorts of substances. For example, many vitamin pills contain not only vitamins but also minerals."
 },
 "g5-u5-w1-rocks-and-fossils-l08-q002": {
  "excerpt": "You can see in it large bits or particles called grains, which contain one or more crystals.",
  "text_evidence": "Textbook: You can see in it large bits or particles called grains, which contain one or more crystals."
 },
 "g5-u5-w1-rocks-and-fossils-l10-q001": {
  "excerpt": "\"While most rocks on Earth contain minerals, as defined by geologists, some do not.",
  "text_evidence": "Textbook: \"While most rocks on Earth contain minerals, as defined by geologists, some do not."
 },
 "g5-u5-w1-rocks-and-fossils-std-q002": {
  "excerpt": "Each element has its own specific type of atoms. Atoms are particles that constitute the building blocks of matter.",
  "text_evidence": "Textbook: Each element has its own specific type of atoms. Atoms are particles that constitute the building blocks of matter."
 },
 "g5-u5-w1-rocks-and-fossils-std-q004": {
  "excerpt": "Igneous rock on the surface undergoes erosion and weathering. These processes slowly break it down into tiny pieces.",
  "text_evidence": "Textbook: Igneous rock on the surface undergoes erosion and weathering. These processes slowly break it down into tiny pieces."
 },
 "g5-u5-w1-rocks-and-fossils-std-q006": {
  "excerpt": "\"In each mineral, atoms are combined in a particular way. They form a regular pattern called a crystal. Combining the same atoms in different ways will produce different crystals, and the results will be different minerals.\"",
  "text_evidence": "Textbook: \"In each mineral, atoms are combined in a particular way. They form a regular pattern called a crystal. Combining the same atoms in different ways will produce different crystals, and the results will be different minerals.\""
 },
 "g5-u5-w1-rocks-and-fossils-std-q007": {
  "excerpt": "Atoms are particles that constitute the building blocks of matter.",
  "text_evidence": "Textbook: Atoms are particles that constitute the building blocks of matter."
 },
 "g5-u5-w1-rocks-and-fossils-std-q008": {
  "excerpt": "Examples of rocks formed by precipitation from water include rock salt... and most of the world's important iron ore deposits.",
  "text_evidence": "Textbook: Examples of rocks formed by precipitation from water include rock salt... and most of the world's important iron ore deposits."
 },
 "g5-u5-w1-rocks-and-fossils-std-q010": {
  "excerpt": "\"A couple of basic principles guide geologists in their work. One is called superposition. This is the idea that in a stack of rock layers, the higher strata tend to be younger than the lower ones.\"",
  "text_evidence": "Textbook: \"A couple of basic principles guide geologists in their work. One is called superposition. This is the idea that in a stack of rock layers, the higher strata tend to be younger than the lower ones.\""
 },
 "g5-u5-w2-earths-water-cycle-l01-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l02-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l03-q002": {
  "excerpt": "Water is the only substance on Earth that naturally exists in three states—solid, liquid, and gas.",
  "text_evidence": "Textbook: Water is the only substance on Earth that naturally exists in three states—solid, liquid, and gas."
 },
 "g5-u5-w2-earths-water-cycle-l03-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l04-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l05-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l06-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l07-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l08-q001": {
  "excerpt": "Water is the most abundant, or plentiful, substance on Earth, and one of the most important.",
  "text_evidence": "Textbook: Water is the most abundant, or plentiful, substance on Earth, and one of the most important."
 },
 "g5-u5-w2-earths-water-cycle-l08-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l09-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-l10-q001": {
  "excerpt": "Water is the most abundant, or plentiful, substance on Earth, and one of the most important.",
  "text_evidence": "Textbook: Water is the most abundant, or plentiful, substance on Earth, and one of the most important."
 },
 "g5-u5-w2-earths-water-cycle-l10-q002": {
  "excerpt": "Water is the only substance on Earth that naturally exists in three states—solid, liquid, and gas.",
  "text_evidence": "Textbook: Water is the only substance on Earth that naturally exists in three states—solid, liquid, and gas."
 },
 "g5-u5-w2-earths-water-cycle-l10-q003": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-std-q004": {
  "excerpt": "Water is the only substance on Earth that naturally exists in three states—solid, liquid, and gas.",
  "text_evidence": "Textbook: Water is the only substance on Earth that naturally exists in three states—solid, liquid, and gas."
 },
 "g5-u5-w2-earths-water-cycle-std-q005": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u5-w2-earths-water-cycle-std-q006": {
  "excerpt": "These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights.",
  "text_evidence": "Textbook: These photos show clouds of various sizes, shapes, altitude and moisture content. Clouds come in different sizes, shapes, and colors, and they can be found at many different altitudes, or heights."
 },
 "g5-u4-w3-the-us-constitution-l10-q003": {
  "excerpt": "All thirteen states ratified the Constitution.",
  "text_evidence": "Textbook: All thirteen states ratified the Constitution."
 },
 "g5-u5-w2-earths-water-cycle-l01-q015": {
  "category": "vocabulary",
  "stem": "In the excerpt, water vapor condenses when it —",
  "choices": {
   "A": "heats up and rises higher in the sky",
   "B": "freezes at once and falls as snow",
   "C": "soaks down into soil and rock",
   "D": "cools and collects into droplets"
  },
  "correct_choice": "D",
  "rationale": "The excerpt says vapor cools, condenses and collects into droplets.",
  "excerpt": "The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again.",
  "text_evidence": "Textbook: The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again."
 },
 "g5-u5-w2-earths-water-cycle-l02-q015": {
  "category": "vocabulary",
  "stem": "Which phrase is closest in meaning to condenses in the excerpt?",
  "choices": {
   "A": "changes from gas to liquid water",
   "B": "changes from liquid to gas form",
   "C": "falls from clouds as heavy rain",
   "D": "moves quickly across the land"
  },
  "correct_choice": "A",
  "rationale": "Condensing is the change from water vapor (gas) to liquid water.",
  "excerpt": "Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water.",
  "text_evidence": "Textbook: Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water."
 },
 "g5-u5-w2-earths-water-cycle-l03-q015": {
  "category": "vocabulary",
  "stem": "Which sentence uses condenses correctly about clouds?",
  "choices": {
   "A": "Warm vapor condenses as it heats in sunlight.",
   "B": "Vapor condenses into droplets in cool air.",
   "C": "Rain condenses upward into dry clouds.",
   "D": "Ice condenses into vapor on warm days."
  },
  "correct_choice": "B",
  "rationale": "Vapor condenses when it cools and becomes liquid droplets.",
  "excerpt": "The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again.",
  "text_evidence": "Textbook: The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again."
 },
 "g5-u5-w2-earths-water-cycle-l04-q015": {
  "category": "vocabulary",
  "stem": "Condenses describes the opposite change from which process?",
  "choices": {
   "A": "precipitation falling from clouds",
   "B": "runoff flowing down a hillside",
   "C": "evaporation turning liquid to vapor",
   "D": "collection gathering in a lake"
  },
  "correct_choice": "C",
  "rationale": "Evaporation changes liquid to vapor; condensing changes vapor back to liquid.",
  "excerpt": "Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water.",
  "text_evidence": "Textbook: Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water."
 },
 "g5-u5-w2-earths-water-cycle-l05-q015": {
  "category": "vocabulary",
  "stem": "Which nearby words in the excerpt best help define condenses?",
  "choices": {
   "A": "evaporates into the air above",
   "B": "rains again after the clouds",
   "C": "puddle water eventually rises",
   "D": "cools and collects into droplets"
  },
  "correct_choice": "D",
  "rationale": "\"Cools\" and \"collects into droplets\" show vapor becoming liquid.",
  "excerpt": "The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again.",
  "text_evidence": "Textbook: The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again."
 },
 "g5-u5-w2-earths-water-cycle-l06-q015": {
  "category": "vocabulary",
  "stem": "A student sees dew on grass in the morning. How does condenses explain it?",
  "choices": {
   "A": "Grass pushed water out of its roots.",
   "B": "Rain fell upward from the wet grass.",
   "C": "Vapor in cool night air became liquid drops.",
   "D": "Sunlight melted frost into warm vapor."
  },
  "correct_choice": "C",
  "rationale": "The excerpt explains dew forms when vapor condenses in cooled night air.",
  "excerpt": "Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water.",
  "text_evidence": "Textbook: Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water."
 },
 "g5-u5-w2-earths-water-cycle-l07-q015": {
  "category": "vocabulary",
  "stem": "Which sentence uses condensation, the noun form of condenses, correctly?",
  "choices": {
   "A": "Condensation is when liquid heats into vapor.",
   "B": "Condensation forms droplets from cooled vapor.",
   "C": "Condensation carries runoff to the ocean.",
   "D": "Condensation freezes rain into hailstones."
  },
  "correct_choice": "B",
  "rationale": "Condensation is vapor changing into liquid droplets.",
  "excerpt": "The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again.",
  "text_evidence": "Textbook: The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again."
 },
 "g5-u5-w2-earths-water-cycle-l08-q015": {
  "category": "vocabulary",
  "stem": "Why is condenses more precise than falls in the excerpt?",
  "choices": {
   "A": "It shows vapor rises before rain falls.",
   "B": "It shows clouds move across the sky.",
   "C": "It names vapor becoming liquid droplets.",
   "D": "It names water soaking into the ground."
  },
  "correct_choice": "C",
  "rationale": "Condenses names the change of state, not just downward movement.",
  "excerpt": "The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again.",
  "text_evidence": "Textbook: The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again."
 },
 "g5-u5-w2-earths-water-cycle-l09-q015": {
  "category": "vocabulary",
  "stem": "Which use of condenses is most precise for a scientist?",
  "choices": {
   "A": "The cold night condenses the whole sky.",
   "B": "Morning dew condenses the wet grass.",
   "C": "Warm sunlight condenses puddle water.",
   "D": "Cooled vapor condenses into dew drops."
  },
  "correct_choice": "D",
  "rationale": "The subject that condenses is the cooled water vapor.",
  "excerpt": "Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water.",
  "text_evidence": "Textbook: Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water."
 },
 "g5-u5-w2-earths-water-cycle-l10-q015": {
  "category": "vocabulary",
  "stem": "Which summary uses condenses most accurately for the whole cycle?",
  "choices": {
   "A": "Vapor cools, condenses into droplets, and later falls as rain.",
   "B": "Vapor heats, condenses into gas, and later rises as rain.",
   "C": "Rain cools, condenses into vapor, and later forms puddles.",
   "D": "Clouds cool, condensing into ice, and later soak the soil."
  },
  "correct_choice": "A",
  "rationale": "The excerpt traces vapor cooling, condensing into droplets, forming clouds, and raining again.",
  "excerpt": "The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again.",
  "text_evidence": "Textbook: The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again."
 },
 "g5-u5-w2-earths-water-cycle-std-q049": {
  "category": "vocabulary",
  "stem": "In the excerpt, vapor condenses at night because the air —",
  "choices": {
   "A": "cools down after the day ends",
   "B": "heats up under the bright sun",
   "C": "moves faster over the ocean",
   "D": "dries out above the grass"
  },
  "correct_choice": "A",
  "rationale": "The excerpt says vapor condenses when the air cools down at night.",
  "excerpt": "Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water.",
  "text_evidence": "Textbook: Dew is formed by the condensation of water vapor in the air. When the air cools down at night, some of that water vapor condenses and becomes liquid water."
 },
 "g5-u5-w2-earths-water-cycle-std-q050": {
  "category": "vocabulary",
  "stem": "Which example shows water vapor condensing, as in the excerpt?",
  "choices": {
   "A": "A puddle shrinking on a hot sidewalk",
   "B": "Droplets forming on a cold window",
   "C": "A stream trickling down a slope",
   "D": "Snow melting on a sunny roof"
  },
  "correct_choice": "B",
  "rationale": "Droplets on a cold window form when vapor cools and becomes liquid.",
  "excerpt": "The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again.",
  "text_evidence": "Textbook: The puddle water eventually evaporates into the air, where water vapor cools, condenses and collects into droplets and forms clouds, until it rains again."
 }
};
  const selections = window.READING_SELECTIONS_DATA?.selections || [];
  selections.forEach((selection) => {
    if (selection.grade === 5 && selection.unit === 5 && selection.week === 2) {
      selection.vocabulary = ["abundant", "substance", "altitude", "trickles", "condenses"];
    }
    const sets = [...(selection.assessment_levels || []).map((l) => l.questions || []),
                  selection.standardized_test?.questions || []];
    sets.forEach((questions) => questions.forEach((question) => {
      const revision = revisions[question.item_id];
      if (revision) Object.assign(question, revision);
      const parts = [question.stem];
      ["A", "B", "C", "D"].forEach((l) => { if (question.choices?.[l]) parts.push(`${l}. ${question.choices[l]}`); });
      question.read_aloud = parts.join(" ").replace(/\s+/g, " ").trim();
    }));
  });
})();
