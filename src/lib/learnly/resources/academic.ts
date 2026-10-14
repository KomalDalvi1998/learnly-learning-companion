import type { Seed } from "./early";
const math = (title: string, skill: string, prompts: string[], answers: string[]): Seed => ({
  title,
  type: "Worksheet",
  subject: "Math",
  skill,
  page: {
    title: title.toUpperCase(),
    instruction: "Solve each problem. Show your working in the spaces.",
    kind: "math",
    prompts,
    answers,
  },
});
const reading = (title: string, passage: string, prompts: string[], answers: string[]): Seed => ({
  title,
  type: "Story activity",
  subject: "Language",
  skill: "Reading and inference",
  page: {
    title: title.toUpperCase(),
    instruction: "Read the passage. Answer using evidence from the text.",
    kind: "reading",
    passage,
    prompts,
    answers,
  },
});
const science = (title: string, passage: string, prompts: string[]): Seed => ({
  title,
  type: "Science activity",
  subject: "Science",
  skill: "Observation and reasoning",
  page: {
    title: title.toUpperCase(),
    instruction: "Use the information to record and explain your ideas.",
    kind: "science",
    passage,
    prompts,
  },
});
const project = (title: string, prompts: string[]): Seed => ({
  title,
  type: "Project sheet",
  subject: "Life Skills",
  skill: "Planning and research",
  page: {
    title: title.toUpperCase(),
    instruction: "Complete each section using specific evidence and examples.",
    kind: "project",
    prompts,
  },
});
const language = (older: boolean): Seed[] => [
  {
    title: older ? "हिन्दी: वाक्य और अर्थ" : "हिन्दी: अक्षर और शब्द",
    type: "Worksheet",
    subject: "Language",
    skill: "Hindi reading and writing",
    language: "Hindi",
    page: {
      title: older ? "वाक्य और अर्थ" : "अक्षर और शब्द",
      instruction: "पढ़ो और लिखो।",
      kind: "reading",
      passage: older
        ? "रीना बगीचे में गई। उसने एक पौधा लगाया। वह रोज़ पौधे को पानी देती है।"
        : "कमल। जल। फल। घर।",
      prompts: older
        ? ["रीना कहाँ गई?", "उसने क्या लगाया?", "वह रोज़ क्या करती है?"]
        : ["कमल शब्द लिखो।", "जल शब्द लिखो।", "फल का चित्र बनाओ।"],
      answers: older ? ["बगीचे में।", "एक पौधा।", "पौधे को पानी देती है।"] : ["कमल", "जल", "चित्र"],
    },
  },
  {
    title: older ? "संस्कृत: सरलवाक्यानि" : "संस्कृत: वर्णाः शब्दाः",
    type: "Worksheet",
    subject: "Language",
    skill: "Sanskrit script and vocabulary",
    language: "Sanskrit",
    page: {
      title: older ? "सरलवाक्यानि" : "वर्णाः शब्दाः",
      instruction: "पठ। लिख।",
      kind: "reading",
      passage: older
        ? "बालकः पठति। बालिका लिखति। पुष्पं विकसति।"
        : "अ आ इ ई उ ऊ। पुष्पम्। फलम्। जलम्।",
      prompts: older
        ? ["बालकः — पठति / लिखति", "बालिका — लिखति / विकसति", "पुष्पम् — विकसति / पठति"]
        : ["अ आ इ ई लिख।", "पुष्पम् लिख।", "फलम् लिख।"],
      answers: older ? ["पठति", "लिखति", "विकसति"] : ["अ आ इ ई", "पुष्पम्", "फलम्"],
    },
  },
];
export const academicSeeds: Record<string, Seed[]> = {
  "5-8": [
    math(
      "Everyday Number Stories",
      "Addition and subtraction",
      [
        "Mira has 8 apples and gives away 3. How many remain?",
        "There are 7 birds. 6 more arrive. How many now?",
        "Find the missing number: 9 + ___ = 15",
      ],
      ["5", "13", "6"],
    ),
    {
      title: "Letter and Word Workshop",
      type: "Tracing sheet",
      subject: "Language",
      skill: "Handwriting and spelling",
      page: {
        title: "LETTER AND WORD WORKSHOP",
        instruction: "Trace the letters. Write a word starting with each.",
        kind: "tracing",
        trace: ["A", "B", "C"],
      },
    },
    reading(
      "The Lost Seed",
      "Asha found a seed beside the gate. She planted it in a pot and watered it. After seven days, a green shoot appeared. She moved the pot into sunlight.",
      [
        "Where did Asha find the seed?",
        "What appeared after seven days?",
        "Why did she move the pot?",
      ],
      ["Beside the gate", "A green shoot", "Plants need light to grow"],
    ),
    math(
      "Number Patterns",
      "Skip counting",
      ["2, 4, 6, ___, ___", "5, 10, 15, ___, ___", "18, 16, 14, ___, ___"],
      ["8, 10", "20, 25", "12, 10"],
    ),
    {
      title: "Parts of a Plant",
      type: "Science activity",
      subject: "Science",
      skill: "Plant structure",
      page: {
        title: "PARTS OF A PLANT",
        instruction: "Label the picture: roots, stem, leaf, flower. Explain what roots do.",
        kind: "diagram",
        pictures: ["flower"],
        prompts: ["Top: ______", "Side: ______", "Middle: ______", "Bottom: ______"],
        answers: ["flower", "leaf", "stem", "roots"],
      },
    },
    science(
      "Shadow Watch",
      "Place a toy in sunlight with an adult. Draw its shadow now and one hour later. Never look directly at the sun.",
      ["Draw the first shadow", "Draw the later shadow", "What changed?"],
    ),
    project("My Story Map", [
      "Who is the main character?",
      "Where does the story happen?",
      "What problem happens? How is it solved?",
    ]),
    ...language(false),
  ],
  "8-10": [
    math(
      "Multiplication Market",
      "Multiplication and division",
      [
        "6 bags contain 8 oranges each. How many oranges?",
        "72 pencils are shared equally among 9 learners. How many each?",
        "A pack costs 12 units. What do 7 packs cost?",
      ],
      ["48", "8", "84"],
    ),
    math(
      "Fraction Kitchen",
      "Fractions",
      [
        "A pizza has 8 equal slices. You eat 3. What fraction remains?",
        "Which is larger: 1/2 or 1/4? Explain.",
        "Find 1/3 of 24.",
      ],
      ["5/8", "1/2 because halves are larger than quarters", "8"],
    ),
    reading(
      "The Library Vote",
      "The class had 40 tokens for new books. Non-fiction books cost 8 tokens each and story books cost 5. Ravi suggested buying only stories. Leela wanted a mixture so readers could investigate as well as imagine.",
      [
        "What constraint must the class consider?",
        "Compare Ravi’s and Leela’s suggestions.",
        "Propose a purchase within the budget.",
      ],
      [
        "40 tokens",
        "Ravi: stories only; Leela: varied reading",
        "For example 3 non-fiction and 3 stories: 39 tokens",
      ],
    ),
    {
      title: "Grammar Detective",
      type: "Worksheet",
      subject: "Language",
      skill: "Grammar",
      page: {
        title: "GRAMMAR DETECTIVE",
        instruction: "Edit the sentences and explain your choices.",
        kind: "reading",
        prompts: [
          "Rewrite: the birds sings in the tree",
          "Underline the adjective: The tiny seed grew.",
          "Write the past tense: We walk to school.",
        ],
        answers: ["The birds sing in the tree.", "tiny", "We walked to school."],
      },
    },
    science(
      "Temperature Table",
      "Water temperature: minute 0: 60°C; minute 5: 48°C; minute 10: 40°C; minute 15: 35°C. Use the supplied data; do not handle hot water.",
      [
        "Create a time–temperature table",
        "What is the largest temperature drop?",
        "Predict the temperature at minute 20 and explain.",
      ],
    ),
    {
      title: "Map My Neighbourhood",
      type: "Project sheet",
      subject: "Science",
      skill: "Mapping",
      page: {
        title: "MAP MY NEIGHBOURHOOD",
        instruction:
          "Draw a map with north, a key, and three landmarks. Use an imaginary place if preferred.",
        kind: "drawing",
        prompts: ["Map and compass arrow", "Map key and route description"],
      },
    },
    project("A Better Bird Feeder", [
      "What would make a feeder safe and useful?",
      "Draw a design and label materials.",
      "How will you test and improve it?",
    ]),
    ...language(true),
  ],
  "10-12": [
    math(
      "Ratio Recipe Lab",
      "Ratios",
      [
        "Flour:sugar is 3:2. If flour is 450 g, find sugar.",
        "A map scale is 1 cm:5 km. Find the distance for 7.5 cm.",
        "Share 84 in the ratio 3:4.",
      ],
      ["300 g", "37.5 km", "36 and 48"],
    ),
    math(
      "Decimals and Discounts",
      "Percentages",
      [
        "A 240-unit jacket has a 15% discount. Find the sale price.",
        "Calculate 3.75 + 2.086.",
        "Express 0.625 as a fraction in simplest form.",
      ],
      ["204", "5.836", "5/8"],
    ),
    reading(
      "The River Decision",
      "A town planned to pave a riverside path. The council argued it would improve access. A survey of 120 residents found that 78 supported the plan, but a biologist noted that paving could reduce rainwater absorption. No flood study had been completed.",
      [
        "What evidence supports the proposal?",
        "What evidence is missing?",
        "Write a balanced recommendation.",
      ],
      [
        "78 of 120 support it; improved access",
        "Flood impact and absorption data",
        "Accept reasoned responses considering both access and environment",
      ],
    ),
    science(
      "Seed Trial Data",
      "Tray A received light: 8 of 10 seeds sprouted. Tray B was dark: 7 of 10 sprouted. Both had equal water and temperature.",
      [
        "Calculate the sprouting percentages.",
        "Can you conclude light is required for sprouting?",
        "Suggest a stronger trial.",
      ],
    ),
    {
      title: "Food Web Connections",
      type: "Science activity",
      subject: "Science",
      skill: "Ecosystems",
      page: {
        title: "FOOD WEB CONNECTIONS",
        instruction:
          "Draw arrows showing energy transfer: grass → rabbit → fox; grass → grasshopper → bird.",
        kind: "diagram",
        pictures: ["bird"],
        prompts: [
          "Draw and label the complete web",
          "Predict what fewer grasshoppers might change",
        ],
      },
    },
    project("History Evidence File", [
      "Choose a local historical object or building. Record the source.",
      "Separate an observation from an inference.",
      "What other source would help verify your conclusion?",
    ]),
    project("Plan a Community Survey", [
      "Write a neutral survey question.",
      "How will you choose a fair sample?",
      "Design a results table and explain one limitation.",
    ]),
    ...language(true).map((seed) =>
      seed.language === "Hindi"
        ? {
            ...seed,
            title: "हिन्दी: जल संरक्षण और तर्क",
            page: {
              ...seed.page,
              title: "जल संरक्षण और तर्क",
              passage:
                "एक विद्यालय ने वर्षा का पानी एकत्र करने के लिए टंकी लगाई। पहले बगीचे में हर दिन लगभग सौ लीटर नल का पानी लगता था। टंकी लगने के बाद यह मात्रा साठ लीटर रह गई। प्रधानाचार्य ने कहा कि इससे पानी की बचत हुई है, लेकिन कुछ विद्यार्थियों ने पूछा कि क्या उस महीने वर्षा अधिक हुई थी। सही तुलना के लिए कई महीनों के आँकड़े आवश्यक हैं।",
              prompts: [
                "नल के पानी की दैनिक खपत कितने प्रतिशत कम हुई?",
                "विद्यार्थियों ने तुलना पर प्रश्न क्यों उठाया?",
                "जल संरक्षण पर दो सुझाव कारण सहित लिखो।",
              ],
              answers: [
                "चालीस प्रतिशत।",
                "वर्षा की मात्रा बदलने से तुलना प्रभावित हो सकती है।",
                "तर्कयुक्त उत्तर स्वीकार करें।",
              ],
            },
          }
        : {
            ...seed,
            title: "संस्कृत: कर्ता और क्रिया",
            page: {
              ...seed.page,
              title: "कर्ता और क्रिया",
              passage:
                "बालकः पठति। बालकौ पठतः। बालकाः पठन्ति। बालिका लिखति। बालिके लिखतः। बालिकाः लिखन्ति।",
              prompts: [
                "पठति, पठतः और पठन्ति का वचन पहचानो।",
                "बालिका लिखति को बहुवचन में लिखो।",
                "एकवचन और द्विवचन के दो उदाहरण बनाओ।",
              ],
              answers: [
                "एकवचन, द्विवचन, बहुवचन।",
                "बालिकाः लिखन्ति।",
                "सही कर्ता-क्रिया सामंजस्य जाँचें।",
              ],
            },
          },
    ),
  ],
  "12-15": [
    math(
      "Algebra in Action",
      "Linear equations",
      ["Solve 3x + 7 = 28.", "Expand and simplify 2(3x − 4) + x.", "Solve 2(x + 5) = 3x − 4."],
      ["x = 7", "7x − 8", "x = 14"],
    ),
    math(
      "Geometry Challenge",
      "Geometry",
      [
        "A right triangle has sides 6 cm and 8 cm. Find its hypotenuse.",
        "A circle has radius 7 cm. Find area in terms of π.",
        "Angles in a triangle are x, 2x and 3x. Find them.",
      ],
      ["10 cm", "49π cm²", "30°, 60°, 90°"],
    ),
    reading(
      "A Voice in the Crowd",
      "“The square was loud, but I held my question like a pebble in my hand. When the speaker paused, I raised it. For a moment, the crowd seemed to breathe together.”",
      [
        "Explain the pebble metaphor.",
        "How does the final sentence shift the mood?",
        "Write a paragraph analysing the narrative voice.",
      ],
      [
        "A small tangible question; weight or nervousness",
        "From noise to shared attention",
        "Accept evidence-supported analysis",
      ],
    ),
    science(
      "Reaction Rate Investigation",
      "A reaction takes 80 s at 20°C, 50 s at 30°C, and 32 s at 40°C. Analyse provided data only; no chemicals are required.",
      [
        "Calculate relative rates using 1/time.",
        "Describe the temperature–rate relationship.",
        "Identify variables and a safety requirement.",
      ],
    ),
    {
      title: "Cell Structure Labelling",
      type: "Science activity",
      subject: "Science",
      skill: "Cell biology",
      page: {
        title: "CELL STRUCTURE",
        instruction: "Model an animal cell and explain how specialised organelles cooperate.",
        kind: "diagram",
        prompts: [
          "Draw membrane, nucleus, mitochondria and ribosomes; annotate their functions",
          "Explain how a protein-producing cell uses these organelles and predict the effect of reduced mitochondrial activity",
        ],
      },
    },
    project("Two Historical Sources", [
      "Source A: a mayor’s speech supporting a new railway. Source B: a shopkeeper’s diary reporting disruption. Compare their purposes.",
      "What bias could each source contain?",
      "What evidence would corroborate either account?",
    ]),
    project("Research Question Workshop", [
      "Formulate a focused question about local air quality.",
      "Describe ethical data collection and reliable sources.",
      "Create a timeline, limitations and evaluation criteria.",
    ]),
    ...language(true).map((seed) =>
      seed.language === "Hindi"
        ? {
            ...seed,
            title: "हिन्दी: सम्पादकीय का विश्लेषण",
            page: {
              ...seed.page,
              title: "सम्पादकीय का विश्लेषण",
              passage:
                "सार्वजनिक पुस्तकालय केवल पुस्तकों के भंडार नहीं हैं। वे ऐसे साझा स्थान हैं जहाँ सभी नागरिक सीख सकते हैं। डिजिटल साधनों की बढ़ती उपलब्धता के बावजूद हर परिवार के पास विश्वसनीय इंटरनेट नहीं है। इसलिए पुस्तकालयों में डिजिटल सुविधाएँ जोड़ना आवश्यक है, परन्तु पुस्तकों का बजट घटाना उचित नहीं। नीति बनाते समय उपयोगकर्ताओं की विविध आवश्यकताओं और उपलब्ध धन दोनों पर विचार होना चाहिए।",
              prompts: [
                "लेखक का मुख्य तर्क और उसके समर्थन में दो कारण पहचानो।",
                "तथ्य और मत में अंतर स्पष्ट करते हुए पाठ से उदाहरण दो।",
                "एक वैकल्पिक दृष्टिकोण पर तर्कपूर्ण अनुच्छेद लिखो।",
              ],
              answers: [
                "पुस्तक और डिजिटल सुविधाओं में संतुलन; समान पहुँच और विविध आवश्यकताएँ।",
                "पाठ-आधारित उदाहरण और उचित स्पष्टीकरण।",
                "तर्क तथा प्रमाण देखें।",
              ],
            },
          }
        : {
            ...seed,
            title: "संस्कृत: विभक्ति और वाक्य विश्लेषण",
            page: {
              ...seed.page,
              title: "विभक्ति और वाक्य विश्लेषण",
              passage:
                "रामः पुस्तकं पठति। सीता विद्यालयं गच्छति। बालकः मित्रेण सह क्रीडति। शिक्षकः छात्राय पुस्तकं ददाति।",
              prompts: [
                "रामः, पुस्तकं और मित्रेण की विभक्ति पहचानो।",
                "छात्राय शब्द का वाक्य में क्या कार्य है?",
                "द्वितीया और तृतीया विभक्ति का प्रयोग करते हुए दो वाक्य लिखो।",
              ],
              answers: [
                "प्रथमा, द्वितीया, तृतीया।",
                "सम्प्रदान; पुस्तक प्राप्त करने वाला।",
                "विभक्ति और कर्ता-क्रिया सामंजस्य जाँचें।",
              ],
            },
          },
    ),
  ],
  "15+": [
    math(
      "Functions and Change",
      "Quadratics and calculus foundations",
      [
        "Solve x² − 5x + 6 = 0.",
        "For f(x) = x² + 3x, find the average rate of change from x = 1 to x = 3.",
        "Describe the vertex of y = (x − 2)² + 1.",
      ],
      ["x = 2 or 3", "7", "(2, 1), minimum"],
    ),
    math(
      "Probability and Evidence",
      "Probability",
      [
        "Two fair dice are rolled. Find P(sum = 7).",
        "A test has 90% sensitivity. Explain why this is not P(condition | positive).",
        "From 4 red and 6 blue counters, find P(two red without replacement).",
      ],
      ["1/6", "Reverse conditional probability depends on prevalence and specificity", "2/15"],
    ),
    reading(
      "Argument and Assumptions",
      "A report claims that students who use a planning app earn higher marks, based on a voluntary survey of 200 users. It recommends requiring every student to use the app. No comparison group was surveyed.",
      [
        "Identify the central claim and evidence.",
        "Explain two limitations of the study.",
        "Design stronger evidence for a causal claim.",
      ],
      [
        "App use improves marks; voluntary users’ survey",
        "Selection bias, no control group, correlation not causation",
        "Controlled comparison with baseline measures",
      ],
    ),
    science(
      "Energy and Efficiency",
      "A motor takes 1200 J of electrical energy and transfers 840 J to useful movement in 6 s.",
      [
        "Calculate efficiency.",
        "Calculate useful power.",
        "Explain where the remaining energy may go.",
      ],
    ),
    {
      title: "Scientific Data Review",
      type: "Experiment sheet",
      subject: "Science",
      skill: "Data interpretation",
      page: {
        title: "SCIENTIFIC DATA REVIEW",
        instruction: "Analyse the measurements and uncertainty.",
        kind: "science",
        passage:
          "Length measurements (cm): 10.1, 10.3, 10.2, 10.4, 10.0. Instrument resolution: 0.1 cm.",
        prompts: [
          "Calculate mean and range.",
          "Discuss precision and possible systematic error.",
          "Propose a reproducibility check.",
        ],
        answers: [
          "Mean 10.2 cm; range 0.4 cm",
          "Resolution limits precision; calibration may affect all readings",
          "Repeat with another calibrated instrument",
        ],
      },
    },
    project("Independent Research Proposal", [
      "Question, significance and hypothesis",
      "Methods, ethics, sources and limitations",
      "Milestones, evidence of success and review dates",
    ]),
    project("Structured Essay Planner", [
      "State a defensible thesis on technology and learning.",
      "Plan three evidence-based arguments and a counterargument.",
      "Write a conclusion identifying implications, not merely repeating claims.",
    ]),
    ...language(true),
  ],
};
