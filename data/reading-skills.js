(function () {
  const levelBands = [
    "Very Simple / Concrete",
    "Simple / Literal",
    "Developing / Guided",
    "Developing / Mixed",
    "Strategic / Evidence",
    "Strategic / Multi-Step",
    "Advanced / Analysis",
    "Advanced / Synthesis",
    "Mastery / Evaluation",
    "Mastery / Transfer",
  ];

  const skills = [
    { slug: "main-idea", code: "MI", title: "Main Idea and Supporting Details", description: "Find central ideas and the details that support them." },
    { slug: "story-elements", code: "SE", title: "Story Elements", description: "Identify characters, setting, problem, events, and resolution." },
    { slug: "text-features", code: "TF", title: "Text Features", description: "Use headings, captions, charts, maps, sidebars, and diagrams." },
    { slug: "point-of-view", code: "PV", title: "Point of View", description: "Identify who is telling the text and how perspective shapes meaning." },
    { slug: "authors-purpose", code: "AP", title: "Author's Purpose", description: "Decide whether an author informs, explains, persuades, or entertains." },
    { slug: "characterization", code: "CH", title: "Characterization", description: "Analyze traits, motivations, actions, dialogue, and change." },
    { slug: "theme", code: "TH", title: "Theme", description: "Infer the lesson or message and support it with evidence." },
    { slug: "compare-texts", code: "CT", title: "Compare Texts", description: "Compare topics, events, points of view, structure, and evidence." },
    { slug: "cause-effect", code: "CE", title: "Cause and Effect", description: "Connect reasons, events, outcomes, and signal words." },
    { slug: "vocabulary-context", code: "VC", title: "Vocabulary in Context", description: "Use context clues to understand words and phrases." },
  ];

  const names = ["Mia", "Leo", "Ava", "Noah", "Sofia", "Eli", "Maya", "Owen", "Lina", "Mateo", "Nora", "Jonah", "Iris", "Caleb", "Tessa", "Amir", "Ruby", "Miles", "Zara", "Theo"];
  const settings = ["school garden", "river trail", "library makerspace", "science room", "neighborhood park", "history museum", "coastal pier", "community center", "mountain camp", "city greenhouse", "market square", "desert overlook", "robotics lab", "wetland boardwalk", "old theater"];
  const topics = [
    ["bees", "pollinate flowers", "help gardens grow", "carry pollen from plant to plant", "need safe places to nest"],
    ["rain barrels", "save water", "collect water from roofs", "help people water plants", "reduce waste during dry weeks"],
    ["school gardens", "teach responsibility", "give students real work", "provide fresh herbs", "bring classes outdoors"],
    ["library cards", "open doors to learning", "let readers borrow books", "help families find resources", "support quiet research"],
    ["recycled paper", "protects resources", "uses old paper again", "saves trees and energy", "keeps useful material out of trash"],
    ["weather stations", "track changing weather", "measure wind and rainfall", "help people plan safely", "turn observations into data"],
    ["walking clubs", "build healthy habits", "bring neighbors together", "make exercise simple", "help people notice their town"],
    ["school murals", "share community stories", "use color and symbols", "honor local history", "make blank walls meaningful"],
    ["compost bins", "turn scraps into soil", "break down fruit peels", "feed garden plants", "reduce food waste"],
    ["solar ovens", "use sunlight for heat", "warm food without fuel", "teach energy science", "work best on bright days"],
    ["butterfly gardens", "support insects", "offer nectar and leaves", "give butterflies shelter", "make habitats healthier"],
    ["bike lanes", "make travel safer", "separate riders from cars", "encourage short trips", "help streets feel organized"],
    ["class newspapers", "share student voices", "report events clearly", "include interviews", "keep families informed"],
    ["field notebooks", "record observations", "hold sketches and dates", "help scientists compare details", "make learning visible"],
    ["community maps", "show important places", "use symbols and labels", "guide visitors", "help people understand distance"],
    ["seed libraries", "share plant seeds", "let families grow food", "protect local plants", "encourage careful planting"],
    ["river cleanups", "protect waterways", "remove litter from banks", "keep animals safer", "teach care for shared places"],
    ["night skies", "reveal patterns", "show stars and planets", "help observers track changes", "connect science and wonder"],
    ["sound waves", "carry vibrations", "move through air", "explain music and speech", "help engineers design tools"],
    ["animal shelters", "care for pets", "provide food and safety", "help animals find homes", "depend on volunteers"],
  ];
  const traits = [
    ["patient", "waited carefully and tried again"],
    ["curious", "asked questions and searched for clues"],
    ["responsible", "kept a promise even when it was hard"],
    ["brave", "acted even though the moment felt scary"],
    ["thoughtful", "noticed what someone else needed"],
    ["persistent", "kept working after the first plan failed"],
    ["honest", "told the truth and accepted the result"],
    ["creative", "found a new way to solve the problem"],
    ["generous", "shared time and materials with others"],
    ["observant", "noticed small details that others missed"],
  ];
  const goals = ["finish a class project", "help a neighbor", "solve a small mystery", "prepare for a presentation", "protect a shared space", "repair a useful tool", "welcome a new student", "organize a team plan", "learn a difficult skill", "make a fair decision"];
  const problems = ["the first plan did not work", "the group ran out of time", "important notes were missing", "a storm changed the schedule", "two classmates disagreed", "the materials were hard to find", "the instructions seemed confusing", "a mistake changed the result", "the path was blocked", "the audience had many questions"];
  const actions = ["made a careful list", "asked for evidence", "listened before speaking", "tested a new idea", "divided the job into steps", "checked the facts again", "invited others to help", "used a map and notes", "changed the plan calmly", "explained the reason clearly"];
  const results = ["the group finished with confidence", "the problem became easier to understand", "everyone knew what to do next", "the project improved because of the effort", "the team learned from the challenge", "the space was safer and cleaner", "the presentation made sense", "the class noticed the careful work", "the solution helped more than one person", "the final choice felt fair"];
  const targetWords = [
    ["fragile", "easily broken", "The fragile shell cracked when it fell."],
    ["abundant", "more than enough", "After the rain, abundant flowers filled the garden."],
    ["drowsy", "sleepy", "The drowsy child blinked during the quiet story."],
    ["rapid", "very fast", "The rapid river moved around the rocks."],
    ["inspect", "look at closely", "The students inspect each leaf with a hand lens."],
    ["reluctant", "not eager", "Jonah felt reluctant to speak first."],
    ["accurate", "correct and exact", "An accurate map shows the trail clearly."],
    ["sturdy", "strong and well built", "The sturdy bridge held the heavy cart."],
    ["scarce", "hard to find", "Water became scarce during the dry month."],
    ["predict", "tell what may happen", "Scientists predict tomorrow's weather from data."],
    ["vivid", "clear and bright", "The vivid painting seemed full of sunlight."],
    ["hesitate", "pause before acting", "Maya did not hesitate when her friend needed help."],
  ];

  function pick(list, seed) {
    return list[Math.abs(seed) % list.length];
  }

  function slugify(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function displayTopic(value) {
    return String(value).replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  function sentence(value) {
    const text = String(value || "").trim();
    return /[.!?]$/.test(text) ? text : `${text}.`;
  }

  function choiceText(value) {
    const text = String(value || "").trim();
    return text.replace(/^([("'[]?)([a-z])/, (_, opening, firstLetter) => `${opening}${firstLetter.toUpperCase()}`);
  }

  function makeTitle(context, skill, grade, level, passageNo) {
    const openings = ["A Closer Look at", "The Day of", "Learning from", "A Guide to", "The Mystery of", "The Plan for", "A Question About", "The Change in", "Inside", "The Story of"];
    const ending = grade === 3 ? "" : grade === 4 ? " in Action" : " and Its Wider Meaning";
    return `${pick(openings, context.seed + skill.code.length)} ${displayTopic(context.topicName)}${ending} ${level}.${passageNo}`;
  }

  function buildContext(grade, skillIndex, level, passageNo) {
    const seed = grade * 1000 + skillIndex * 113 + level * 17 + passageNo * 7;
    const topic = pick(topics, seed);
    const trait = pick(traits, seed + 3);
    return {
      seed,
      grade,
      level,
      passageNo,
      name: pick(names, seed + 1),
      otherName: pick(names, seed + 9),
      setting: pick(settings, seed + 2),
      topicName: topic[0],
      topicAction: topic[1],
      topicReason: topic[2],
      detailOne: topic[3],
      detailTwo: topic[4],
      trait: trait[0],
      traitEvidence: trait[1],
      goal: pick(goals, seed + 4),
      problem: pick(problems, seed + 5),
      action: pick(actions, seed + 6),
      result: pick(results, seed + 8),
      word: pick(targetWords, seed + 10),
    };
  }

  function byGrade(grade, easy, middle, hard) {
    return grade === 3 ? easy : grade === 4 ? middle : hard;
  }

  function topicFact(context, phrase) {
    return `${context.topicName} ${phrase}`;
  }

  function topicSentence(context, phrase) {
    const text = topicFact(context, phrase);
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function topicMainIdea(context) {
    return `The excerpt explains the importance of ${context.topicName}: ${topicFact(context, context.topicAction)}.`;
  }

  function rotateChoices(correct, distractors, seed) {
    const correctText = choiceText(correct);
    const all = [correctText, ...distractors.map(choiceText).filter((choice) => choice !== correctText)].slice(0, 4);
    while (all.length < 4) all.push("This answer is not supported by the excerpt");
    const letters = ["A", "B", "C", "D"];
    const correctIndex = Math.abs(seed) % 4;
    const ordered = [];
    let distractorIndex = 1;
    for (let index = 0; index < 4; index += 1) {
      ordered[index] = index === correctIndex ? correctText : all[distractorIndex++];
    }
    return {
      choices: letters.reduce((acc, letter, index) => {
        acc[letter] = ordered[index];
        return acc;
      }, {}),
      correct_choice: letters[correctIndex],
    };
  }

  function buildQuestion(baseId, number, focus, stem, correct, distractors, rationale, evidence, excerpt, seed) {
    const rotated = rotateChoices(correct, distractors, seed + number);
    const excerptText = choiceText(excerpt || evidence || "");
    const evidenceText = choiceText(evidence || excerptText);
    const question = {
      item_id: `${baseId}-q${String(number).padStart(2, "0")}`,
      question_no: number,
      type: "multiple_choice",
      focus,
      stem: sentence(stem).replace(/\.$/, "?"),
      excerpt: excerptText,
      choices: rotated.choices,
      correct_choice: rotated.correct_choice,
      rationale,
      text_evidence: evidenceText,
    };
    question.read_aloud = `${question.stem} A. ${question.choices.A} B. ${question.choices.B} C. ${question.choices.C} D. ${question.choices.D}`;
    return question;
  }

  function mainIdeaPassage(context, title) {
    const mainIdea = topicMainIdea(context);
    const text = byGrade(
      context.grade,
      `${title}. The excerpt explains ${context.topicName}. ${topicSentence(context, context.detailOne)}. ${topicSentence(context, context.detailTwo)}. These facts show the importance of ${context.topicName}.`,
      `${title}. The excerpt explains how ${context.topicName} can strengthen a community. ${topicSentence(context, context.detailOne)}, and ${topicFact(context, context.detailTwo)}. When readers put these details together, they understand the central idea.`,
      `${title}. ${displayTopic(context.topicName)} may seem ordinary at first, but the excerpt shows its importance. Because ${topicFact(context, context.detailOne)} and ${topicFact(context, context.detailTwo)}, the details support a clear central idea. ${mainIdea}`
    );
    return {
      genre: "Informational",
      text,
      excerpt: `${topicSentence(context, context.detailOne)} and ${topicFact(context, context.detailTwo)}.`,
      questions: [
        ["main_idea", `In "${title}", which sentence best states the main idea`, mainIdea, [`The excerpt gives unrelated facts about ${context.topicName}.`, `The topic is only mentioned in the title.`, `The excerpt says students should avoid ${context.topicName}.`], `The whole excerpt explains the importance of ${context.topicName}.`, text],
        ["supporting_detail", `Which detail from "${title}" best supports the main idea`, `${topicSentence(context, context.detailOne)}.`, [`The topic appears only at night.`, `The topic is not connected to the excerpt.`, `The title is longer than the passage.`], "The correct detail directly supports what the excerpt is mostly about.", `${topicSentence(context, context.detailOne)}.`],
        ["summary", `What is the best short summary of "${title}"`, mainIdea, [`A person loses something important.`, `A story character changes schools.`, `A chart lists unrelated facts.`], "A good summary tells the central idea without extra details.", text],
        ["irrelevant_detail", `Which sentence would least support the main idea of "${title}"`, `The clouds looked like gray ribbons at sunset.`, [`${topicSentence(context, context.detailOne)}.`, `${topicSentence(context, context.detailTwo)}.`, `${topicSentence(context, context.topicReason)}.`], "The sentence about clouds does not explain the main idea.", "The excerpt focuses on one topic and its useful details."],
        ["details_connection", `How do the two details in "${title}" work together`, `They explain the importance of ${context.topicName}.`, [`They prove the topic is imaginary.`, `They show that the title is a question.`, `They describe a problem with no solution.`], "Both details support the same central idea.", context.excerpt],
      ],
    };
  }

  function storyElementsPassage(context, title) {
    const text = byGrade(
      context.grade,
      `${title}. ${context.name} was at the ${context.setting}. ${context.name} wanted to ${context.goal}, but ${context.problem}. ${context.name} ${context.action}. In the end, ${context.result}.`,
      `${title}. At the ${context.setting}, ${context.name} hoped to ${context.goal}. The plan became difficult when ${context.problem}. After thinking carefully, ${context.name} ${context.action}, and ${context.result}.`,
      `${title}. While working at the ${context.setting}, ${context.name} hoped to ${context.goal}. A complication arose when ${context.problem}. Rather than quit, ${context.name} ${context.action}; as a result, ${context.result}.`
    );
    return {
      genre: "Realistic Fiction",
      text,
      excerpt: `${context.name} wanted to ${context.goal}, but ${context.problem}.`,
      questions: [
        ["character", `Who is the main character in "${title}"`, context.name, [context.otherName, "the narrator's teacher", "an unnamed visitor"], "The story follows this character's goal and actions.", context.name],
        ["setting", `Where does most of "${title}" take place`, `at the ${context.setting}`, [`beside a distant ocean`, `inside a moving train`, `on a snowy mountain road`], "The setting is directly stated in the excerpt.", `at the ${context.setting}`],
        ["problem", `What problem does ${context.name} face in "${title}"`, context.problem, [`the title is missing`, `there is no setting`, `${context.otherName} tells a joke`], "The problem is the challenge that interrupts the character's goal.", context.excerpt],
        ["event", `Which event helps move the plot toward a solution in "${title}"`, `${context.name} ${context.action}.`, [`${context.name} ignores every clue.`, `${context.name} leaves before trying.`, `${context.otherName} changes the subject.`], "This event shows action that leads toward the ending.", `${context.name} ${context.action}.`],
        ["resolution", `What is the resolution of "${title}"`, context.result, [`the problem becomes impossible`, `the setting disappears`, `${context.name} forgets the goal`], "The resolution is what happens at the end of the story.", context.result],
      ],
    };
  }

  function textFeaturesPassage(context, title) {
    const text = byGrade(
      context.grade,
      `Heading: ${title}. Caption: A photo shows ${context.topicName} at the ${context.setting}. Chart: Three details explain how ${topicFact(context, context.topicAction)}. Sidebar: Try noticing how ${topicFact(context, context.detailOne)}.`,
      `Heading: ${title}. Subheading: Why This Topic Matters. Caption: A photo shows ${context.topicName} at the ${context.setting}. Chart: The chart lists how ${topicFact(context, context.detailOne)} and how ${topicFact(context, context.detailTwo)}. Sidebar: A short note explains the importance of ${context.topicName}.`,
      `Heading: ${title}. Subheading: Evidence from a Community Example. Caption: The photograph shows ${context.topicName} being used at the ${context.setting}. Chart: The chart organizes evidence about how ${topicFact(context, context.detailOne)} and how ${topicFact(context, context.detailTwo)}. Sidebar: The sidebar explains the importance of ${context.topicName}.`
    );
    return {
      genre: "Informational Text with Features",
      text,
      excerpt: `Caption: A photo shows ${context.topicName} at the ${context.setting}.`,
      questions: [
        ["heading", `In "${title}", which text feature names the topic`, "the heading", ["the page number", "the glossary entry", "the author's note"], "A heading tells readers what a section is about.", `Heading: ${title}.`],
        ["caption", `How does the caption in "${title}" help the reader`, `It explains what the photo shows.`, [`It gives the ending of a story.`, `It lists every chapter title.`, `It replaces all the evidence.`], "A caption gives information about an image.", context.excerpt],
        ["chart", `Why is a chart useful in "${title}"`, `It organizes details so readers can compare them.`, [`It hides the most important facts.`, `It changes the genre to poetry.`, `It tells readers to stop reading.`], "Charts arrange information clearly.", "Chart: The chart lists details."],
        ["sidebar", `What information belongs in the sidebar for "${title}"`, `a short note about the importance of ${context.topicName}`, [`a new character's dialogue`, `a mystery ending with no facts`, `a list of unrelated jokes`], "A sidebar gives extra information connected to the topic.", `Sidebar: A short note explains the importance of ${context.topicName}.`],
        ["feature_choice", `Which feature would best help a reader locate facts quickly in "${title}"`, "the chart", ["the dedication", "the copyright line", "the back cover"], "A chart helps readers scan organized information.", "Chart: Three details explain the topic."],
      ],
    };
  }

  function pointOfViewPassage(context, title) {
    const firstPerson = (context.seed + context.level) % 2 === 0;
    const text = firstPerson
      ? `${title}. I stood in the ${context.setting} and studied the problem. I wanted to ${context.goal}, but ${context.problem}. When I ${context.action}, I finally understood what to do next.`
      : `${title}. ${context.name} stood in the ${context.setting} and studied the problem. ${context.name} wanted to ${context.goal}, but ${context.problem}. When ${context.name} ${context.action}, the next step became clear.`;
    const point = firstPerson ? "first-person point of view" : "third-person point of view";
    const clue = firstPerson ? "I stood in the setting" : `${context.name} stood in the setting`;
    return {
      genre: "Narrative",
      text,
      excerpt: firstPerson ? "I stood in the setting and studied the problem." : `${context.name} stood in the setting and studied the problem.`,
      questions: [
        ["identify_pov", `What point of view is used in "${title}"`, point, [firstPerson ? "third-person point of view" : "first-person point of view", "second-person directions", "a recipe format"], "The pronouns and narrator clues show the point of view.", clue],
        ["pov_clue", `Which clue from "${title}" best shows the point of view`, clue, [`The title has three words.`, `The setting is outdoors.`, `The problem is solved quickly.`], "The clue identifies who is telling the events.", clue],
        ["feeling", `How does the narrator or character seem in "${title}"`, "focused on solving the problem", ["uninterested in the problem", "angry at every reader", "unable to notice the setting"], "The character studies the problem and takes action.", "studied the problem"],
        ["perspective_effect", `What does the point of view help readers understand in "${title}"`, "how the problem feels to the person involved", ["the exact publication date", "why the title is printed first", "how many pages the book has"], "Point of view shapes what readers know and feel.", text],
        ["alternate_view", `How might ${context.otherName} tell the event in "${title}" differently`, `${context.otherName} might notice a different part of the problem.`, [`${context.otherName} would use the same exact thoughts.`, `${context.otherName} could not describe the setting.`, `${context.otherName} would remove all events.`], "A different narrator may focus on different details.", context.excerpt],
      ],
    };
  }

  function authorsPurposePassage(context, title) {
    const purposes = [
      ["inform", `The excerpt gives facts about ${context.topicName}. It explains that ${topicFact(context, context.detailOne)} and ${topicFact(context, context.detailTwo)}. Readers learn that ${topicFact(context, context.topicAction)}.`, `to inform readers about ${context.topicName}`],
      ["persuade", `${displayTopic(context.topicName)} should receive more attention in our community. Support can help because ${topicFact(context, context.topicReason)}. Everyone should learn how ${topicFact(context, context.topicAction)}.`, `to persuade readers to support ${context.topicName}`],
      ["entertain", `${context.name} called the ${context.topicName} "tiny champions" and laughed when one seemed to bow. The moment at the ${context.setting} made everyone smile.`, `to entertain readers with a light moment about ${context.topicName}`],
      ["explain", `To understand ${context.topicName}, follow the steps. First, notice how ${topicFact(context, context.detailOne)}. Next, observe how ${topicFact(context, context.detailTwo)}. These steps explain how ${topicFact(context, context.topicAction)}.`, `to explain the importance of ${context.topicName}`],
    ];
    const purpose = pick(purposes, context.seed);
    return {
      genre: "Mixed Purpose",
      text: `${title}. ${purpose[1]}`,
      excerpt: purpose[1],
      questions: [
        ["purpose", `What is the author's main purpose in "${title}"`, purpose[2], [`to list characters in a play`, `to hide the topic from readers`, `to describe an unrelated dream`], "The author's details and language show the purpose.", purpose[1]],
        ["purpose_evidence", `Which detail from "${title}" best supports the author's purpose`, `Readers learn that ${topicFact(context, context.topicAction)}.`, [`The page is printed in black ink.`, `The title comes before the paragraph.`, `A character refuses to read.`], "This detail connects directly to what the author wants readers to understand.", `${topicFact(context, context.topicAction)}.`],
        ["audience", `Who would most likely benefit from reading "${title}"`, `readers learning about ${context.topicName}`, [`readers searching for a recipe only`, `readers who want no information`, `readers studying a different language`], "The excerpt focuses on this topic for interested readers.", context.topicName],
        ["tone", `Which word best describes the author's tone in "${title}"`, purpose[0] === "persuade" ? "encouraging" : purpose[0] === "entertain" ? "playful" : "clear", ["careless", "secretive", "angry"], "The tone matches the author's purpose and word choice.", purpose[1]],
        ["added_detail", `Which added sentence would best support the same purpose in "${title}"`, `${topicSentence(context, context.topicReason)}.`, [`The moon is made of silver paper.`, `No one should use evidence.`, `The character forgot the title.`], "The added sentence stays focused on the same purpose.", `${topicSentence(context, context.topicReason)}.`],
      ],
    };
  }

  function characterizationPassage(context, title) {
    const text = `${title}. ${context.name} wanted to ${context.goal} at the ${context.setting}. When ${context.problem}, ${context.name} did not give up. Instead, ${context.name} ${context.traitEvidence} and ${context.action}. By the end, ${context.result}.`;
    return {
      genre: "Realistic Fiction",
      text,
      excerpt: `${context.name} ${context.traitEvidence} and ${context.action}.`,
      questions: [
        ["trait", `Which trait best describes ${context.name} in "${title}"`, context.trait, ["careless", "selfish", "unfair"], "The character's actions reveal this trait.", context.traitEvidence],
        ["trait_evidence", `Which detail from "${title}" best supports that ${context.name} is ${context.trait}`, `${context.name} ${context.traitEvidence}.`, [`${context.name} ignores the problem.`, `${context.name} refuses to listen.`, `${context.name} hides every clue.`], "This action directly shows the character trait.", context.excerpt],
        ["motivation", `What most likely motivates ${context.name} in "${title}"`, `wanting to ${context.goal}`, [`wanting to avoid every responsibility`, `wanting the setting to disappear`, `wanting to confuse the group`], "The goal explains why the character acts.", `wanted to ${context.goal}`],
        ["change", `How does ${context.name} respond after the problem appears in "${title}"`, `${context.name} takes helpful action.`, [`${context.name} quits immediately.`, `${context.name} blames the title.`, `${context.name} forgets the goal.`], "The response shows what the character does after conflict begins.", `${context.name} ${context.action}.`],
        ["dialogue_action", `What do ${context.name}'s actions help readers understand in "${title}"`, `${context.name}'s character is shown through behavior.`, [`The setting has no role in the story.`, `The passage is mainly a chart.`, `The author gives no clues.`], "Readers learn about characters by noticing what they do.", context.excerpt],
      ],
    };
  }

  function themePassage(context, title) {
    const lessons = [
      "careful teamwork can solve difficult problems",
      "small acts of honesty build trust",
      "patience can lead to a better result",
      "learning from mistakes helps people grow",
      "kindness can change a hard moment",
      "responsibility matters even when no one is watching",
    ];
    const lesson = pick(lessons, context.seed);
    const text = `${title}. ${context.name} and ${context.otherName} hoped to ${context.goal}. When ${context.problem}, they almost stopped. Then ${context.name} ${context.action}, and ${context.otherName} helped. By the end, ${context.result}, showing that ${lesson}.`;
    return {
      genre: "Literary Fiction",
      text,
      excerpt: `By the end, ${context.result}, showing that ${lesson}.`,
      questions: [
        ["theme", `Which theme is best supported by "${title}"`, lesson, [`winning is the only thing that matters`, `people should never ask for help`, `problems always solve themselves`], "The events point to this lesson.", context.excerpt],
        ["theme_evidence", `Which event from "${title}" best supports the theme`, `${context.name} ${context.action}, and ${context.otherName} helped.`, [`The title appears before the story.`, `The setting has a short name.`, `A detail is unrelated to the problem.`], "This event shows the lesson through action.", `${context.name} ${context.action}`],
        ["ending", `How does the ending of "${title}" develop the theme`, `It shows the result of the characters' choices.`, [`It removes the conflict without explanation.`, `It changes the passage into a list.`, `It says the lesson is unimportant.`], "The ending shows what the characters learn or prove.", context.excerpt],
        ["message", `What message can readers take from "${title}"`, lesson, [`never listen to a partner`, `avoid learning from challenges`, `choose the easiest answer without evidence`], "A theme is a message that can apply beyond one story.", lesson],
        ["application", `Which situation best matches the theme of "${title}"`, `A student fixes a mistake by asking for help and trying again.`, [`A team quits before reading directions.`, `A friend hides the truth from everyone.`, `A reader ignores all evidence.`], "This situation shows the same lesson in a new setting.", lesson],
      ],
    };
  }

  function compareTextsPassage(context, title) {
    const textA = `Text A: ${topicFact(context, context.detailOne)}. The author focuses on facts and explains how ${topicFact(context, context.topicAction)}.`;
    const textB = `Text B: ${context.name} visits the ${context.setting} and notices how ${context.topicName} ${context.detailTwo}. The author tells the topic through a personal experience.`;
    return {
      genre: "Paired Texts",
      text: `${title}. ${textA} ${textB}`,
      excerpt: `${textA} ${textB}`,
      questions: [
        ["compare_alike", `How are Text A and Text B in "${title}" alike`, `Both texts are about ${context.topicName}.`, [`Both texts are poems with rhyme.`, `Both texts avoid the topic.`, `Both texts are recipes.`], "Both texts share the same topic.", context.topicName],
        ["compare_difference", `How are the two texts in "${title}" different`, `Text A gives facts, while Text B uses a personal experience.`, [`Text A has no topic, while Text B has no details.`, `Both texts use the same narrator and events.`, `Text B is only a chart of numbers.`], "The structures and approaches are different.", `${textA} ${textB}`],
        ["text_a_detail", `Which detail appears in Text A of "${title}"`, `${context.topicName} ${context.detailOne}.`, [`${context.name} visits the ${context.setting}.`, `${context.otherName} solves a mystery.`, `The narrator loses a notebook.`], "This detail is stated in Text A.", textA],
        ["text_b_detail", `Which detail appears in Text B of "${title}"`, `${context.name} visits the ${context.setting}.`, [`The author lists only facts.`, `The topic disappears from the text.`, `A chart compares three planets.`], "This detail is stated in Text B.", textB],
        ["synthesis", `What idea do both texts in "${title}" support`, `Both texts show the importance of ${context.topicName}.`, [`The topic is not useful.`, `Only stories can teach information.`, `Facts and experiences cannot connect.`], "Both texts support a shared understanding of the topic.", context.excerpt],
      ],
    };
  }

  function causeEffectPassage(context, title) {
    const text = `${title}. Because ${topicFact(context, context.detailOne)}, people at the ${context.setting} noticed a change. As a result, people ${context.action}. This caused ${context.result}. Finally, everyone understood the importance of ${context.topicName}: ${topicFact(context, context.topicReason)}.`;
    return {
      genre: "Informational",
      text,
      excerpt: `Because ${context.topicName} ${context.detailOne}, people noticed a change.`,
      questions: [
        ["cause", `What caused people to notice a change in "${title}"`, `${context.topicName} ${context.detailOne}`, [`the title was short`, `the passage had four choices`, `the setting was never named`], "A cause tells why something happened.", context.excerpt],
        ["effect", `What happened as a result in "${title}"`, `people ${context.action}`, [`people ignored the evidence`, `the topic disappeared`, `the author stopped mid-sentence`], "An effect is what happens because of a cause.", `As a result, people ${context.action}.`],
        ["signal_word", `Which phrase signals cause and effect in "${title}"`, "As a result", ["For example", "In the title", "Dear reader"], "The phrase connects an event to its outcome.", "As a result"],
        ["chain", `Which effect came near the end of "${title}"`, context.result, [`the first sentence named the topic`, `the title introduced the passage`, `a choice listed a distractor`], "The later effect is stated after another event happens.", context.result],
        ["prediction", `What would most likely happen if the first cause in "${title}" changed`, `The final result might also change.`, [`Nothing in the passage could change.`, `The text would become a poem.`, `The evidence would no longer matter.`], "Changing a cause can change the effects that follow.", context.excerpt],
      ],
    };
  }

  function vocabularyPassage(context, title) {
    const word = context.word;
    const text = `${title}. At the ${context.setting}, ${context.name} had to ${context.goal}. The task felt ${word[0]}, so ${context.name} used context clues. The sentence "${word[2]}" helped the class understand that ${word[0]} means ${word[1]}.`;
    return {
      genre: "Informational Narrative",
      text,
      excerpt: word[2],
      questions: [
        ["word_meaning", `In "${title}", what does "${word[0]}" most likely mean`, word[1], ["very noisy", "not connected", "made of metal"], "The surrounding sentence gives clues to the word's meaning.", word[2]],
        ["context_clue", `Which clue best helps readers understand "${word[0]}" in "${title}"`, word[2], [`The passage has a title.`, `The reader turns a page.`, `The setting is named first.`], "The sentence around the word gives its meaning.", word[2]],
        ["synonym", `Which word or phrase is closest in meaning to "${word[0]}" as used in "${title}"`, word[1], ["the opposite idea", "a place on a map", "a type of punctuation"], "A synonym has a similar meaning.", word[1]],
        ["usage", `Which sentence uses "${word[0]}" in the same way as "${title}"`, word[2], [`The ${word[0]} sang a funny song.`, `We put the ${word[0]} in a lunch box.`, `The road turned ${word[0]} after midnight.`], "The correct sentence uses the word with the same meaning.", word[2]],
        ["word_choice", `Why does the author include the word "${word[0]}" in "${title}"`, `It gives a precise description for readers.`, [`It hides the meaning of the passage.`, `It proves the title is wrong.`, `It makes every detail unrelated.`], "Strong word choice makes meaning more exact.", word[0]],
      ],
    };
  }

  const passageBuilders = {
    "main-idea": mainIdeaPassage,
    "story-elements": storyElementsPassage,
    "text-features": textFeaturesPassage,
    "point-of-view": pointOfViewPassage,
    "authors-purpose": authorsPurposePassage,
    "characterization": characterizationPassage,
    "theme": themePassage,
    "compare-texts": compareTextsPassage,
    "cause-effect": causeEffectPassage,
    "vocabulary-context": vocabularyPassage,
  };

  function buildPassage(grade, skill, skillIndex, level, passageNo) {
    const context = buildContext(grade, skillIndex, level, passageNo);
    const title = makeTitle(context, skill, grade, level, passageNo);
    const built = passageBuilders[skill.slug](context, title);
    const passageId = `g${grade}-${skill.slug}-l${String(level).padStart(2, "0")}-p${String(passageNo).padStart(2, "0")}`;
    return {
      passage_id: passageId,
      source_id: `original-${passageId}`,
      grade,
      skill: skill.title,
      topic: skill.title,
      level,
      title,
      genre: built.genre,
      passage_text: built.text,
      passage_read_aloud: built.text,
      questions: built.questions.map((parts, index) => {
        const evidence = parts[5] || "";
        const questionExcerpt = parts[6] || (String(evidence).length > 0 && String(evidence).length <= 220 ? evidence : built.excerpt);
        return buildQuestion(
          passageId,
          index + 1,
          parts[0],
          parts[1],
          parts[2],
          parts[3],
          parts[4],
          evidence,
          questionExcerpt,
          context.seed + index
        );
      }),
    };
  }

  function buildSkillPackage(grade, skill, skillIndex) {
    const units = levelBands.map((levelName, index) => {
      const level = index + 1;
      const passages = [1, 2, 3, 4, 5].map((passageNo) => buildPassage(grade, skill, skillIndex, level, passageNo));
      return {
        schema_version: "1.0",
        unit_id: `g${grade}-${skill.slug}-level-${level}`,
        grade,
        skill: skill.title,
        topic: skill.title,
        level,
        level_name: levelName,
        item_count: passages.reduce((sum, passage) => sum + passage.questions.length, 0),
        passage_count: passages.length,
        status: "app_ready_original",
        notes: `Original Grade ${grade} ${skill.title} practice for Level ${level}.`,
        passages,
      };
    });
    return {
      schema_version: "1.0",
      package_id: `grade${grade}-${skill.slug}-all-levels`,
      skill_id: `g${grade}-${skill.slug}`,
      grade,
      skill: skill.title,
      topic: skill.title,
      code: skill.code,
      description: skill.description,
      level_count: units.length,
      passage_count: units.reduce((sum, unit) => sum + unit.passage_count, 0),
      item_count: units.reduce((sum, unit) => sum + unit.item_count, 0),
      status: "app_ready_original",
      units,
    };
  }

  const generatedSkills = [];
  [3, 4, 5].forEach((grade) => {
    skills.forEach((skill, index) => generatedSkills.push(buildSkillPackage(grade, skill, index)));
  });

  window.READING_SKILLS_DATA = {
    schema_version: "1.0",
    package_id: "passagepath-reading-skills-grades-3-5",
    grade_count: 3,
    skill_count: generatedSkills.length,
    levels_per_skill: 10,
    questions_per_level: 25,
    item_count: generatedSkills.reduce((sum, skill) => sum + skill.item_count, 0),
    status: "app_ready_original",
    skills: generatedSkills,
  };
})();
