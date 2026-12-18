// Grade 4 vocabulary-excerpt fix (2026-12-18): every active Vocabulary question's excerpt
// now contains its exact target word in a short textbook sentence (317 questions, 24 selections;
// U4W5 excluded - separate temporary selection; U5W2 needed none).
// Only excerpt + text_evidence change. Stems, choices, correct letters, order and categories untouched.
// Source sentences are the selections' own textbook-checked excerpt pool (U1-U4 checked against
// textbook extracts; no U5 extract on file, so U5 sentences are pool-sourced only).
// Flag: U5W3 "watt" has no standalone text sentence in the pool - only the gloss and "Kill-A-Watt";
// the Kill-A-Watt text sentence is used. Wire AFTER question-categories/scope overlays, before app.js.
(function () {
  const revisions = {
 "g4-rtm-l02-q001": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger."
 },
 "g4-rtm-l02-q005": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger."
 },
 "g4-rtm-l03-q001": {
  "excerpt": "I specialized in something called rendezvous, learning how to bring two different objects together in space.",
  "text_evidence": "Textbook excerpt (¶22): I specialized in something called rendezvous, learning how to bring two different objects together in space."
 },
 "g4-rtm-l03-q003": {
  "excerpt": "I felt nothing but calm confidence. I was sure we would make it there and back.",
  "text_evidence": "Textbook excerpt (¶34): I felt nothing but calm confidence. I was sure we would make it there and back."
 },
 "g4-rtm-l03-q005": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger."
 },
 "g4-rtm-l04-q004": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger."
 },
 "g4-rtm-l05-q002": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. The first time I applied to the astronaut program, I wasn't accepted. But I didn't give up. When I applied a second time, I got in.",
  "text_evidence": "Textbook excerpt (¶25): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. The first time I applied to the astronaut program, I wasn't accepted. But I didn't give up. When I applied a second time, I got in."
 },
 "g4-rtm-l05-q003": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. It took me all day, but I found the way and did it myself.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. It took me all day, but I found the way and did it myself."
 },
 "g4-rtm-l06-q001": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. I followed every order. I studied every night. By the end of the year I was first in my class.",
  "text_evidence": "Textbook excerpt (¶15): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. I followed every order. I studied every night. By the end of the year I was first in my class."
 },
 "g4-rtm-l06-q002": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. When I finished high school, my father wanted me to go to the naval academy, but I chose West Point instead.",
  "text_evidence": "Textbook excerpt (¶13): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. When I finished high school, my father wanted me to go to the naval academy, but I chose West Point instead."
 },
 "g4-rtm-l06-q003": {
  "excerpt": "I specialized in something called rendezvous, learning how to bring two different objects together in space. I needed to find something I could do better than anyone else, something that would make me an astronaut.",
  "text_evidence": "Textbook excerpt (¶21): I specialized in something called rendezvous, learning how to bring two different objects together in space. I needed to find something I could do better than anyone else, something that would make me an astronaut."
 },
 "g4-rtm-l06-q004": {
  "excerpt": "All my life I had struggled to learn, to compete, to succeed. The simplest movements—turning a handle, tightening a screw—had to be practiced over and over again.",
  "text_evidence": "Textbook excerpt (¶26): All my life I had struggled to learn, to compete, to succeed. The simplest movements—turning a handle, tightening a screw—had to be practiced over and over again."
 },
 "g4-rtm-l06-q005": {
  "excerpt": "I felt nothing but calm confidence. I was sure we would make it there and back.",
  "text_evidence": "Textbook excerpt (¶34): I felt nothing but calm confidence. I was sure we would make it there and back."
 },
 "g4-rtm-l07-q002": {
  "excerpt": "I specialized in something called rendezvous, learning how to bring two different objects together in space. All my life I had struggled to learn, to compete, to succeed.",
  "text_evidence": "Textbook excerpt (¶22): I specialized in something called rendezvous, learning how to bring two different objects together in space. All my life I had struggled to learn, to compete, to succeed."
 },
 "g4-rtm-l07-q005": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. But I didn't give up. When I applied a second time, I got in.",
  "text_evidence": "Textbook excerpt (¶25): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. But I didn't give up. When I applied a second time, I got in."
 },
 "g4-rtm-l08-q005": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. Just like the Lone Ranger, I didn't need help from anyone.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. Just like the Lone Ranger, I didn't need help from anyone."
 },
 "g4-rtm-l09-q002": {
  "excerpt": "I felt nothing but calm confidence. I was sure we would make it there and back.",
  "text_evidence": "Textbook excerpt (¶34): I felt nothing but calm confidence. I was sure we would make it there and back."
 },
 "g4-rtm-l09-q003": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. The first time I applied to the astronaut program, I wasn't accepted. But I didn't give up.",
  "text_evidence": "Textbook excerpt (¶25): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. The first time I applied to the astronaut program, I wasn't accepted. But I didn't give up."
 },
 "g4-rtm-l09-q004": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. I found the way and did it myself.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. I found the way and did it myself."
 },
 "g4-rtm-l09-q005": {
  "excerpt": "I specialized in something called rendezvous, learning how to bring two different objects together in space. Computers could do most of the work for rendezvous, but I believed that pilots needed to understand it themselves.",
  "text_evidence": "Textbook excerpt (¶23): I specialized in something called rendezvous, learning how to bring two different objects together in space. Computers could do most of the work for rendezvous, but I believed that pilots needed to understand it themselves."
 },
 "g4-rtm-l10-q002": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger."
 },
 "g4-rtm-std-q002": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger."
 },
 "g4-rtm-std-q003": {
  "excerpt": "I specialized in something called rendezvous, learning how to bring two different objects together in space.",
  "text_evidence": "Textbook excerpt (¶22): I specialized in something called rendezvous, learning how to bring two different objects together in space."
 },
 "g4-rtm-std-q005": {
  "excerpt": "I felt nothing but calm confidence. I was sure we would make it there and back.",
  "text_evidence": "Textbook excerpt (¶34): I felt nothing but calm confidence. I was sure we would make it there and back."
 },
 "g4-rtm-std-q006": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. But I didn't give up. When I applied a second time, I got in.",
  "text_evidence": "Textbook excerpt (¶25): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. But I didn't give up. When I applied a second time, I got in."
 },
 "g4-rtm-std-q007": {
  "excerpt": "Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. Ten years old, I pedaled twenty miles down unfamiliar roads and busy streets, past neighbors and strangers, out into the unknown.",
  "text_evidence": "Textbook excerpt (¶10): Determination, strength, independence—those were the qualities I worshipped in my favorite movie hero, the Lone Ranger. Ten years old, I pedaled twenty miles down unfamiliar roads and busy streets, past neighbors and strangers, out into the unknown."
 },
 "g4-myview-rare-treasure-l04-q001": {
  "excerpt": "Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven.",
  "text_evidence": "Textbook excerpt (¶23): Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven."
 },
 "g4-myview-rare-treasure-l04-q005": {
  "excerpt": "Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day.",
  "text_evidence": "Textbook excerpt (¶29): Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day."
 },
 "g4-myview-rare-treasure-l05-q001": {
  "excerpt": "One visitor wished to record the name of the woman who had assembled such a wonderful collection. By 1836, Mary had found the fossils of three ichthyosaurs, two plesiosaurs, a pterodactyl",
  "text_evidence": "Textbook excerpt (¶34): One visitor wished to record the name of the woman who had assembled such a wonderful collection. By 1836, Mary had found the fossils of three ichthyosaurs, two plesiosaurs, a pterodactyl"
 },
 "g4-myview-rare-treasure-l05-q004": {
  "excerpt": "Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. Boulders fell from the cliffs, torrents of thick black mud slid down from the heights, high seas pummeled the shore, and waves could sweep a careless visitor away.",
  "text_evidence": "Textbook excerpt (¶21): Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. Boulders fell from the cliffs, torrents of thick black mud slid down from the heights, high seas pummeled the shore, and waves could sweep a careless visitor away."
 },
 "g4-myview-rare-treasure-l05-q005": {
  "excerpt": "Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven. It was said, “She knows more about the science than anyone else.”",
  "text_evidence": "Textbook excerpt (¶33): Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven. It was said, “She knows more about the science than anyone else.”"
 },
 "g4-myview-rare-treasure-l06-q001": {
  "excerpt": "Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. They remained very poor and even sold their furniture to pay their rent.",
  "text_evidence": "Textbook excerpt (¶19): Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. They remained very poor and even sold their furniture to pay their rent."
 },
 "g4-myview-rare-treasure-l06-q002": {
  "excerpt": "It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day.",
  "text_evidence": "Textbook excerpt (¶28): It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day."
 },
 "g4-myview-rare-treasure-l06-q003": {
  "excerpt": "Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. Together they plodded over the rough rocks, waded knee-deep in water, and scrambled up the cliffs to avoid the crashing waves.",
  "text_evidence": "Textbook excerpt (¶25): Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. Together they plodded over the rough rocks, waded knee-deep in water, and scrambled up the cliffs to avoid the crashing waves."
 },
 "g4-myview-rare-treasure-l06-q004": {
  "excerpt": "They prized the thoughts of the remarkable young woman who had left school when she was eleven. three ichthyosaurs, two plesiosaurs, a pterodactyl",
  "text_evidence": "Textbook excerpt (¶34): They prized the thoughts of the remarkable young woman who had left school when she was eleven. three ichthyosaurs, two plesiosaurs, a pterodactyl"
 },
 "g4-myview-rare-treasure-l07-q001": {
  "excerpt": "It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Mary searched in the shadows of the treacherous cliffs",
  "text_evidence": "Textbook excerpt (¶28): It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Mary searched in the shadows of the treacherous cliffs"
 },
 "g4-myview-rare-treasure-l07-q005": {
  "excerpt": "Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. When Mary was twenty years old, she and her mother and brother were still living together. They remained very poor",
  "text_evidence": "Textbook excerpt (¶19): Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. When Mary was twenty years old, she and her mother and brother were still living together. They remained very poor"
 },
 "g4-myview-rare-treasure-l08-q001": {
  "excerpt": "Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. During one hunt, part of a cliff collapsed. Heavy rocks crashed at Mary's feet and nearly crushed her.",
  "text_evidence": "Textbook excerpt (¶29): Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. During one hunt, part of a cliff collapsed. Heavy rocks crashed at Mary's feet and nearly crushed her."
 },
 "g4-myview-rare-treasure-l08-q002": {
  "excerpt": "Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven. By 1836, Mary had found the fossils of three ichthyosaurs, two plesiosaurs, a pterodactyl",
  "text_evidence": "Textbook excerpt (¶34): Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven. By 1836, Mary had found the fossils of three ichthyosaurs, two plesiosaurs, a pterodactyl"
 },
 "g4-myview-rare-treasure-l08-q005": {
  "excerpt": "It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Joseph became an upholsterer and Mary collected fossils alone. She made it her life's work.",
  "text_evidence": "Textbook excerpt (¶20): It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Joseph became an upholsterer and Mary collected fossils alone. She made it her life's work."
 },
 "g4-myview-rare-treasure-l09-q003": {
  "excerpt": "Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. They remained very poor and even sold their furniture to pay their rent.",
  "text_evidence": "Textbook excerpt (¶19): Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. They remained very poor and even sold their furniture to pay their rent."
 },
 "g4-myview-rare-treasure-l09-q004": {
  "excerpt": "It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Mary searched in the shadows of the treacherous cliffs",
  "text_evidence": "Textbook excerpt (¶28): It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. Mary searched in the shadows of the treacherous cliffs"
 },
 "g4-myview-rare-treasure-l09-q005": {
  "excerpt": "Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. Another time, Mary found a large fossil. She and a helper labored to recover it. The hard work blinded Mary to the rising tide that flooded the beach. Waves drenched the pair, but they saved the treasure.",
  "text_evidence": "Textbook excerpt (¶30): Day after day, Mary searched in the shadows of the treacherous cliffs, sometimes walking ten miles in one day. Another time, Mary found a large fossil. She and a helper labored to recover it. The hard work blinded Mary to the rising tide that flooded the beach. Waves drenched the pair, but they saved the treasure."
 },
 "g4-myview-rare-treasure-l10-q002": {
  "excerpt": "Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. She had little money, but she was rich in spirit. She was unschooled, but the professors heeded her words. She rarely strayed from her home, but her name became known everywhere.",
  "text_evidence": "Textbook excerpt (¶38): Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. She had little money, but she was rich in spirit. She was unschooled, but the professors heeded her words. She rarely strayed from her home, but her name became known everywhere."
 },
 "g4-myview-rare-treasure-l10-q003": {
  "excerpt": "It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. They prized the thoughts of the remarkable young woman who had left school when she was eleven.",
  "text_evidence": "Textbook excerpt (¶32): It also must have been Mary's great delight because she pursued it despite the dangers on the rocky shore. They prized the thoughts of the remarkable young woman who had left school when she was eleven."
 },
 "g4-myview-rare-treasure-l10-q005": {
  "excerpt": "Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven. In 1828, Mary discovered a very rare fossil of a pterodactyl, a flying reptile that had the body of a lizard and the snout of a crocodile.",
  "text_evidence": "Textbook excerpt (¶31): Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven. In 1828, Mary discovered a very rare fossil of a pterodactyl, a flying reptile that had the body of a lizard and the snout of a crocodile."
 },
 "g4-myview-rare-treasure-std-q004": {
  "excerpt": "Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven.",
  "text_evidence": "Textbook excerpt (¶23): Mary shared her ideas with the finest scientists. They prized the thoughts of the remarkable young woman who had left school when she was eleven."
 },
 "g4-myview-rare-treasure-std-q006": {
  "excerpt": "Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. When Mary was twenty years old, she and her mother and brother were still living together. They remained very poor",
  "text_evidence": "Textbook excerpt (¶19): Mary was poor and her life was hard-as hard as stone. Then Mary's father died and the family was thrown into bitter poverty. When Mary was twenty years old, she and her mother and brother were still living together. They remained very poor"
 },
 "g4-myview-rare-treasure-std-q009": {
  "excerpt": "They prized the thoughts of the remarkable young woman who had left school when she was eleven. three ichthyosaurs, two plesiosaurs, a pterodactyl",
  "text_evidence": "Textbook excerpt (¶34): They prized the thoughts of the remarkable young woman who had left school when she was eleven. three ichthyosaurs, two plesiosaurs, a pterodactyl"
 },
 "g4-twins-l02-q002": {
  "excerpt": "Duplicate Astronauts — “It would help if you could make a copy of your astronaut to stay on the ground, as a comparison.”",
  "text_evidence": "Textbook excerpt: Duplicate Astronauts — “It would help if you could make a copy of your astronaut to stay on the ground, as a comparison.”"
 },
 "g4-twins-l03-q002": {
  "excerpt": "It would help if you could make a copy of your astronaut to stay on the ground, as a comparison. Scott's samples get sent to Earth on supply shuttles and are flown to a lab in Colorado, where they are analyzed and compared to Mark's.",
  "text_evidence": "Textbook excerpt: It would help if you could make a copy of your astronaut to stay on the ground, as a comparison. Scott's samples get sent to Earth on supply shuttles and are flown to a lab in Colorado, where they are analyzed and compared to Mark's."
 },
 "g4-twins-l04-q001": {
  "excerpt": "It would help if you could make a copy of your astronaut to stay on the ground, as a comparison.",
  "text_evidence": "Textbook excerpt: It would help if you could make a copy of your astronaut to stay on the ground, as a comparison."
 },
 "g4-twins-l05-q001": {
  "excerpt": "One day at breakfast, Mark Kelly couldn't resist sharing his food with his identical twin brother, Scott. All through your life, what you eat and do can change which bits of DNA instructions (or genes) are switched off or on inside cells.",
  "text_evidence": "Textbook excerpt: One day at breakfast, Mark Kelly couldn't resist sharing his food with his identical twin brother, Scott. All through your life, what you eat and do can change which bits of DNA instructions (or genes) are switched off or on inside cells."
 },
 "g4-twins-l05-q004": {
  "excerpt": "One day at breakfast, Mark Kelly couldn't resist sharing his food with his identical twin brother, Scott. any difference we see between the twins is not due to differences in their DNA, but what spaceflight has actually done to the human body",
  "text_evidence": "Textbook excerpt: One day at breakfast, Mark Kelly couldn't resist sharing his food with his identical twin brother, Scott. any difference we see between the twins is not due to differences in their DNA, but what spaceflight has actually done to the human body"
 },
 "g4-twins-l05-q005": {
  "excerpt": "It would help if you could make a copy of your astronaut to stay on the ground, as a comparison. Scientists are also comparing the helpful bacteria that live inside the brothers' stomachs, to see how these microbes change in space.",
  "text_evidence": "Textbook excerpt: It would help if you could make a copy of your astronaut to stay on the ground, as a comparison. Scientists are also comparing the helpful bacteria that live inside the brothers' stomachs, to see how these microbes change in space."
 },
 "g4-twins-l06-q001": {
  "excerpt": "Bailey is especially interested in bundles of DNA called chromosomes. Caps at the ends of the arms are called telomeres.",
  "text_evidence": "Textbook excerpt: Bailey is especially interested in bundles of DNA called chromosomes. Caps at the ends of the arms are called telomeres."
 },
 "g4-twins-l06-q003": {
  "excerpt": "Duplicate Astronauts — “It would help if you could make a copy of your astronaut to stay on the ground, as a comparison.”",
  "text_evidence": "Textbook excerpt: Duplicate Astronauts — “It would help if you could make a copy of your astronaut to stay on the ground, as a comparison.”"
 },
 "g4-twins-l07-q002": {
  "excerpt": "Duplicate Astronauts — “It would help if you could make a copy of your astronaut to stay on the ground, as a comparison.”",
  "text_evidence": "Textbook excerpt: Duplicate Astronauts — “It would help if you could make a copy of your astronaut to stay on the ground, as a comparison.”"
 },
 "g4-twins-l09-q002": {
  "excerpt": "It would help if you could make a copy of your astronaut to stay on the ground, as a comparison. Scott's samples get sent to Earth on supply shuttles and are flown to a lab in Colorado, where they are analyzed and compared to Mark's.",
  "text_evidence": "Textbook excerpt: It would help if you could make a copy of your astronaut to stay on the ground, as a comparison. Scott's samples get sent to Earth on supply shuttles and are flown to a lab in Colorado, where they are analyzed and compared to Mark's."
 },
 "g4-life-l03-q003": {
  "excerpt": "For some people, the drive to improve their athletic performance is what brings them to high altitude. High-altitude training may make runners faster. However, the support of others helps many athletes keep going when they might want to quit.",
  "text_evidence": "Textbook excerpt (¶27): For some people, the drive to improve their athletic performance is what brings them to high altitude. High-altitude training may make runners faster. However, the support of others helps many athletes keep going when they might want to quit."
 },
 "g4-life-l03-q004": {
  "excerpt": "People can improve their endurance and can hike, climb, run, and bike for longer than they can at sea level. After you’ve adjusted to a higher altitude, you can hike, climb, bike, or run longer up there than you could at sea level.",
  "text_evidence": "Textbook excerpt (¶16): People can improve their endurance and can hike, climb, run, and bike for longer than they can at sea level. After you’ve adjusted to a higher altitude, you can hike, climb, bike, or run longer up there than you could at sea level."
 },
 "g4-life-l03-q005": {
  "excerpt": "She wanted to give other Kenyan girls and women the chance to train and excel. As the founder of the High Altitude Training Center, she has helped runners from around the world achieve their personal best.",
  "text_evidence": "Textbook excerpt (¶7): She wanted to give other Kenyan girls and women the chance to train and excel. As the founder of the High Altitude Training Center, she has helped runners from around the world achieve their personal best."
 },
 "g4-life-l05-q002": {
  "excerpt": "People can improve their endurance and can hike, climb, run, and bike for longer than they can at sea level. After you’ve adjusted to a higher altitude, you can hike, climb, bike, or run longer up there than you could at sea level.",
  "text_evidence": "Textbook excerpt (¶16): People can improve their endurance and can hike, climb, run, and bike for longer than they can at sea level. After you’ve adjusted to a higher altitude, you can hike, climb, bike, or run longer up there than you could at sea level."
 },
 "g4-life-l05-q003": {
  "excerpt": "Young men who showed a talent to excel at running were often chosen as chaskis. She raced in the Olympics, won World Road Running Championships three times, and won a gold medal at the World Cross Country Championships.",
  "text_evidence": "Textbook excerpt (¶6): Young men who showed a talent to excel at running were often chosen as chaskis. She raced in the Olympics, won World Road Running Championships three times, and won a gold medal at the World Cross Country Championships."
 },
 "g4-life-l05-q004": {
  "excerpt": "The capacity of lungs increases at high altitude, so they can take in more air at once. Your lungs become more efficient too. They expand more to take in more air. You breathe harder and deeper at high altitudes to take in more fresh air.",
  "text_evidence": "Textbook excerpt (¶16): The capacity of lungs increases at high altitude, so they can take in more air at once. Your lungs become more efficient too. They expand more to take in more air. You breathe harder and deeper at high altitudes to take in more fresh air."
 },
 "g4-life-l06-q001": {
  "excerpt": "They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. Most important, perhaps, are drive and determination. When it comes down to it, the Kalenjin may not win races just because of the geography of their area.",
  "text_evidence": "Textbook excerpt (¶34): They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. Most important, perhaps, are drive and determination. When it comes down to it, the Kalenjin may not win races just because of the geography of their area."
 },
 "g4-life-l06-q002": {
  "excerpt": "Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. Kiplagat founded the training center in 2000. Her goal was a simple one. She wanted to give other Kenyan girls and women the chance to train and excel.",
  "text_evidence": "Textbook excerpt (¶8): Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. Kiplagat founded the training center in 2000. Her goal was a simple one. She wanted to give other Kenyan girls and women the chance to train and excel."
 },
 "g4-life-l06-q004": {
  "excerpt": "Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation.",
  "text_evidence": "Textbook excerpt (¶26): Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation."
 },
 "g4-life-l06-q005": {
  "excerpt": "Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. Most important, perhaps, are drive and determination.",
  "text_evidence": "Textbook excerpt (¶34): Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. Most important, perhaps, are drive and determination."
 },
 "g4-life-l07-q004": {
  "excerpt": "For some people, the drive to improve their athletic performance is what brings them to high altitude. High-altitude training may make runners faster. However, the support of others helps many athletes keep going when they might want to quit.",
  "text_evidence": "Textbook excerpt (¶27): For some people, the drive to improve their athletic performance is what brings them to high altitude. High-altitude training may make runners faster. However, the support of others helps many athletes keep going when they might want to quit."
 },
 "g4-life-l09-q001": {
  "excerpt": "By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation. In addition, Kalenjin runners are surrounded by other runners. That’s motivating, too.",
  "text_evidence": "Textbook excerpt (¶26): By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation. In addition, Kalenjin runners are surrounded by other runners. That’s motivating, too."
 },
 "g4-life-l10-q001": {
  "excerpt": "She wanted to give other Kenyan girls and women the chance to train and excel. Most important, perhaps, are drive and determination.",
  "text_evidence": "Textbook excerpt (¶34): She wanted to give other Kenyan girls and women the chance to train and excel. Most important, perhaps, are drive and determination."
 },
 "g4-life-l10-q002": {
  "excerpt": "They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation.",
  "text_evidence": "Textbook excerpt (¶26): They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation."
 },
 "g4-life-l10-q003": {
  "excerpt": "She wanted to give other Kenyan girls and women the chance to train and excel. Most important, perhaps, are drive and determination. When it comes down to it, the Kalenjin may not win races just because of the geography of their area.",
  "text_evidence": "Textbook excerpt (¶34): She wanted to give other Kenyan girls and women the chance to train and excel. Most important, perhaps, are drive and determination. When it comes down to it, the Kalenjin may not win races just because of the geography of their area."
 },
 "g4-life-l10-q005": {
  "excerpt": "They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. Kenya has a poor economy. By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation.",
  "text_evidence": "Textbook excerpt (¶26): They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. Kenya has a poor economy. By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation."
 },
 "g4-life-std-q001": {
  "excerpt": "They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. High altitude training can increase blood flow to muscles and let them do more work before getting tired.",
  "text_evidence": "Textbook excerpt (¶20): They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. High altitude training can increase blood flow to muscles and let them do more work before getting tired."
 },
 "g4-life-std-q002": {
  "excerpt": "She wanted to give other Kenyan girls and women the chance to train and excel. Mary Keitany is another world-champion Kenyan runner. She trained in Iten too. Like Lornah Kiplagat, Keitany competes in and wins marathons and long-distance races around the world.",
  "text_evidence": "Textbook excerpt (¶28): She wanted to give other Kenyan girls and women the chance to train and excel. Mary Keitany is another world-champion Kenyan runner. She trained in Iten too. Like Lornah Kiplagat, Keitany competes in and wins marathons and long-distance races around the world."
 },
 "g4-life-std-q003": {
  "excerpt": "Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. High-altitude training centers have popped up all over. You can find them in the French Pyrenees mountain range. They’re in South Africa. They’re in Colorado too.",
  "text_evidence": "Textbook excerpt (¶30): Athletes who train at 8,000 feet or more have greater lung capacity, heart strength, and endurance. High-altitude training centers have popped up all over. You can find them in the French Pyrenees mountain range. They’re in South Africa. They’re in Colorado too."
 },
 "g4-life-std-q004": {
  "excerpt": "By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation. In interviews, Keitany credits hard work, not high altitude, for her winning ways.",
  "text_evidence": "Textbook excerpt (¶29): By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation. In interviews, Keitany credits hard work, not high altitude, for her winning ways."
 },
 "g4-life-std-q005": {
  "excerpt": "For some people, the drive to improve their athletic performance is what brings them to high altitude. High-altitude training may make runners faster. However, the support of others helps many athletes keep going when they might want to quit.",
  "text_evidence": "Textbook excerpt (¶27): For some people, the drive to improve their athletic performance is what brings them to high altitude. High-altitude training may make runners faster. However, the support of others helps many athletes keep going when they might want to quit."
 },
 "g4-life-std-q006": {
  "excerpt": "They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. But after you’ve been at high altitude for a while, your body adjusts. It starts to make more red blood cells. Those are the cells that carry oxygen in the body.",
  "text_evidence": "Textbook excerpt (¶15): They live by the idea that altitude builds stronger hearts, more efficient lungs, and better endurance. But after you’ve been at high altitude for a while, your body adjusts. It starts to make more red blood cells. Those are the cells that carry oxygen in the body."
 },
 "g4-life-std-q007": {
  "excerpt": "Young men who showed a talent to excel at running were often chosen as chaskis. As the founder of the High Altitude Training Center, she has helped runners from around the world achieve their personal best.",
  "text_evidence": "Textbook excerpt (¶7): Young men who showed a talent to excel at running were often chosen as chaskis. As the founder of the High Altitude Training Center, she has helped runners from around the world achieve their personal best."
 },
 "g4-life-std-q009": {
  "excerpt": "By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation. In addition, Kalenjin runners are surrounded by other runners. That’s motivating, too.",
  "text_evidence": "Textbook excerpt (¶26): By winning one marathon, a Kalenjin might earn enough to live on for an entire lifetime. That’s pretty good motivation. In addition, Kalenjin runners are surrounded by other runners. That’s motivating, too."
 },
 "g4-life-std-q010": {
  "excerpt": "Most important, perhaps, are drive and determination. When it comes down to it, the Kalenjin may not win races just because of the geography of their area. However, they should also pay attention to the fact that the Kalenjin might be the hardest-working runners on Earth.",
  "text_evidence": "Textbook excerpt (¶34): Most important, perhaps, are drive and determination. When it comes down to it, the Kalenjin may not win races just because of the geography of their area. However, they should also pay attention to the fact that the Kalenjin might be the hardest-working runners on Earth."
 },
 "g4-barb-l02-q001": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field.",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field."
 },
 "g4-barb-l03-q003": {
  "excerpt": "\"What about the spectators, the fans?\" Zeni asked. Six thousand people filled the bleachers and spilled onto the scrubby ground behind them.",
  "text_evidence": "Textbook excerpt: \"What about the spectators, the fans?\" Zeni asked. Six thousand people filled the bleachers and spilled onto the scrubby ground behind them."
 },
 "g4-barb-l03-q005": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field.",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field."
 },
 "g4-barb-l04-q002": {
  "excerpt": "\"What about the spectators, the fans?\" Zeni asked.",
  "text_evidence": "Textbook excerpt: \"What about the spectators, the fans?\" Zeni asked."
 },
 "g4-barb-l04-q004": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field.",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field."
 },
 "g4-barb-l05-q003": {
  "excerpt": "The United States was at war with Japan, and 120,000 Americans of Japanese descent who lived on the West Coast were forced into ten internment camps. The government considered these Japanese Americans to be possible spies and, without evidence or trials, locked them up.",
  "text_evidence": "Textbook excerpt: The United States was at war with Japan, and 120,000 Americans of Japanese descent who lived on the West Coast were forced into ten internment camps. The government considered these Japanese Americans to be possible spies and, without evidence or trials, locked them up."
 },
 "g4-barb-l06-q002": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. American citizens, all were treated like prisoners of war, housed in barracks and penned in with barbed wire.",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. American citizens, all were treated like prisoners of war, housed in barracks and penned in with barbed wire."
 },
 "g4-barb-l07-q001": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. treated like prisoners of war, housed in barracks",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. treated like prisoners of war, housed in barracks"
 },
 "g4-barb-l08-q004": {
  "excerpt": "The United States was at war with Japan, and 120,000 Americans of Japanese descent who lived on the West Coast were forced into ten internment camps. But that world collapsed for him when the Japanese attacked Pearl Harbor in 1941.",
  "text_evidence": "Textbook excerpt: The United States was at war with Japan, and 120,000 Americans of Japanese descent who lived on the West Coast were forced into ten internment camps. But that world collapsed for him when the Japanese attacked Pearl Harbor in 1941."
 },
 "g4-barb-l08-q005": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. Zeni, his wife, and their two teenage sons were sent to a camp in Gila River, Arizona.",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. Zeni, his wife, and their two teenage sons were sent to a camp in Gila River, Arizona."
 },
 "g4-barb-l09-q002": {
  "excerpt": "\"What about the spectators, the fans?\" Zeni asked. Six thousand people filled the bleachers and spilled onto the scrubby ground",
  "text_evidence": "Textbook excerpt: \"What about the spectators, the fans?\" Zeni asked. Six thousand people filled the bleachers and spilled onto the scrubby ground"
 },
 "g4-barb-l09-q004": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. housed in barracks and penned in with barbed wire",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. housed in barracks and penned in with barbed wire"
 },
 "g4-barb-l10-q001": {
  "excerpt": "\"What about the spectators, the fans?\" Zeni asked. Six thousand people filled the bleachers and spilled onto the scrubby ground behind them.",
  "text_evidence": "Textbook excerpt: \"What about the spectators, the fans?\" Zeni asked. Six thousand people filled the bleachers and spilled onto the scrubby ground behind them."
 },
 "g4-barb-l10-q003": {
  "excerpt": "The United States was at war with Japan, and 120,000 Americans of Japanese descent who lived on the West Coast were forced into ten internment camps. The government considered these Japanese Americans to be possible spies and, without evidence or trials, locked them up.",
  "text_evidence": "Textbook excerpt: The United States was at war with Japan, and 120,000 Americans of Japanese descent who lived on the West Coast were forced into ten internment camps. The government considered these Japanese Americans to be possible spies and, without evidence or trials, locked them up."
 },
 "g4-barb-std-q002": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. without evidence or trials, locked them up—men, women, and children",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. without evidence or trials, locked them up—men, women, and children"
 },
 "g4-barb-std-q007": {
  "excerpt": "There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. American citizens, all were treated like prisoners of war, housed in barracks and penned in with barbed wire.",
  "text_evidence": "Textbook excerpt: There, in the middle of the desert, on the edge of an internment camp, was an official-looking baseball field. American citizens, all were treated like prisoners of war, housed in barracks and penned in with barbed wire."
 },
 "g4-u2-w1-feathers-l02-q002": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves.",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves."
 },
 "g4-u2-w1-feathers-l02-q004": {
  "excerpt": "Contour feathers cover most of a bird's body. They give a bird its shape and colors.",
  "text_evidence": "Textbook excerpt (¶24): Contour feathers cover most of a bird's body. They give a bird its shape and colors."
 },
 "g4-u2-w1-feathers-l03-q001": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Many scientists study birds, and they are learning new information every day.",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Many scientists study birds, and they are learning new information every day."
 },
 "g4-u2-w1-feathers-l03-q005": {
  "excerpt": "Its feathers have brittle tips that crumble into a dusty powder.",
  "text_evidence": "Textbook excerpt (¶8): Its feathers have brittle tips that crumble into a dusty powder."
 },
 "g4-u2-w1-feathers-l04-q002": {
  "excerpt": "Contour feathers cover most of a bird's body.",
  "text_evidence": "Textbook excerpt (¶24): Contour feathers cover most of a bird's body."
 },
 "g4-u2-w1-feathers-l04-q003": {
  "excerpt": "On sunny summer afternoons red-tailed hawks spend hours soaring through the sky in search of prey. Their thick feathers protect their delicate skin from the sun's harmful rays.",
  "text_evidence": "Textbook excerpt (¶6): On sunny summer afternoons red-tailed hawks spend hours soaring through the sky in search of prey. Their thick feathers protect their delicate skin from the sun's harmful rays."
 },
 "g4-u2-w1-feathers-l04-q005": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves.",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves."
 },
 "g4-u2-w1-feathers-l06-q003": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Right now not all scientists agree about the best way to classify types of feathers.",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Right now not all scientists agree about the best way to classify types of feathers."
 },
 "g4-u2-w1-feathers-l06-q005": {
  "excerpt": "Contour feathers cover most of a bird's body. They give a bird its shape and colors.",
  "text_evidence": "Textbook excerpt (¶24): Contour feathers cover most of a bird's body. They give a bird its shape and colors."
 },
 "g4-u2-w1-feathers-l07-q001": {
  "excerpt": "Its feathers have brittle tips that crumble into a dusty powder. The powder is perfect for scouring away the dirt and slimy fish oil that sticks to its feathers.",
  "text_evidence": "Textbook excerpt (¶8): Its feathers have brittle tips that crumble into a dusty powder. The powder is perfect for scouring away the dirt and slimy fish oil that sticks to its feathers."
 },
 "g4-u2-w1-feathers-l07-q002": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Many scientists study birds, and they are learning new information every day.",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Many scientists study birds, and they are learning new information every day."
 },
 "g4-u2-w1-feathers-l08-q001": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. not all scientists agree about the best way to classify types of feathers",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. not all scientists agree about the best way to classify types of feathers"
 },
 "g4-u2-w1-feathers-l08-q003": {
  "excerpt": "Contour feathers cover most of a bird's body.",
  "text_evidence": "Textbook excerpt (¶24): Contour feathers cover most of a bird's body."
 },
 "g4-u2-w1-feathers-l08-q004": {
  "excerpt": "On sunny summer afternoons red-tailed hawks spend hours soaring through the sky in search of prey. Their thick feathers protect their delicate skin from the sun's harmful rays.",
  "text_evidence": "Textbook excerpt (¶6): On sunny summer afternoons red-tailed hawks spend hours soaring through the sky in search of prey. Their thick feathers protect their delicate skin from the sun's harmful rays."
 },
 "g4-u2-w1-feathers-l10-q001": {
  "excerpt": "Contour feathers cover most of a bird's body. They give a bird its shape and colors.",
  "text_evidence": "Textbook excerpt (¶24): Contour feathers cover most of a bird's body. They give a bird its shape and colors."
 },
 "g4-u2-w1-feathers-l10-q004": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Right now not all scientists agree about the best way to classify types of feathers.",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Right now not all scientists agree about the best way to classify types of feathers."
 },
 "g4-u2-w1-feathers-std-q002": {
  "excerpt": "Its feathers have brittle tips that crumble into a dusty powder. The powder is perfect for scouring away the dirt and slimy fish oil that sticks to its feathers.",
  "text_evidence": "Textbook excerpt (¶8): Its feathers have brittle tips that crumble into a dusty powder. The powder is perfect for scouring away the dirt and slimy fish oil that sticks to its feathers."
 },
 "g4-u2-w1-feathers-std-q003": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Many scientists study birds, and they are learning new information every day.",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. Many scientists study birds, and they are learning new information every day."
 },
 "g4-u2-w1-feathers-std-q006": {
  "excerpt": "On sunny summer afternoons red-tailed hawks spend hours soaring through the sky in search of prey.",
  "text_evidence": "Textbook excerpt (¶5): On sunny summer afternoons red-tailed hawks spend hours soaring through the sky in search of prey."
 },
 "g4-u2-w1-feathers-std-q008": {
  "excerpt": "Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. not all scientists agree about the best way to classify types of feathers",
  "text_evidence": "Textbook excerpt (¶19): Here is one system that many scientists use: Tiny filoplume feathers are attached to nerves. not all scientists agree about the best way to classify types of feathers"
 },
 "g4-u2-w1-feathers-std-q010": {
  "excerpt": "Contour feathers cover most of a bird's body. They give a bird its shape and colors.",
  "text_evidence": "Textbook excerpt (¶24): Contour feathers cover most of a bird's body. They give a bird its shape and colors."
 },
 "g4-u2-w2-animal-mimics-l01-q001": {
  "excerpt": "Mimicry helps an animal live longer in its habitat, which is the goal of most animals.",
  "text_evidence": "Textbook excerpt (¶1): Mimicry helps an animal live longer in its habitat, which is the goal of most animals."
 },
 "g4-u2-w2-animal-mimics-l02-q001": {
  "excerpt": "One kind is called Batesian mimicry.",
  "text_evidence": "Textbook excerpt (¶2): One kind is called Batesian mimicry."
 },
 "g4-u2-w2-animal-mimics-l03-q001": {
  "excerpt": "Mimicry helps an animal live longer in its habitat, which is the goal of most animals.",
  "text_evidence": "Textbook excerpt (¶2): Mimicry helps an animal live longer in its habitat, which is the goal of most animals."
 },
 "g4-u2-w2-animal-mimics-l03-q004": {
  "excerpt": "Some king and milk snakes also have bands of red, black, and yellow, but they are arranged in a different order. The yellow bands always touch the red ones.",
  "text_evidence": "Textbook excerpt (¶5): Some king and milk snakes also have bands of red, black, and yellow, but they are arranged in a different order. The yellow bands always touch the red ones."
 },
 "g4-u2-w2-animal-mimics-l05-q001": {
  "excerpt": "One example of Batesian mimicry is the hoverfly. Over time this fly has adapted to have yellow and black stripes like a bee. Some animals, over time, have adapted certain features that match those of other species.",
  "text_evidence": "Textbook excerpt (¶1): One example of Batesian mimicry is the hoverfly. Over time this fly has adapted to have yellow and black stripes like a bee. Some animals, over time, have adapted certain features that match those of other species."
 },
 "g4-u2-w2-animal-mimics-l06-q001": {
  "excerpt": "Most mimics are insects, such as butterflies and moths, but mimicry also appears in spiders, snakes, frogs, fish, and other animals. Some animals, such as lo moths, hawk-moth caterpillars, and false-eyed frogs, have markings that look like the eyes of a big animal.",
  "text_evidence": "Textbook excerpt (¶15): Most mimics are insects, such as butterflies and moths, but mimicry also appears in spiders, snakes, frogs, fish, and other animals. Some animals, such as lo moths, hawk-moth caterpillars, and false-eyed frogs, have markings that look like the eyes of a big animal."
 },
 "g4-u2-w2-animal-mimics-l07-q001": {
  "excerpt": "One example of Batesian mimicry is the hoverfly. Over time this fly has adapted to have yellow and black stripes like a bee. Mimics copy the appearance, action, or sound of another animal that predators fear or do not like to eat.",
  "text_evidence": "Textbook excerpt (¶2): One example of Batesian mimicry is the hoverfly. Over time this fly has adapted to have yellow and black stripes like a bee. Mimics copy the appearance, action, or sound of another animal that predators fear or do not like to eat."
 },
 "g4-u2-w2-animal-mimics-l08-q001": {
  "excerpt": "Müllerian mimicry occurs when animals from different species look alike and are either poisonous or bad tasting. Mimicry helps an animal live longer in its habitat",
  "text_evidence": "Textbook excerpt (¶18): Müllerian mimicry occurs when animals from different species look alike and are either poisonous or bad tasting. Mimicry helps an animal live longer in its habitat"
 },
 "g4-u2-w2-animal-mimics-l08-q002": {
  "excerpt": "The bright colors of both species warn predators of their toxic, or poisonous, skin. but they are arranged in a different order",
  "text_evidence": "Textbook excerpt (¶5): The bright colors of both species warn predators of their toxic, or poisonous, skin. but they are arranged in a different order"
 },
 "g4-u2-w2-animal-mimics-l08-q003": {
  "excerpt": "Mimicry helps an animal live longer in its habitat, which is the goal of most animals. Changing when the environment changes is key to a species’ survival over time.",
  "text_evidence": "Textbook excerpt (¶19): Mimicry helps an animal live longer in its habitat, which is the goal of most animals. Changing when the environment changes is key to a species’ survival over time."
 },
 "g4-u2-w2-animal-mimics-l08-q004": {
  "excerpt": "Some king and milk snakes also have bands of red, black, and yellow, but they are arranged in a different order. A predator will often leave king or milk snakes alone because it sees their colors and believes that they are poisonous, too.",
  "text_evidence": "Textbook excerpt (¶6): Some king and milk snakes also have bands of red, black, and yellow, but they are arranged in a different order. A predator will often leave king or milk snakes alone because it sees their colors and believes that they are poisonous, too."
 },
 "g4-u2-w2-animal-mimics-l08-q005": {
  "excerpt": "He discovered that some weaker animals adapted to their environment by copying or looking like dangerous animals. Mimicry helps an animal live longer in its habitat",
  "text_evidence": "Textbook excerpt (¶18/¶19): He discovered that some weaker animals adapted to their environment by copying or looking like dangerous animals. Mimicry helps an animal live longer in its habitat"
 },
 "g4-u2-w2-animal-mimics-l09-q001": {
  "excerpt": "One example of Batesian mimicry is the hoverfly. Over time this fly has adapted to have yellow and black stripes like a bee. Over time, animals that looked like something that scared off or confused predators lived.",
  "text_evidence": "Textbook excerpt (¶18): One example of Batesian mimicry is the hoverfly. Over time this fly has adapted to have yellow and black stripes like a bee. Over time, animals that looked like something that scared off or confused predators lived."
 },
 "g4-u2-w2-animal-mimics-l10-q001": {
  "excerpt": "Most mimics are insects, such as butterflies and moths, but mimicry also appears in spiders, snakes, frogs, fish, and other animals.",
  "text_evidence": "Textbook excerpt (Facts 2): Most mimics are insects, such as butterflies and moths, but mimicry also appears in spiders, snakes, frogs, fish, and other animals."
 },
 "g4-u2-w2-animal-mimics-l10-q002": {
  "excerpt": "Some animals, over time, have adapted certain features that match those of other species.",
  "text_evidence": "Textbook excerpt (¶9): Some animals, over time, have adapted certain features that match those of other species."
 },
 "g4-u2-w2-animal-mimics-l10-q004": {
  "excerpt": "Some king and milk snakes also have bands of red, black, and yellow, but they are arranged in a different order. The yellow bands always touch the red ones.",
  "text_evidence": "Textbook excerpt (¶5): Some king and milk snakes also have bands of red, black, and yellow, but they are arranged in a different order. The yellow bands always touch the red ones."
 },
 "g4-u2-w2-animal-mimics-std-q001": {
  "excerpt": "Mimicry helps an animal live longer in its habitat, which is the goal of most animals.",
  "text_evidence": "Textbook excerpt (¶1): Mimicry helps an animal live longer in its habitat, which is the goal of most animals."
 },
 "g4-u2-w2-animal-mimics-std-q006": {
  "excerpt": "Most mimics are insects, such as butterflies and moths, but mimicry also appears in spiders, snakes, frogs, fish, and other animals. Some birds, such as parrots and mockingbirds, mimic other birds’ songs and sometimes other sounds, such as car alarms or voices.",
  "text_evidence": "Textbook excerpt (Facts 3): Most mimics are insects, such as butterflies and moths, but mimicry also appears in spiders, snakes, frogs, fish, and other animals. Some birds, such as parrots and mockingbirds, mimic other birds’ songs and sometimes other sounds, such as car alarms or voices."
 },
 "g4-u2-w3-minn-of-the-mississippi-l05-q001": {
  "excerpt": "But again Minn’s water-world deserted her! One day the brook stopped flowing!",
  "text_evidence": "Textbook excerpt (¶13): But again Minn’s water-world deserted her! One day the brook stopped flowing!"
 },
 "g4-u2-w3-minn-of-the-mississippi-l05-q002": {
  "excerpt": "For miles she was a chip caught in rapids and falls. When her tiny rear leg tired, she would drift—until, WHACK!",
  "text_evidence": "Textbook excerpt (¶1): For miles she was a chip caught in rapids and falls. When her tiny rear leg tired, she would drift—until, WHACK!"
 },
 "g4-u2-w3-minn-of-the-mississippi-l05-q003": {
  "excerpt": "A ghostly, shimmering ribbon of wild white swans. As the air of the wild-rice swamp grew cooler, the sky was fairly a-rustle with leaves and more flying birds.",
  "text_evidence": "Textbook excerpt (¶3): A ghostly, shimmering ribbon of wild white swans. As the air of the wild-rice swamp grew cooler, the sky was fairly a-rustle with leaves and more flying birds."
 },
 "g4-u2-w3-minn-of-the-mississippi-l05-q005": {
  "excerpt": "When floods ran away, the pool shrank to a shallow pond. The day came when Minn’s back bulged above a drying puddle, baking in the sun.",
  "text_evidence": "Textbook excerpt (¶11): When floods ran away, the pool shrank to a shallow pond. The day came when Minn’s back bulged above a drying puddle, baking in the sun."
 },
 "g4-u2-w3-minn-of-the-mississippi-l06-q004": {
  "excerpt": "When floods ran away, the pool shrank to a shallow pond. But Minn, a snapper, could not swallow easily except under water—and there just wasn’t enough water left!",
  "text_evidence": "Textbook excerpt (¶11): When floods ran away, the pool shrank to a shallow pond. But Minn, a snapper, could not swallow easily except under water—and there just wasn’t enough water left!"
 },
 "g4-u2-w3-minn-of-the-mississippi-l08-q002": {
  "excerpt": "When floods ran away, the pool shrank to a shallow pond. The day came when Minn’s back bulged above a drying puddle, baking in the sun.",
  "text_evidence": "Textbook excerpt (¶11): When floods ran away, the pool shrank to a shallow pond. The day came when Minn’s back bulged above a drying puddle, baking in the sun."
 },
 "g4-u2-w3-minn-of-the-mississippi-std-q004": {
  "excerpt": "When floods ran away, the pool shrank to a shallow pond. The day came when Minn’s back bulged above a drying puddle, baking in the sun.",
  "text_evidence": "Textbook excerpt (¶11): When floods ran away, the pool shrank to a shallow pond. The day came when Minn’s back bulged above a drying puddle, baking in the sun."
 },
 "g4-u2-w4-butterfly-eyes-l02-q003": {
  "excerpt": "The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth.",
  "text_evidence": "Textbook excerpt: The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth."
 },
 "g4-u2-w4-butterfly-eyes-l03-q005": {
  "excerpt": "To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns.",
  "text_evidence": "Textbook excerpt: To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns."
 },
 "g4-u2-w4-butterfly-eyes-l04-q005": {
  "excerpt": "For them, ultraviolet colors — which also show up on their wings and help them identify each other — are like a secret language.",
  "text_evidence": "Textbook excerpt: For them, ultraviolet colors — which also show up on their wings and help them identify each other — are like a secret language."
 },
 "g4-u2-w4-butterfly-eyes-l05-q003": {
  "excerpt": "The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth and helping to support the stem.",
  "text_evidence": "Textbook excerpt: The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth and helping to support the stem."
 },
 "g4-u2-w4-butterfly-eyes-l07-q003": {
  "excerpt": "The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth.",
  "text_evidence": "Textbook excerpt: The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth."
 },
 "g4-u2-w4-butterfly-eyes-l07-q005": {
  "excerpt": "To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns. that we can’t see / because our eyes / are not theirs",
  "text_evidence": "Textbook excerpt: To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns. that we can’t see / because our eyes / are not theirs"
 },
 "g4-u2-w4-butterfly-eyes-l08-q005": {
  "excerpt": "To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns. they have one of the widest ranges of color vision in the animal world",
  "text_evidence": "Textbook excerpt: To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns. they have one of the widest ranges of color vision in the animal world"
 },
 "g4-u2-w4-butterfly-eyes-l09-q005": {
  "excerpt": "To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns that surround their pollen-filled centers. We can't see these patterns, but butterflies can. We can’t see these patterns, but butterflies can",
  "text_evidence": "Textbook excerpt: To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns that surround their pollen-filled centers. We can't see these patterns, but butterflies can. We can’t see these patterns, but butterflies can"
 },
 "g4-u2-w4-butterfly-eyes-l10-q003": {
  "excerpt": "The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth.",
  "text_evidence": "Textbook excerpt: The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth."
 },
 "g4-u2-w4-butterfly-eyes-l10-q005": {
  "excerpt": "To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns that surround their pollen-filled centers. We can't see these patterns, but butterflies can. We can’t see these patterns, but butterflies can",
  "text_evidence": "Textbook excerpt: To attract them, flowers such as daisies and coneflowers are colored with eye-catching ultraviolet patterns that surround their pollen-filled centers. We can't see these patterns, but butterflies can. We can’t see these patterns, but butterflies can"
 },
 "g4-u2-w4-butterfly-eyes-std-q008": {
  "excerpt": "The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth.",
  "text_evidence": "Textbook excerpt: The xylem and phloem vessels are like the 'veins' of a plant, carrying nutrients back and forth."
 },
 "g4-u2-w5-echidna-platypus-l01-q002": {
  "excerpt": "The echidna belongs to a group of mammals known as monotremes. They are the only mammals on Earth that lay eggs.",
  "text_evidence": "Textbook excerpt (Echidna ¶4): The echidna belongs to a group of mammals known as monotremes. They are the only mammals on Earth that lay eggs."
 },
 "g4-u2-w5-echidna-platypus-l02-q001": {
  "excerpt": "There are only two kinds of monotremes. One is the echidna, and the other is the platypus.",
  "text_evidence": "Textbook excerpt (Platypus ¶8): There are only two kinds of monotremes. One is the echidna, and the other is the platypus."
 },
 "g4-u2-w5-echidna-platypus-l02-q004": {
  "excerpt": "It serves as the platypus's sense organ when under the water. The bill has sensors that pick up electrical signals from prey.",
  "text_evidence": "Textbook excerpt (Platypus ¶11): It serves as the platypus's sense organ when under the water. The bill has sensors that pick up electrical signals from prey."
 },
 "g4-u2-w5-echidna-platypus-l02-q005": {
  "excerpt": "Australia is home to some of the most unique animals on Earth.",
  "text_evidence": "Textbook excerpt (Echidna ¶1): Australia is home to some of the most unique animals on Earth."
 },
 "g4-u2-w5-echidna-platypus-l03-q001": {
  "excerpt": "These seemingly unlikely adaptations allow the platypus to find food, protect itself, and reproduce successfully. When a predator approaches, an echidna rolls itself up into a ball.",
  "text_evidence": "Textbook excerpt (Echidna ¶11): These seemingly unlikely adaptations allow the platypus to find food, protect itself, and reproduce successfully. When a predator approaches, an echidna rolls itself up into a ball."
 },
 "g4-u2-w5-echidna-platypus-l03-q004": {
  "excerpt": "Echidnas are unique mammals because they lay eggs and have beaks. The echidna lays soft eggs like a snake does, but the echidna is not a reptile.",
  "text_evidence": "Textbook excerpt (Echidna ¶3): Echidnas are unique mammals because they lay eggs and have beaks. The echidna lays soft eggs like a snake does, but the echidna is not a reptile."
 },
 "g4-u2-w5-echidna-platypus-l04-q002": {
  "excerpt": "It serves as the platypus's sense organ when under the water.",
  "text_evidence": "Textbook excerpt (Platypus ¶11): It serves as the platypus's sense organ when under the water."
 },
 "g4-u2-w5-echidna-platypus-l04-q003": {
  "excerpt": "Echidnas are unique mammals because they lay eggs and have beaks.",
  "text_evidence": "Textbook excerpt (Platypus ¶8): Echidnas are unique mammals because they lay eggs and have beaks."
 },
 "g4-u2-w5-echidna-platypus-l04-q005": {
  "excerpt": "Adaptations are changes that make a plant or animal better suited to an environment.",
  "text_evidence": "Textbook excerpt (Platypus ¶10): Adaptations are changes that make a plant or animal better suited to an environment."
 },
 "g4-u2-w5-echidna-platypus-l06-q002": {
  "excerpt": "All other mammals give birth to live young. However, monotremes lay eggs. Like other mammals, the female platypus feeds milk to her young.",
  "text_evidence": "Textbook excerpt (Platypus ¶13): All other mammals give birth to live young. However, monotremes lay eggs. Like other mammals, the female platypus feeds milk to her young."
 },
 "g4-u2-w5-echidna-platypus-l06-q005": {
  "excerpt": "It serves as the platypus's sense organ when under the water. Underwater, a platypus closes its eyes, ears, and nostrils.",
  "text_evidence": "Textbook excerpt (Platypus ¶11): It serves as the platypus's sense organ when under the water. Underwater, a platypus closes its eyes, ears, and nostrils."
 },
 "g4-u2-w5-echidna-platypus-l07-q002": {
  "excerpt": "Adaptations are changes that make a plant or animal better suited to an environment. They serve as camouflage to help the animal hide from predators.",
  "text_evidence": "Textbook excerpt (Echidna ¶12): Adaptations are changes that make a plant or animal better suited to an environment. They serve as camouflage to help the animal hide from predators."
 },
 "g4-u2-w5-echidna-platypus-l07-q004": {
  "excerpt": "It serves as the platypus's sense organ when under the water. The bill has sensors that pick up electrical signals from prey.",
  "text_evidence": "Textbook excerpt (Platypus ¶11): It serves as the platypus's sense organ when under the water. The bill has sensors that pick up electrical signals from prey."
 },
 "g4-u2-w5-echidna-platypus-l07-q005": {
  "excerpt": "Echidnas are unique mammals because they lay eggs and have beaks. They are the only mammals on Earth that lay eggs.",
  "text_evidence": "Textbook excerpt (Echidna ¶4): Echidnas are unique mammals because they lay eggs and have beaks. They are the only mammals on Earth that lay eggs."
 },
 "g4-u2-w5-echidna-platypus-l08-q002": {
  "excerpt": "When a predator approaches, the claws, skeleton, and muscles of the echidna go to work. In seconds, the small mammal can burrow almost completely into the earth! Once the echidna is dug in, its camouflage spines make it very hard to see.",
  "text_evidence": "Textbook excerpt (Echidna ¶21): When a predator approaches, the claws, skeleton, and muscles of the echidna go to work. In seconds, the small mammal can burrow almost completely into the earth! Once the echidna is dug in, its camouflage spines make it very hard to see."
 },
 "g4-u2-w5-echidna-platypus-l08-q003": {
  "excerpt": "It serves as the platypus's sense organ when under the water. Unlike a duck's hard bill, a platypus's bill is rubbery.",
  "text_evidence": "Textbook excerpt (Platypus ¶11): It serves as the platypus's sense organ when under the water. Unlike a duck's hard bill, a platypus's bill is rubbery."
 },
 "g4-u2-w5-echidna-platypus-l08-q005": {
  "excerpt": "There are only two kinds of monotremes. One is the echidna, and the other is the platypus. The only other monotreme is the echidna, also called the spiny anteater.",
  "text_evidence": "Textbook excerpt (Platypus ¶8): There are only two kinds of monotremes. One is the echidna, and the other is the platypus. The only other monotreme is the echidna, also called the spiny anteater."
 },
 "g4-u2-w5-echidna-platypus-l09-q002": {
  "excerpt": "It serves as the platypus's sense organ when under the water. The sensors detect electrical signals given off by living creatures.",
  "text_evidence": "Textbook excerpt (Echidna ¶7): It serves as the platypus's sense organ when under the water. The sensors detect electrical signals given off by living creatures."
 },
 "g4-u2-w5-echidna-platypus-l09-q003": {
  "excerpt": "Echidnas are unique mammals because they lay eggs and have beaks. All other mammals give birth to live young. However, monotremes lay eggs.",
  "text_evidence": "Textbook excerpt (Platypus ¶8): Echidnas are unique mammals because they lay eggs and have beaks. All other mammals give birth to live young. However, monotremes lay eggs."
 },
 "g4-u2-w5-echidna-platypus-l09-q005": {
  "excerpt": "These seemingly unlikely adaptations allow the platypus to find food, protect itself, and reproduce successfully. The echidna has many features, like its long tongue, that are adapted to meet its needs.",
  "text_evidence": "Textbook excerpt (Echidna caption): These seemingly unlikely adaptations allow the platypus to find food, protect itself, and reproduce successfully. The echidna has many features, like its long tongue, that are adapted to meet its needs."
 },
 "g4-u2-w5-echidna-platypus-l10-q001": {
  "excerpt": "It serves as the platypus's sense organ when under the water. That means an echidna can locate prey without seeing, hearing, or touching it.",
  "text_evidence": "Textbook excerpt (Echidna ¶7): It serves as the platypus's sense organ when under the water. That means an echidna can locate prey without seeing, hearing, or touching it."
 },
 "g4-u2-w5-echidna-platypus-std-q002": {
  "excerpt": "The echidna belongs to a group of mammals known as monotremes. They are the only mammals on Earth that lay eggs.",
  "text_evidence": "Textbook excerpt (Echidna ¶4): The echidna belongs to a group of mammals known as monotremes. They are the only mammals on Earth that lay eggs."
 },
 "g4-u2-w5-echidna-platypus-std-q003": {
  "excerpt": "Monotremes have lived on Earth longer than any other mammals. Several adaptations have helped them to thrive.",
  "text_evidence": "Textbook excerpt (Echidna ¶4): Monotremes have lived on Earth longer than any other mammals. Several adaptations have helped them to thrive."
 },
 "g4-u2-w5-echidna-platypus-std-q007": {
  "excerpt": "There are only two kinds of monotremes. One is the echidna, and the other is the platypus.",
  "text_evidence": "Textbook excerpt (Echidna ¶4): There are only two kinds of monotremes. One is the echidna, and the other is the platypus."
 },
 "g4-u2-w5-echidna-platypus-std-q008": {
  "excerpt": "Adaptations are changes that make a plant or animal better suited to an environment. A platypus's webbed feet make it an excellent swimmer.",
  "text_evidence": "Textbook excerpt (Platypus ¶10): Adaptations are changes that make a plant or animal better suited to an environment. A platypus's webbed feet make it an excellent swimmer."
 },
 "g4-u2-w5-echidna-platypus-std-q010": {
  "excerpt": "It serves as the platypus's sense organ when under the water. The bill has sensors that pick up electrical signals from prey.",
  "text_evidence": "Textbook excerpt (Platypus ¶11): It serves as the platypus's sense organ when under the water. The bill has sensors that pick up electrical signals from prey."
 },
 "g4-u3-w1-out-of-my-mind-l01-q002": {
  "excerpt": "Turns out Stephen Hawking has something called ALS, and he can't walk or talk, and he's probably the smartest man in the world, and everybody knows it! That is so cool.",
  "text_evidence": "Textbook excerpt (¶4): Turns out Stephen Hawking has something called ALS, and he can't walk or talk, and he's probably the smartest man in the world, and everybody knows it! That is so cool."
 },
 "g4-u3-w1-out-of-my-mind-l01-q005": {
  "excerpt": "He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy.",
  "text_evidence": "Textbook excerpt (¶36): He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy."
 },
 "g4-u3-w1-out-of-my-mind-l02-q001": {
  "excerpt": "It was like stringing the beads of a necklace together to make something really cool.",
  "text_evidence": "Textbook excerpt (¶25): It was like stringing the beads of a necklace together to make something really cool."
 },
 "g4-u3-w1-out-of-my-mind-l02-q002": {
  "excerpt": "She looked confused. I searched around for the right words to explain what I meant. I wanted her to understand that music was colorful when I heard it.",
  "text_evidence": "Textbook excerpt (¶32): She looked confused. I searched around for the right words to explain what I meant. I wanted her to understand that music was colorful when I heard it."
 },
 "g4-u3-w1-out-of-my-mind-l03-q003": {
  "excerpt": "He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy.",
  "text_evidence": "Textbook excerpt (¶36): He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy."
 },
 "g4-u3-w1-out-of-my-mind-l04-q005": {
  "excerpt": "She looked confused. I searched around for the right words to explain what I meant. I wanted her to understand that music was colorful when I heard it.",
  "text_evidence": "Textbook excerpt (¶32): She looked confused. I searched around for the right words to explain what I meant. I wanted her to understand that music was colorful when I heard it."
 },
 "g4-u3-w1-out-of-my-mind-l05-q001": {
  "excerpt": "He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. “Big old Nimbus up there—he's black and powerful and can blow all the other clouds out of the sky.",
  "text_evidence": "Textbook excerpt (¶36): He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. “Big old Nimbus up there—he's black and powerful and can blow all the other clouds out of the sky."
 },
 "g4-u3-w1-out-of-my-mind-l05-q002": {
  "excerpt": "I bet he gets really frustrated sometimes. Turns out Stephen Hawking has something called ALS, and he can't walk or talk.",
  "text_evidence": "Textbook excerpt (¶4): I bet he gets really frustrated sometimes. Turns out Stephen Hawking has something called ALS, and he can't walk or talk."
 },
 "g4-u3-w1-out-of-my-mind-l06-q003": {
  "excerpt": "She looked confused. I finally realized that even Mrs. V couldn't figure out everything in my head. We kept going. He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy.",
  "text_evidence": "Textbook excerpt (¶32): She looked confused. I finally realized that even Mrs. V couldn't figure out everything in my head. We kept going. He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy."
 },
 "g4-u3-w1-out-of-my-mind-l06-q004": {
  "excerpt": "I bet he gets really frustrated sometimes. Mrs. V took me outside in all kinds of weather. One day she actually let me sit outside in the rain. It was steaming hot, and I was sticky and irritable.",
  "text_evidence": "Textbook excerpt (¶34): I bet he gets really frustrated sometimes. Mrs. V took me outside in all kinds of weather. One day she actually let me sit outside in the rain. It was steaming hot, and I was sticky and irritable."
 },
 "g4-u3-w1-out-of-my-mind-l07-q002": {
  "excerpt": "She looked confused. I searched around for the right words to explain what I meant. “I don't follow you.” She scratched her head.",
  "text_evidence": "Textbook excerpt (¶9): She looked confused. I searched around for the right words to explain what I meant. “I don't follow you.” She scratched her head."
 },
 "g4-u3-w1-out-of-my-mind-l07-q003": {
  "excerpt": "It was steaming hot, and I was sticky and irritable. It must have been about ninety degrees outside. We were sitting on her porch, watching the storm clouds gather. She told me the names of all the clouds and made up stories about them.",
  "text_evidence": "Textbook excerpt (¶35): It was steaming hot, and I was sticky and irritable. It must have been about ninety degrees outside. We were sitting on her porch, watching the storm clouds gather. She told me the names of all the clouds and made up stories about them."
 },
 "g4-u3-w1-out-of-my-mind-l07-q004": {
  "excerpt": "He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. people didn't really expect the kids in H-5 to learn much anyway. It was driving me crazy!",
  "text_evidence": "Textbook excerpt (¶2): He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. people didn't really expect the kids in H-5 to learn much anyway. It was driving me crazy!"
 },
 "g4-u3-w1-out-of-my-mind-l07-q005": {
  "excerpt": "I bet he gets really frustrated sometimes. I knew a lot of words, but I couldn't read a book. I had a million thoughts in my head, but I couldn't share them with anybody.",
  "text_evidence": "Textbook excerpt (¶2): I bet he gets really frustrated sometimes. I knew a lot of words, but I couldn't read a book. I had a million thoughts in my head, but I couldn't share them with anybody."
 },
 "g4-u3-w1-out-of-my-mind-l08-q003": {
  "excerpt": "He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. So he gets mad and makes storms,” she told me.",
  "text_evidence": "Textbook excerpt (¶36): He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. So he gets mad and makes storms,” she told me."
 },
 "g4-u3-w1-out-of-my-mind-l09-q004": {
  "excerpt": "That is so cool. I bet he gets really frustrated sometimes. she would stretch out the cards on the floor, position me on a big pillow so I could reach them, and I'd push the cards into sentences with my fists.",
  "text_evidence": "Textbook excerpt (¶25): That is so cool. I bet he gets really frustrated sometimes. she would stretch out the cards on the floor, position me on a big pillow so I could reach them, and I'd push the cards into sentences with my fists."
 },
 "g4-u3-w1-out-of-my-mind-l10-q001": {
  "excerpt": "He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. “Big old Nimbus up there—he's black and powerful and can blow all the other clouds out of the sky.",
  "text_evidence": "Textbook excerpt (¶36): He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy. “Big old Nimbus up there—he's black and powerful and can blow all the other clouds out of the sky."
 },
 "g4-u3-w1-out-of-my-mind-std-q003": {
  "excerpt": "She looked confused. I finally realized that even Mrs. V couldn't figure out everything in my head. We kept going.",
  "text_evidence": "Textbook excerpt (¶32): She looked confused. I finally realized that even Mrs. V couldn't figure out everything in my head. We kept going."
 },
 "g4-u3-w1-out-of-my-mind-std-q006": {
  "excerpt": "I bet he gets really frustrated sometimes. people didn't really expect the kids in H-5 to learn much anyway. It was driving me crazy!",
  "text_evidence": "Textbook excerpt (¶2): I bet he gets really frustrated sometimes. people didn't really expect the kids in H-5 to learn much anyway. It was driving me crazy!"
 },
 "g4-u3-w1-out-of-my-mind-std-q010": {
  "excerpt": "He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy.",
  "text_evidence": "Textbook excerpt (¶36): He wants to marry Miss Cumulus Cloud, but she's too soft and pretty to be bothered with such a scary guy."
 },
 "g4-u3-w2-red-hair-in-japan-l02-q003": {
  "excerpt": "I have been walking around in a trance. Mostly, I feel sad to leave my friends. Sad to be the stranger in a new school.",
  "text_evidence": "Textbook excerpt (¶19): I have been walking around in a trance. Mostly, I feel sad to leave my friends. Sad to be the stranger in a new school."
 },
 "g4-u3-w2-red-hair-in-japan-l02-q005": {
  "excerpt": "I realized then that my unhappiness had subsided. They all leaned in, eyes wide.",
  "text_evidence": "Textbook excerpt (¶51): I realized then that my unhappiness had subsided. They all leaned in, eyes wide."
 },
 "g4-u3-w2-red-hair-in-japan-l03-q002": {
  "excerpt": "Of course, I know this is unrealistic because Dad approaches his work with strong dedication and adores the travel part of it. Like Dad has nothing at all to do with the decision.",
  "text_evidence": "Textbook excerpt (¶3): Of course, I know this is unrealistic because Dad approaches his work with strong dedication and adores the travel part of it. Like Dad has nothing at all to do with the decision."
 },
 "g4-u3-w2-red-hair-in-japan-l03-q004": {
  "excerpt": "Impulsively, I blurted out, 'I'm pretty nervous to be the new kid.' The students clapped and my face burned.",
  "text_evidence": "Textbook excerpt (¶41): Impulsively, I blurted out, 'I'm pretty nervous to be the new kid.' The students clapped and my face burned."
 },
 "g4-u3-w2-red-hair-in-japan-l03-q005": {
  "excerpt": "I realized then that my unhappiness had subsided. I also told them about clotted cream, a rich delicious spread that we ate with scones.",
  "text_evidence": "Textbook excerpt (¶51): I realized then that my unhappiness had subsided. I also told them about clotted cream, a rich delicious spread that we ate with scones."
 },
 "g4-u3-w2-red-hair-in-japan-l10-q002": {
  "excerpt": "Of course, I know this is unrealistic because Dad approaches his work with strong dedication and adores the travel part of it.",
  "text_evidence": "Textbook excerpt (¶3): Of course, I know this is unrealistic because Dad approaches his work with strong dedication and adores the travel part of it."
 },
 "g4-u3-w2-red-hair-in-japan-l10-q004": {
  "excerpt": "Impulsively, I blurted out, 'I'm pretty nervous to be the new kid.'",
  "text_evidence": "Textbook excerpt (¶40): Impulsively, I blurted out, 'I'm pretty nervous to be the new kid.'"
 },
 "g4-u3-w3-trombone-shorty-l06-q001": {
  "excerpt": "We call it gumbo, and that's what I wanted my music to sound like—different styles combined to create my own musical gumbo! you have to know how important it is to my hometown, my greatest inspiration",
  "text_evidence": "Textbook excerpt (paragraph 6): We call it gumbo, and that's what I wanted my music to sound like—different styles combined to create my own musical gumbo! you have to know how important it is to my hometown, my greatest inspiration"
 },
 "g4-u3-w3-trombone-shorty-l06-q004": {
  "excerpt": "And when the performance ends, I lead a parade of musicians around, just like I used to do in the streets of Tremé with my friends. the best and biggest music festival in town",
  "text_evidence": "Textbook excerpt (paragraph 24): And when the performance ends, I lead a parade of musicians around, just like I used to do in the streets of Tremé with my friends. the best and biggest music festival in town"
 },
 "g4-u3-w3-trombone-shorty-l06-q005": {
  "excerpt": "But before you can understand how much music means to me, you have to know how important it is to my hometown, my greatest inspiration. One day my mom surprised me with tickets to the New Orleans Jazz & Heritage Festival, the best and biggest music festival in town. when the performance ends, I lead a parade of musicians around",
  "text_evidence": "Textbook excerpt (paragraph 34): But before you can understand how much music means to me, you have to know how important it is to my hometown, my greatest inspiration. One day my mom surprised me with tickets to the New Orleans Jazz & Heritage Festival, the best and biggest music festival in town. when the performance ends, I lead a parade of musicians around"
 },
 "g4-u3-w3-trombone-shorty-std-q004": {
  "excerpt": "We call it gumbo, and that's what I wanted my music to sound like—different styles combined to create my own musical gumbo!",
  "text_evidence": "Textbook excerpt (paragraph 15): We call it gumbo, and that's what I wanted my music to sound like—different styles combined to create my own musical gumbo!"
 },
 "g4-u3-w4-weslandia-the-circuit-l07-q001": {
  "excerpt": "Wesley found it thrilling to open his land to chance, to invite the new and unknown. Fruit appeared, yellow at first, then blushing to magenta. Wesley picked one and sliced through the rind to the juicy purple center.",
  "text_evidence": "Textbook excerpt (W20): Wesley found it thrilling to open his land to chance, to invite the new and unknown. Fruit appeared, yellow at first, then blushing to magenta. Wesley picked one and sliced through the rind to the juicy purple center."
 },
 "g4-u3-w4-weslandia-the-circuit-l07-q002": {
  "excerpt": "Slowly I began to recover. I still felt dizzy when we took a break to eat lunch. It was past two o’clock and we sat underneath a large walnut tree that was on the side of the road.",
  "text_evidence": "Textbook excerpt (C19): Slowly I began to recover. I still felt dizzy when we took a break to eat lunch. It was past two o’clock and we sat underneath a large walnut tree that was on the side of the road."
 },
 "g4-u3-w4-weslandia-the-circuit-l07-q003": {
  "excerpt": "Instinctively, Roberto and I ran and hid in the vineyards. When the bus stopped in front of the school, I felt very nervous. I put my hands in my pant pockets and walked to the principal’s office.",
  "text_evidence": "Textbook excerpt (C26): Instinctively, Roberto and I ran and hid in the vineyards. When the bus stopped in front of the school, I felt very nervous. I put my hands in my pant pockets and walked to the principal’s office."
 },
 "g4-u3-w4-weslandia-the-circuit-l07-q005": {
  "excerpt": "“Of course he’s miserable,” moaned Wesley’s mother. His parents noted Wesley’s improved morale. “It’s the first time in years he’s looked happy,” said his mother.",
  "text_evidence": "Textbook excerpt (W33): “Of course he’s miserable,” moaned Wesley’s mother. His parents noted Wesley’s improved morale. “It’s the first time in years he’s looked happy,” said his mother."
 },
 "g4-u3-w4-weslandia-the-circuit-l09-q004": {
  "excerpt": "“Of course he’s miserable,” moaned Wesley’s mother. Following ancient tradition, Wesley’s fellow gardeners grew tomatoes, beans, Brussels sprouts, and nothing else. Wesley found it thrilling to open his land to chance, to invite the new and unknown.",
  "text_evidence": "Textbook excerpt (W16): “Of course he’s miserable,” moaned Wesley’s mother. Following ancient tradition, Wesley’s fellow gardeners grew tomatoes, beans, Brussels sprouts, and nothing else. Wesley found it thrilling to open his land to chance, to invite the new and unknown."
 },
 "g4-u3-w5-poetry-collection-l03-q004": {
  "excerpt": "Chase's round head bobbed, a buoy at sea.",
  "text_evidence": "Textbook excerpt: Chase's round head bobbed, a buoy at sea."
 },
 "g4-u3-w5-poetry-collection-l07-q004": {
  "excerpt": "Chase's round head bobbed, a buoy at sea.",
  "text_evidence": "Textbook excerpt: Chase's round head bobbed, a buoy at sea."
 },
 "g4-u3-w5-poetry-collection-l10-q004": {
  "excerpt": "Chase's round head bobbed, a buoy at sea.",
  "text_evidence": "Textbook excerpt: Chase's round head bobbed, a buoy at sea."
 },
 "g4-u4-w1-anansi-the-spider-l02-q001": {
  "excerpt": "Now, Anansi had a reputation for mooching, getting something from someone in a selfish way by begging. So Rabbit was not surprised when Anansi arrived just as the sun sank toward the horizon.",
  "text_evidence": "Textbook excerpt: Now, Anansi had a reputation for mooching, getting something from someone in a selfish way by begging. So Rabbit was not surprised when Anansi arrived just as the sun sank toward the horizon."
 },
 "g4-u4-w1-anansi-the-spider-l02-q003": {
  "excerpt": "\"Yams with honey and spice,\" Monkey said, replacing the lid. \"I wonder if you would care to join us,\" he said, a little frostily but keeping his composure.",
  "text_evidence": "Textbook excerpt: \"Yams with honey and spice,\" Monkey said, replacing the lid. \"I wonder if you would care to join us,\" he said, a little frostily but keeping his composure."
 },
 "g4-u4-w1-anansi-the-spider-l02-q005": {
  "excerpt": "\"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\"",
  "text_evidence": "Textbook excerpt: \"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\""
 },
 "g4-u4-w1-anansi-the-spider-l03-q001": {
  "excerpt": "Now, Anansi had a reputation for mooching, getting something from someone in a selfish way by begging.",
  "text_evidence": "Textbook excerpt: Now, Anansi had a reputation for mooching, getting something from someone in a selfish way by begging."
 },
 "g4-u4-w1-anansi-the-spider-l03-q003": {
  "excerpt": "\"I wonder if you would care to join us,\" he said, a little frostily but keeping his composure.",
  "text_evidence": "Textbook excerpt: \"I wonder if you would care to join us,\" he said, a little frostily but keeping his composure."
 },
 "g4-u4-w1-anansi-the-spider-l04-q004": {
  "excerpt": "His legs stretched and stretched until, to his astonishment, they had become very long and very skinny.",
  "text_evidence": "Textbook excerpt: His legs stretched and stretched until, to his astonishment, they had become very long and very skinny."
 },
 "g4-u4-w1-anansi-the-spider-l04-q005": {
  "excerpt": "\"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\" Anansi greedily finished eating the rest of the yams.",
  "text_evidence": "Textbook excerpt: \"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\" Anansi greedily finished eating the rest of the yams."
 },
 "g4-u4-w1-anansi-the-spider-l06-q001": {
  "excerpt": "Now, Anansi had a reputation for mooching, getting something from someone in a selfish way by begging. So Rabbit was not surprised when Anansi arrived just as the sun sank toward the horizon.",
  "text_evidence": "Textbook excerpt: Now, Anansi had a reputation for mooching, getting something from someone in a selfish way by begging. So Rabbit was not surprised when Anansi arrived just as the sun sank toward the horizon."
 },
 "g4-u4-w1-anansi-the-spider-l06-q002": {
  "excerpt": "But you must make a bargain. You must promise never to tell. Yet Anansi had no intention of keeping her secret.",
  "text_evidence": "Textbook excerpt: But you must make a bargain. You must promise never to tell. Yet Anansi had no intention of keeping her secret."
 },
 "g4-u4-w1-anansi-the-spider-l06-q005": {
  "excerpt": "\"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\" Anansi feigned disgust as he looked at Turtle's hands.",
  "text_evidence": "Textbook excerpt: \"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\" Anansi feigned disgust as he looked at Turtle's hands."
 },
 "g4-u4-w1-anansi-the-spider-l10-q002": {
  "excerpt": "But you must make a bargain. You must promise never to tell. “I promise, I promise, I promise,” the spider assured her. Yet Anansi had no intention of keeping her secret.",
  "text_evidence": "Textbook excerpt: But you must make a bargain. You must promise never to tell. “I promise, I promise, I promise,” the spider assured her. Yet Anansi had no intention of keeping her secret."
 },
 "g4-u4-w1-anansi-the-spider-std-q004": {
  "excerpt": "But you must make a bargain. You must promise never to tell. You must promise never to tell. Will you promise me?",
  "text_evidence": "Textbook excerpt: But you must make a bargain. You must promise never to tell. You must promise never to tell. Will you promise me?"
 },
 "g4-u4-w1-anansi-the-spider-std-q010": {
  "excerpt": "\"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\" While Turtle was gone, Anansi greedily finished eating the rest of the yams.",
  "text_evidence": "Textbook excerpt: \"Why, Turtle,\" Anansi fussed, \"it appears that you have deceived me. You haven't washed at all!\" While Turtle was gone, Anansi greedily finished eating the rest of the yams."
 },
 "g4-u4-w2-thunder-rose-l05-q001": {
  "excerpt": "Oh, this riled Rose so much, she became the only two-legged tempest to walk the western plains. Suddenly a rotating column of air came whirling and swirling around, picking up everything in its path. It sneaked up on Rose. “Whoa, there, now just hold on a minute,” Rose called out to the storm.",
  "text_evidence": "Textbook excerpt (p28): Oh, this riled Rose so much, she became the only two-legged tempest to walk the western plains. Suddenly a rotating column of air came whirling and swirling around, picking up everything in its path. It sneaked up on Rose. “Whoa, there, now just hold on a minute,” Rose called out to the storm."
 },
 "g4-u4-w2-thunder-rose-l10-q001": {
  "excerpt": "At the age of five, Rose did a commendable job of staking the fence without a bit of help. By the time she turned twelve, Rose had perfected her metal-bending practices. She formed delicately shaped alphabet letters to help the young ones learn to read.",
  "text_evidence": "Textbook excerpt (p14a): At the age of five, Rose did a commendable job of staking the fence without a bit of help. By the time she turned twelve, Rose had perfected her metal-bending practices. She formed delicately shaped alphabet letters to help the young ones learn to read."
 },
 "g4-u4-w3-la-culebra-l04-q003": {
  "excerpt": "CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return.",
  "text_evidence": "Textbook excerpt (deed77): CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return."
 },
 "g4-u4-w3-la-culebra-l07-q003": {
  "excerpt": "CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return.",
  "text_evidence": "Textbook excerpt (deed77): CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return."
 },
 "g4-u4-w3-la-culebra-l10-q001": {
  "excerpt": "ABUELA. Back then, los niños didn't ask for money in exchange for a favor. ABUELA. When the animales were able to talk with the children, los niños, the children were a lot smarter. And more sensitive.",
  "text_evidence": "Textbook excerpt (sens): ABUELA. Back then, los niños didn't ask for money in exchange for a favor. ABUELA. When the animales were able to talk with the children, los niños, the children were a lot smarter. And more sensitive."
 },
 "g4-u4-w3-la-culebra-l10-q003": {
  "excerpt": "CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return.",
  "text_evidence": "Textbook excerpt (deed77): CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return."
 },
 "g4-u4-w3-la-culebra-std-q008": {
  "excerpt": "CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return.",
  "text_evidence": "Textbook excerpt (deed77): CULEBRA. Sí, but remember the old proverb: If you do a good deed, in return something bad will happen to you! ABUELA. You should always do good deeds—but you should never expect something in return."
 },
 "g4-u4-w4-secret-of-the-winter-count-l02-q005": {
  "excerpt": "Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history. There has been no rain, and without rain, the berries do not grow. There is little food of any kind this year.",
  "text_evidence": "Textbook excerpt: Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history. There has been no rain, and without rain, the berries do not grow. There is little food of any kind this year."
 },
 "g4-u4-w4-secret-of-the-winter-count-l03-q004": {
  "excerpt": "Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history.",
  "text_evidence": "Textbook excerpt: Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history."
 },
 "g4-u4-w4-secret-of-the-winter-count-l09-q003": {
  "excerpt": "Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history. There has been no rain, and without rain, the berries do not grow. There is little food of any kind this year.",
  "text_evidence": "Textbook excerpt: Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history. There has been no rain, and without rain, the berries do not grow. There is little food of any kind this year."
 },
 "g4-u4-w4-secret-of-the-winter-count-l09-q004": {
  "excerpt": "Star Walker showed Emma and the children an animal hide covered with drawings in an intricate spiral pattern. This is called a Winter Count. Each of these pictures shows the most important event that happened to our tribe that year.",
  "text_evidence": "Textbook excerpt: Star Walker showed Emma and the children an animal hide covered with drawings in an intricate spiral pattern. This is called a Winter Count. Each of these pictures shows the most important event that happened to our tribe that year."
 },
 "g4-u4-w4-secret-of-the-winter-count-std-q006": {
  "excerpt": "Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history.",
  "text_evidence": "Textbook excerpt: Emma looked at the shriveled huckleberry bushes. Her father said that 1886 would be the worst drought in Montana's history."
 },
 "g4-u5-w1-planet-earth-l03-q002": {
  "excerpt": "Water on Earth circulates constantly through the water, or hydrologic, cycle. It gathers into clouds and falls back to the ground as precipitation, such as rain or snow. It collects in bodies of water or soaks into the soil.",
  "text_evidence": "Textbook excerpt (precip): Water on Earth circulates constantly through the water, or hydrologic, cycle. It gathers into clouds and falls back to the ground as precipitation, such as rain or snow. It collects in bodies of water or soaks into the soil."
 },
 "g4-u5-w1-planet-earth-l03-q003": {
  "excerpt": "Most areas have adopted these standard time zones. China crosses three standard time zones. But the country decided to have only one time zone.",
  "text_evidence": "Textbook excerpt (china): Most areas have adopted these standard time zones. China crosses three standard time zones. But the country decided to have only one time zone."
 },
 "g4-u5-w1-planet-earth-l09-q005": {
  "excerpt": "Islands such as the Hawaiian Islands were created as molten rock rose up from the mantle through the crust beneath the ocean. Sometimes this substance rises through the crust above. It surfaces as a volcanic eruption of molten rock.",
  "text_evidence": "Textbook excerpt (erupt): Islands such as the Hawaiian Islands were created as molten rock rose up from the mantle through the crust beneath the ocean. Sometimes this substance rises through the crust above. It surfaces as a volcanic eruption of molten rock."
 },
 "g4-u5-w1-planet-earth-l10-q003": {
  "excerpt": "Most areas have adopted these standard time zones. China crosses three standard time zones. But the country decided to have only one time zone.",
  "text_evidence": "Textbook excerpt (china): Most areas have adopted these standard time zones. China crosses three standard time zones. But the country decided to have only one time zone."
 },
 "g4-u5-w1-planet-earth-std-q002": {
  "excerpt": "Water on Earth circulates constantly through the water, or hydrologic, cycle. The movement of water is shown in blue arrows in this diagram.",
  "text_evidence": "Textbook excerpt (arrows): Water on Earth circulates constantly through the water, or hydrologic, cycle. The movement of water is shown in blue arrows in this diagram."
 },
 "g4-u5-w1-planet-earth-std-q007": {
  "excerpt": "Water on Earth circulates constantly through the water, or hydrologic, cycle. Liquid water on the planet's surface is heated by the sun and turns into a gas. This gas, called water vapor, rises into the atmosphere.",
  "text_evidence": "Textbook excerpt (vapor): Water on Earth circulates constantly through the water, or hydrologic, cycle. Liquid water on the planet's surface is heated by the sun and turns into a gas. This gas, called water vapor, rises into the atmosphere."
 },
 "g4-u5-w3-reduce-waste-l05-q001": {
  "excerpt": "Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. Greenhouse gases are created by burning fossil fuels.",
  "text_evidence": "Textbook excerpt: Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. Greenhouse gases are created by burning fossil fuels."
 },
 "g4-u5-w3-reduce-waste-l05-q004": {
  "excerpt": "Many families in the United States have saved money and energy by installing a power meter called a Kill-A-Watt. With this information, many people find it easier to keep track of how much energy they use.",
  "text_evidence": "Textbook excerpt: Many families in the United States have saved money and energy by installing a power meter called a Kill-A-Watt. With this information, many people find it easier to keep track of how much energy they use."
 },
 "g4-u5-w3-reduce-waste-l06-q001": {
  "excerpt": "Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. A carbon footprint is the measure of greenhouse gases produced by human activities.",
  "text_evidence": "Textbook excerpt: Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. A carbon footprint is the measure of greenhouse gases produced by human activities."
 },
 "g4-u5-w3-reduce-waste-l08-q001": {
  "excerpt": "Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. Greenhouse gases are created by burning fossil fuels.",
  "text_evidence": "Textbook excerpt: Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. Greenhouse gases are created by burning fossil fuels."
 },
 "g4-u5-w3-reduce-waste-l10-q001": {
  "excerpt": "Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. You can help the planet by reducing your carbon footprint.",
  "text_evidence": "Textbook excerpt: Many scientists believe that carbon emissions are more damaging to Earth than any other kind of pollution. You can help the planet by reducing your carbon footprint."
 },
 "g4-u5-w3-reduce-waste-l10-q002": {
  "excerpt": "Buying more items than you actually need can lead to excessive waste. Before making purchases, consider the waste the purchase will produce. Think Twice Before you buy any item, ask yourself whether you really need it.",
  "text_evidence": "Textbook excerpt: Buying more items than you actually need can lead to excessive waste. Before making purchases, consider the waste the purchase will produce. Think Twice Before you buy any item, ask yourself whether you really need it."
 },
 "g4-u5-w3-reduce-waste-l10-q004": {
  "excerpt": "Many families in the United States have saved money and energy by installing a power meter called a Kill-A-Watt. Wasted energy is one of the easiest problems to solve.",
  "text_evidence": "Textbook excerpt: Many families in the United States have saved money and energy by installing a power meter called a Kill-A-Watt. Wasted energy is one of the easiest problems to solve."
 },
 "g4-u5-w4-the-himalayas-l03-q015": {
  "excerpt": "Everest (1790-1866) led the survey of India from 1830 to 1843. A Spanish priest drew one of the first maps of the area in 1590. In 1852, British surveyors claimed that Peak XV was the highest peak in the world. It was later named Mt. Everest.",
  "text_evidence": "Textbook excerpt: Everest (1790-1866) led the survey of India from 1830 to 1843. A Spanish priest drew one of the first maps of the area in 1590. In 1852, British surveyors claimed that Peak XV was the highest peak in the world. It was later named Mt. Everest."
 },
 "g4-u5-w4-the-himalayas-l03-q018": {
  "excerpt": "People have cut down many of these trees, which has caused erosion. Tree roots are necessary for keeping soil in place on steep mountainsides.",
  "text_evidence": "Textbook excerpt: People have cut down many of these trees, which has caused erosion. Tree roots are necessary for keeping soil in place on steep mountainsides."
 },
 "g4-u5-w4-the-himalayas-l04-q016": {
  "excerpt": "The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate.",
  "text_evidence": "Textbook excerpt: The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate."
 },
 "g4-u5-w4-the-himalayas-l05-q020": {
  "excerpt": "Wide differences of altitude in the Himalayas create the many climates found there. Atop Mt. Everest the oxygen in the air is only one-third of that at sea level. It is difficult for plants, animals, and humans to live there.",
  "text_evidence": "Textbook excerpt: Wide differences of altitude in the Himalayas create the many climates found there. Atop Mt. Everest the oxygen in the air is only one-third of that at sea level. It is difficult for plants, animals, and humans to live there."
 },
 "g4-u5-w4-the-himalayas-l06-q014": {
  "excerpt": "The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate.",
  "text_evidence": "Textbook excerpt: The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate."
 },
 "g4-u5-w4-the-himalayas-l07-q006": {
  "excerpt": "People have cut down many of these trees, which has caused erosion. Tree roots are necessary for keeping soil in place on steep mountainsides.",
  "text_evidence": "Textbook excerpt: People have cut down many of these trees, which has caused erosion. Tree roots are necessary for keeping soil in place on steep mountainsides."
 },
 "g4-u5-w4-the-himalayas-l07-q007": {
  "excerpt": "The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate.",
  "text_evidence": "Textbook excerpt: The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate."
 },
 "g4-u5-w4-the-himalayas-l08-q011": {
  "excerpt": "Everest (1790-1866) led the survey of India from 1830 to 1843. A Spanish priest drew one of the first maps of the area in 1590. In 1852, British surveyors claimed that Peak XV was the highest peak in the world. It was later named Mt. Everest.",
  "text_evidence": "Textbook excerpt: Everest (1790-1866) led the survey of India from 1830 to 1843. A Spanish priest drew one of the first maps of the area in 1590. In 1852, British surveyors claimed that Peak XV was the highest peak in the world. It was later named Mt. Everest."
 },
 "g4-u5-w4-the-himalayas-l08-q012": {
  "excerpt": "The tree line in the Great Himalayas is about 16,000 feet (4,877 m). Trees will not grow above this level because of the high altitude and the cold. The Highest Peaks in the Great Himalayas are frozen worlds. Snow and ice stay on the ground year-round.",
  "text_evidence": "Textbook excerpt: The tree line in the Great Himalayas is about 16,000 feet (4,877 m). Trees will not grow above this level because of the high altitude and the cold. The Highest Peaks in the Great Himalayas are frozen worlds. Snow and ice stay on the ground year-round."
 },
 "g4-u5-w4-the-himalayas-l08-q015": {
  "excerpt": "The high Tibetan plateau lies to the north. The entire park is located above 9,700 feet (2,957 m).",
  "text_evidence": "Textbook excerpt: The high Tibetan plateau lies to the north. The entire park is located above 9,700 feet (2,957 m)."
 },
 "g4-u5-w4-the-himalayas-l08-q020": {
  "excerpt": "Pine, oak, and poplar trees grow in the Lesser Himalayas. People have cut down many of these trees, which has caused erosion. As the Himalayas rise, other forces are working to wear them down. Over millions of years, gigantic glaciers slowly carve large valleys through the high mountains.",
  "text_evidence": "Textbook excerpt: Pine, oak, and poplar trees grow in the Lesser Himalayas. People have cut down many of these trees, which has caused erosion. As the Himalayas rise, other forces are working to wear them down. Over millions of years, gigantic glaciers slowly carve large valleys through the high mountains."
 },
 "g4-u5-w4-the-himalayas-l09-q010": {
  "excerpt": "The tree line in the Great Himalayas is about 16,000 feet (4,877 m). Trees will not grow above this level because of the high altitude and the cold. The entire park is located above 9,700 feet (2,957 m).",
  "text_evidence": "Textbook excerpt: The tree line in the Great Himalayas is about 16,000 feet (4,877 m). Trees will not grow above this level because of the high altitude and the cold. The entire park is located above 9,700 feet (2,957 m)."
 },
 "g4-u5-w4-the-himalayas-l09-q015": {
  "excerpt": "Everest (1790-1866) led the survey of India from 1830 to 1843. Today aircraft and satellites make exact maps possible.",
  "text_evidence": "Textbook excerpt: Everest (1790-1866) led the survey of India from 1830 to 1843. Today aircraft and satellites make exact maps possible."
 },
 "g4-u5-w4-the-himalayas-l09-q017": {
  "excerpt": "India's and Nepal's great plains lie south of the range. The high Tibetan plateau lies to the north. The Himalayas affect the climate of central Asia by blocking cold weather from the north and humid weather from the south.",
  "text_evidence": "Textbook excerpt: India's and Nepal's great plains lie south of the range. The high Tibetan plateau lies to the north. The Himalayas affect the climate of central Asia by blocking cold weather from the north and humid weather from the south."
 },
 "g4-u5-w4-the-himalayas-l10-q012": {
  "excerpt": "Pine, oak, and poplar trees grow in the Lesser Himalayas. People have cut down many of these trees, which has caused erosion. As the Himalayas rise, other forces are working to wear them down. Over millions of years, gigantic glaciers slowly carve large valleys through the high mountains.",
  "text_evidence": "Textbook excerpt: Pine, oak, and poplar trees grow in the Lesser Himalayas. People have cut down many of these trees, which has caused erosion. As the Himalayas rise, other forces are working to wear them down. Over millions of years, gigantic glaciers slowly carve large valleys through the high mountains."
 },
 "g4-u5-w4-the-himalayas-l10-q022": {
  "excerpt": "Wide differences of altitude in the Himalayas create the many climates found there. The altitudes and climates in the Himalayas support many types of plant life. Rainfall, temperatures, and oxygen all affect the species of trees and plants that live in the mountains and in the valleys.",
  "text_evidence": "Textbook excerpt: Wide differences of altitude in the Himalayas create the many climates found there. The altitudes and climates in the Himalayas support many types of plant life. Rainfall, temperatures, and oxygen all affect the species of trees and plants that live in the mountains and in the valleys."
 },
 "g4-u5-w4-the-himalayas-l10-q023": {
  "excerpt": "Everest (1790-1866) led the survey of India from 1830 to 1843. One early challenge to exploring the Himalayas was mapping its many high, snow-covered peaks.",
  "text_evidence": "Textbook excerpt: Everest (1790-1866) led the survey of India from 1830 to 1843. One early challenge to exploring the Himalayas was mapping its many high, snow-covered peaks."
 },
 "g4-u5-w4-the-himalayas-std-q001": {
  "excerpt": "The tree line in the Great Himalayas is about 16,000 feet (4,877 m). Trees will not grow above this level because of the high altitude and the cold. The Himalayan mountain range includes the highest peaks in the world. Fourteen of the peaks rise more than 26,247 feet (8,000 m) above sea level.",
  "text_evidence": "Textbook excerpt: The tree line in the Great Himalayas is about 16,000 feet (4,877 m). Trees will not grow above this level because of the high altitude and the cold. The Himalayan mountain range includes the highest peaks in the world. Fourteen of the peaks rise more than 26,247 feet (8,000 m) above sea level."
 },
 "g4-u5-w4-the-himalayas-std-q023": {
  "excerpt": "People have cut down many of these trees, which has caused erosion. Tree roots are necessary for keeping soil in place on steep mountainsides.",
  "text_evidence": "Textbook excerpt: People have cut down many of these trees, which has caused erosion. Tree roots are necessary for keeping soil in place on steep mountainsides."
 },
 "g4-u5-w4-the-himalayas-std-q040": {
  "excerpt": "The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate.",
  "text_evidence": "Textbook excerpt: The high Tibetan plateau lies to the north. The yak is a Tibetan ox that lives on high plateaus and in the mountains. It likes the cold, dry climate."
 },
 "g4-u5-w5-trashing-paradise-l02-q002": {
  "excerpt": "Burning plastic releases toxic chemicals called dioxins into the air. These toxins are linked to illnesses such as cancer, birth defects, and breathing disorders in both wildlife and people.",
  "text_evidence": "Textbook excerpt: Burning plastic releases toxic chemicals called dioxins into the air. These toxins are linked to illnesses such as cancer, birth defects, and breathing disorders in both wildlife and people."
 },
 "g4-u5-w5-trashing-paradise-l02-q004": {
  "excerpt": "This video helped the Wijsens become known internationally as founders of a global activism initiative. In 2013, these sisters launched a successful campaign to propose and pass a law banning plastic bags on Bali.",
  "text_evidence": "Textbook excerpt: This video helped the Wijsens become known internationally as founders of a global activism initiative. In 2013, these sisters launched a successful campaign to propose and pass a law banning plastic bags on Bali."
 },
 "g4-u5-w5-trashing-paradise-l02-q005": {
  "excerpt": "Now picture another version of Bali. This one is marred by trash. Waste is piled high on roadsides.",
  "text_evidence": "Textbook excerpt: Now picture another version of Bali. This one is marred by trash. Waste is piled high on roadsides."
 },
 "g4-u5-w5-trashing-paradise-l02-q006": {
  "excerpt": "It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Store clerks were putting even the smallest purchase—say, a pack of chewing gum—into its own plastic bag.",
  "text_evidence": "Textbook excerpt: It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Store clerks were putting even the smallest purchase—say, a pack of chewing gum—into its own plastic bag."
 },
 "g4-u5-w5-trashing-paradise-l03-q002": {
  "excerpt": "Bali's governor, Made Mangku Pastika, called the issue a 'natural phenomenon.' He blamed the rains and the tides for the repeated cycle of trash washing out and back in again.",
  "text_evidence": "Textbook excerpt: Bali's governor, Made Mangku Pastika, called the issue a 'natural phenomenon.' He blamed the rains and the tides for the repeated cycle of trash washing out and back in again."
 },
 "g4-u5-w5-trashing-paradise-l03-q003": {
  "excerpt": "This video helped the Wijsens become known internationally as founders of a global activism initiative. Melati and Isabel Wijsen asked themselves how they could make a positive impact on the world.",
  "text_evidence": "Textbook excerpt: This video helped the Wijsens become known internationally as founders of a global activism initiative. Melati and Isabel Wijsen asked themselves how they could make a positive impact on the world."
 },
 "g4-u5-w5-trashing-paradise-l03-q004": {
  "excerpt": "Now picture another version of Bali. This one is marred by trash. The smell of garbage replaces the scent of flowers.",
  "text_evidence": "Textbook excerpt: Now picture another version of Bali. This one is marred by trash. The smell of garbage replaces the scent of flowers."
 },
 "g4-u5-w5-trashing-paradise-l03-q005": {
  "excerpt": "It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. They gave out net bags and bags made of recycled newspaper and other organic materials to replace plastic.",
  "text_evidence": "Textbook excerpt: It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. They gave out net bags and bags made of recycled newspaper and other organic materials to replace plastic."
 },
 "g4-u5-w5-trashing-paradise-l04-q001": {
  "excerpt": "Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” He blamed the rains and the tides for the repeated cycle of trash washing out and back in again, but he didn’t address the problem of where the trash came from in the first place.",
  "text_evidence": "Textbook excerpt: Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” He blamed the rains and the tides for the repeated cycle of trash washing out and back in again, but he didn’t address the problem of where the trash came from in the first place."
 },
 "g4-u5-w5-trashing-paradise-l04-q003": {
  "excerpt": "Now picture another version of Bali. This one is marred by trash.",
  "text_evidence": "Textbook excerpt: Now picture another version of Bali. This one is marred by trash."
 },
 "g4-u5-w5-trashing-paradise-l04-q005": {
  "excerpt": "Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. Then they change the chemicals through reactions with other chemicals.",
  "text_evidence": "Textbook excerpt: Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. Then they change the chemicals through reactions with other chemicals."
 },
 "g4-u5-w5-trashing-paradise-l05-q004": {
  "excerpt": "Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. That’s how they make polyurethane and other types of plastic.",
  "text_evidence": "Textbook excerpt: Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. That’s how they make polyurethane and other types of plastic."
 },
 "g4-u5-w5-trashing-paradise-l06-q001": {
  "excerpt": "Now picture another version of Bali. This one is marred by trash. Garbage, particularly in the form of plastic waste, is turning this onetime paradise into an environmental nightmare.",
  "text_evidence": "Textbook excerpt: Now picture another version of Bali. This one is marred by trash. Garbage, particularly in the form of plastic waste, is turning this onetime paradise into an environmental nightmare."
 },
 "g4-u5-w5-trashing-paradise-l06-q005": {
  "excerpt": "Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” Understandably, he didn’t want to point the finger of blame at tourists, or hotels, or restaurants, or any one group.",
  "text_evidence": "Textbook excerpt: Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” Understandably, he didn’t want to point the finger of blame at tourists, or hotels, or restaurants, or any one group."
 },
 "g4-u5-w5-trashing-paradise-l07-q001": {
  "excerpt": "It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Store clerks were putting even the smallest purchase—say, a pack of chewing gum—into its own plastic bag.",
  "text_evidence": "Textbook excerpt: It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Store clerks were putting even the smallest purchase—say, a pack of chewing gum—into its own plastic bag."
 },
 "g4-u5-w5-trashing-paradise-l07-q002": {
  "excerpt": "Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. Then they change the chemicals through reactions with other chemicals.",
  "text_evidence": "Textbook excerpt: Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. Then they change the chemicals through reactions with other chemicals."
 },
 "g4-u5-w5-trashing-paradise-l07-q003": {
  "excerpt": "Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water. These toxins are linked to illnesses such as cancer, birth defects, and breathing disorders in both wildlife and people.",
  "text_evidence": "Textbook excerpt: Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water. These toxins are linked to illnesses such as cancer, birth defects, and breathing disorders in both wildlife and people."
 },
 "g4-u5-w5-trashing-paradise-l07-q004": {
  "excerpt": "Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” but he didn’t address the problem of where the trash came from in the first place",
  "text_evidence": "Textbook excerpt: Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” but he didn’t address the problem of where the trash came from in the first place"
 },
 "g4-u5-w5-trashing-paradise-l07-q005": {
  "excerpt": "This video helped the Wijsens become known internationally as founders of a global activism initiative. They identified a problem and proposed a solution.",
  "text_evidence": "Textbook excerpt: This video helped the Wijsens become known internationally as founders of a global activism initiative. They identified a problem and proposed a solution."
 },
 "g4-u5-w5-trashing-paradise-l07-q006": {
  "excerpt": "Now picture another version of Bali. This one is marred by trash. Waste is piled high on roadsides.",
  "text_evidence": "Textbook excerpt: Now picture another version of Bali. This one is marred by trash. Waste is piled high on roadsides."
 },
 "g4-u5-w5-trashing-paradise-l08-q001": {
  "excerpt": "Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. To make plastic bags, polyurethane is formed into pellets.",
  "text_evidence": "Textbook excerpt: Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. To make plastic bags, polyurethane is formed into pellets."
 },
 "g4-u5-w5-trashing-paradise-l08-q002": {
  "excerpt": "Burning plastic releases toxic chemicals called dioxins into the air. To put it mildly, that’s not a safe solution.",
  "text_evidence": "Textbook excerpt: Burning plastic releases toxic chemicals called dioxins into the air. To put it mildly, that’s not a safe solution."
 },
 "g4-u5-w5-trashing-paradise-l08-q006": {
  "excerpt": "It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. This policy has proved very effective in getting people to bring their own cloth or recycled bags when they shop.",
  "text_evidence": "Textbook excerpt: It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. This policy has proved very effective in getting people to bring their own cloth or recycled bags when they shop."
 },
 "g4-u5-w5-trashing-paradise-l09-q001": {
  "excerpt": "Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water.",
  "text_evidence": "Textbook excerpt: Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water."
 },
 "g4-u5-w5-trashing-paradise-l09-q002": {
  "excerpt": "Bali's governor, Made Mangku Pastika, called the issue a 'natural phenomenon.' He blamed the rains and the tides for the repeated cycle of trash washing out and back in again.",
  "text_evidence": "Textbook excerpt: Bali's governor, Made Mangku Pastika, called the issue a 'natural phenomenon.' He blamed the rains and the tides for the repeated cycle of trash washing out and back in again."
 },
 "g4-u5-w5-trashing-paradise-l09-q003": {
  "excerpt": "This video helped the Wijsens become known internationally as founders of a global activism initiative. In 2013, these sisters launched a successful campaign to propose and pass a law banning plastic bags on Bali.",
  "text_evidence": "Textbook excerpt: This video helped the Wijsens become known internationally as founders of a global activism initiative. In 2013, these sisters launched a successful campaign to propose and pass a law banning plastic bags on Bali."
 },
 "g4-u5-w5-trashing-paradise-l09-q004": {
  "excerpt": "Now picture another version of Bali. This one is marred by trash. Unfortunately, this is the reality of Bali today.",
  "text_evidence": "Textbook excerpt: Now picture another version of Bali. This one is marred by trash. Unfortunately, this is the reality of Bali today."
 },
 "g4-u5-w5-trashing-paradise-l10-q001": {
  "excerpt": "Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” During Bali’s rainy season, much of the island’s trash washes out to sea.",
  "text_evidence": "Textbook excerpt: Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” During Bali’s rainy season, much of the island’s trash washes out to sea."
 },
 "g4-u5-w5-trashing-paradise-l10-q002": {
  "excerpt": "This video helped the Wijsens become known internationally as founders of a global activism initiative. They created petitions and developed educational presentations to raise awareness. They spoke at markets and festivals. They held beach cleanup events.",
  "text_evidence": "Textbook excerpt: This video helped the Wijsens become known internationally as founders of a global activism initiative. They created petitions and developed educational presentations to raise awareness. They spoke at markets and festivals. They held beach cleanup events."
 },
 "g4-u5-w5-trashing-paradise-l10-q003": {
  "excerpt": "Now picture another version of Bali. This one is marred by trash. Gigantic aqua waves curl offshore.",
  "text_evidence": "Textbook excerpt: Now picture another version of Bali. This one is marred by trash. Gigantic aqua waves curl offshore."
 },
 "g4-u5-w5-trashing-paradise-l10-q004": {
  "excerpt": "Then convenience came to Bali. It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Every choice and every change, small or large—from refusing a plastic drinking straw to building a new waste-treatment facility—can help make Bali a cleaner place to visit and to live.",
  "text_evidence": "Textbook excerpt: Then convenience came to Bali. It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Every choice and every change, small or large—from refusing a plastic drinking straw to building a new waste-treatment facility—can help make Bali a cleaner place to visit and to live."
 },
 "g4-u5-w5-trashing-paradise-l10-q006": {
  "excerpt": "Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water. These toxins are linked to illnesses such as cancer, birth defects, and breathing disorders in both wildlife and people.",
  "text_evidence": "Textbook excerpt: Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water. These toxins are linked to illnesses such as cancer, birth defects, and breathing disorders in both wildlife and people."
 },
 "g4-u5-w5-trashing-paradise-std-q002": {
  "excerpt": "Then convenience came to Bali. It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Soon everyone was drinking from plastic bottles.",
  "text_evidence": "Textbook excerpt: Then convenience came to Bali. It came in the form of disposable plastic containers, plastic bags, and other nonbiodegradable products. Soon everyone was drinking from plastic bottles."
 },
 "g4-u5-w5-trashing-paradise-std-q005": {
  "excerpt": "Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” However, to bring about change, everyone on the island had to become aware of the problem.",
  "text_evidence": "Textbook excerpt: Bali’s governor, Made Mangku Pastika, called the issue a “natural phenomenon.” However, to bring about change, everyone on the island had to become aware of the problem."
 },
 "g4-u5-w5-trashing-paradise-std-q007": {
  "excerpt": "Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water.",
  "text_evidence": "Textbook excerpt: Burning plastic releases toxic chemicals called dioxins into the air, which carries them short or long distances to contaminate both land and water."
 },
 "g4-u5-w5-trashing-paradise-std-q009": {
  "excerpt": "This video helped the Wijsens become known internationally as founders of a global activism initiative. “Don’t ever let anyone tell you that you’re too young,” Melati tells others who want to make a difference with their actions.",
  "text_evidence": "Textbook excerpt: This video helped the Wijsens become known internationally as founders of a global activism initiative. “Don’t ever let anyone tell you that you’re too young,” Melati tells others who want to make a difference with their actions."
 },
 "g4-u5-w5-trashing-paradise-std-q012": {
  "excerpt": "Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. To make plastic bags, polyurethane is formed into pellets. Then the pellets are melted into a thin film.",
  "text_evidence": "Textbook excerpt: Plastic is made from chemicals. Scientists take the chemicals from crude oil found deep inside the ground. To make plastic bags, polyurethane is formed into pellets. Then the pellets are melted into a thin film."
 }
};
  const selections = window.READING_SELECTIONS_DATA?.selections || [];
  selections.forEach((selection) => {
    const sets = [...(selection.assessment_levels || []).map((l) => l.questions || []), selection.standardized_test?.questions || []];
    sets.forEach((questions) => questions.forEach((question) => {
      const revision = revisions[question.item_id];
      if (revision) Object.assign(question, revision);
    }));
  });
})();
