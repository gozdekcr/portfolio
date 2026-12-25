// Projects shown in the 3D gallery.
//
// Fields:
//   slug        unique id (also used for the optional screenshot path)
//   title, description
//   categories  used by the filter: 'AI' | 'Python' | 'Java' | 'Web'
//   tags        tech tags shown under the gallery
//   status      'Live' | 'In progress' | 'Internship'
//   github      full URL, or null when there is no public repo
//   live        optional URL of the deployed app
//   details     longer summary shown in the detail view (click a card)
//   role        my role on the project
//   cover       generated pixel-art cover: { from, to, sprite }
//               sprite = one of: json, message, audio, component, coffee,
//               terminal, classes, bars, cat, pig, podium, sushi (see src/components/projects/pixelArt.js)
//   image       optional real screenshot, relative to /public,
//               e.g. 'projects/blur-cafe.png'. Leave null to use the generated cover.

export const filters = ['All', 'AI', 'Python', 'Java', 'Web']

export const projects = [
  {
    slug: 'app-popularity-predictor',
    title: 'App Popularity Predictor',
    description:
      'My first machine learning project: can we guess whether an app will be popular before it is released?',
    categories: ['AI', 'Python'],
    tags: ['Python', 'scikit-learn', 'pandas', 'Machine learning'],
    details:
      "I used my cleaned Google Play data to guess whether an app reaches 1 million installs, looking only at what you know before release: category, size, price and content rating. I left out ratings and reviews, because they come after an app becomes popular and would give the answer away. I wrote down my guess first: category would matter the most. I was wrong. A decision tree that saw only the size got 70.0% right, category got 67.3%, and always saying \"not popular\" already gets 64.8%. Machine learning was new to me, so AI helped me with most of the code. The question and the decisions about the data are mine.",
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/app-popularity-predictor',
    cover: { from: '#FFD66B', to: '#6E2BD9', sprite: 'podium' },
    image: null,
  },
  {
    slug: 'google-play-data-cleaning',
    title: 'Google Play Data Cleaning',
    description:
      'A messy dataset of 10,841 Google Play app records cleaned with pandas, with a written reason for every decision.',
    categories: ['Python'],
    tags: ['Python', 'pandas', 'Data cleaning'],
    details:
      "My first data cleaning project. Only one of the 13 columns was a number, one app had a rating of 19 out of 5 because its values had moved one column to the left, and ROBLOX was in the table nine times. I fixed the types, moved the broken row back and kept one row per app, which left 9,660 apps. Without the repeated rows, the average number of installs dropped from 15.5 million to 7.8 million. When I did not know a value, I left it empty instead of making one up. The README lists every problem, what I did and why.",
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/google-play-data-cleaning',
    cover: { from: '#7FE3B0', to: '#2A0E5C', sprite: 'bars' },
    image: null,
  },
  {
    slug: 'langgraph-study-planner',
    title: 'LangGraph Study Planner',
    description:
      'A small test of LangGraph: it plans a finals week, asks for my approval and plans again if I want more time for a course.',
    categories: ['Python'],
    tags: ['Python', 'LangGraph', 'Workflow'],
    details:
      "I wanted to understand what LangGraph does, so I built a small planner without an AI model in it. LangGraph decides which step runs next, when to go back and when to stop and ask me. Then I broke it on purpose. Without a checkpointer it crashed only after I had answered, and with a missing edge it said \"Plan approved\" without making any plan. My conclusion: a simple Python loop would be enough for this job, and LangGraph makes more sense for long work with many steps.",
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/langgraph-study-planner',
    cover: { from: '#FF9EC7', to: '#5B2BB0', sprite: 'component' },
    image: null,
  },
  {
    slug: 'yolo-photo-detection',
    title: 'YOLO Photo Detection',
    description:
      'A ready-made YOLO model run on 11 of my own photos, to see what it finds, what it gets wrong and how the confidence threshold changes the results.',
    categories: ['AI', 'Python'],
    tags: ['Python', 'YOLOv8', 'supervision', 'OpenCV'],
    details:
      "My first image processing project. I ran a pretrained YOLOv8n model on 11 of my own photos at three confidence thresholds. Going from 0.1 to 0.6 cut the detections from 85 to 24. That removed most of the wrong labels, but some correct ones went too. The model called my sushi a donut with 63% confidence, because sushi is not one of the 80 objects it knows. I also counted only the cats: it found 3 of the 5. The README goes through the mistakes and why I think they happened.",
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/yolo-photo-detection',
    cover: { from: '#B99AFF', to: '#2A0E5C', sprite: 'sushi' },
    image: null,
  },
  {
    slug: 'model-comparison',
    title: 'Model Comparison',
    description:
      'The same task written as a prompt in four ways and given to different AI models, to see how much the prompt matters and how much the model does.',
    categories: ['AI'],
    tags: ['LLMs', 'Prompt engineering', 'Evaluation', 'Benchmarks'],
    details:
      "I picked four topics from my own life (coding, visual, product copy and project planning), used four prompt versions for each (one of my own, three written with Gemini) and ran them on five models, which gave me 80 outputs. I scored each one on five criteria and compared my averages with public benchmarks. Claude did best at code and writing, and ChatGPT at images. Better prompts helped weaker models most: DeepSeek's project plan went from 2.8 out of 5 with my short prompt to 4.6 with the most structured one. I could see the model names while scoring, so the results are one person's view. The repo lists the limits, along with costs and every prompt. I made it during the NEXA Fellowship.",
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/model-comparison',
    cover: { from: '#CFF3E4', to: '#6E2BD9', sprite: 'podium' },
    image: null,
  },
  {
    slug: 'pocky-app',
    title: 'Pocky',
    description:
      'A budget app for students who want to save. You set a weekly or monthly spending target and see each period on a contribution-style grid.',
    categories: ['Web'],
    tags: ['React', 'Vite', 'i18next', 'Recharts', 'Vercel'],
    details:
      "A personal finance app for students who lose track of where their money goes. You set a weekly or monthly spending target, and each week or month becomes a square on a grid like GitHub's contribution graph: green if you stayed under the target, gray if you went over. It also has savings jars with their own targets and dates, a \"What if I buy it?\" card that shows how many days a purchase delays your goal, a simulator for planning expenses without touching your real balance, subscriptions and monthly reports. It works in Turkish and English, has a dark mode, and keeps all data in the browser with no sign-up. I built it during the NEXA Fellowship. I wrote the plan, the prompts and CLAUDE.md, and Claude Code wrote the code.",
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/pocky-app',
    live: 'https://pocky-app.vercel.app',
    cover: { from: '#FFE3EE', to: '#4682B4', sprite: 'pig' },
    image: null,
  },
  {
    slug: 'karamel-hub',
    title: 'Karamel Hub',
    description:
      'A study & productivity app for studying together from different places, with link-joined study rooms and a cat companion.',
    categories: ['Web'],
    tags: ['React', 'TypeScript', 'Supabase'],
    details:
      "A study and productivity app for university students who study together from different places. You track your study sessions with a timer, and every room you join shows its members' study time in real time. Rooms are created and shared with a link. Karamel, a cat companion modeled on my own cat, keeps you company, and more cats and cosmetics unlock as you keep studying. I'm building it in phases and write the architecture and documentation before the code.",
    role: 'Solo project',
    status: 'In progress',
    github: 'https://github.com/gozdekcr/karamel-hub',
    cover: { from: '#FFD9B0', to: '#9047FF', sprite: 'cat' },
    image: null,
  },
  {
    slug: 'structured-data-extraction',
    title: 'AI-Powered Structured Data Extraction',
    description:
      'A schema-agnostic extraction engine that turns unstructured text (messages, transcripts, OCR text) into validated JSON with confidence scores. New extraction types are added as JSON schemas without touching the core.',
    categories: ['AI', 'Python'],
    tags: ['Python', 'OpenAI API', 'JSON Schema', 'Streamlit'],
    details:
      'Built as an individual mission during my internship at Iceberg Digital. The engine takes unstructured text such as customer messages, call transcripts or OCR output and returns validated JSON, with a confidence score for every extracted field. Each extraction type is defined as a JSON Schema, so supporting a new document type means writing a schema, not changing the core code. I added a Streamlit interface for trying schemas and reviewing the results.',
    role: 'Intern developer (individual mission)',
    status: 'Internship',
    github: null,
    cover: { from: '#9047FF', to: '#2A0E5C', sprite: 'json' },
    image: null,
  },
  {
    slug: 'message-to-crm-extractor',
    title: 'Message-to-CRM Extractor',
    description:
      'Parses estate agent customer messages into structured CRM fields with confidence flags.',
    categories: ['AI', 'Python'],
    tags: ['Python', 'LLM API', 'JSON'],
    details:
      'Estate agents get customer messages written in many different ways. This tool reads a message and pulls out the fields a CRM needs, flagging each one with a confidence level so a person can check uncertain values before they are saved.',
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/message-to-crm-extractor',
    cover: { from: '#B99AFF', to: '#6E2BD9', sprite: 'message' },
    image: null,
  },
  {
    slug: 'plaud-transcript-retrieval',
    title: 'Plaud Transcript Retrieval',
    description:
      'A pipeline from voice-recording transcripts to CRM records and automated proposal letters.',
    categories: ['AI'],
    tags: ['AI', 'Transcripts', 'CRM', 'Automation'],
    details:
      "I led the team on this mission during my internship at Iceberg Digital. The pipeline retrieves voice-recording transcripts, extracts the key details into CRM records, and uses it to generate proposal letters automatically, so agents don't have to retype what was said in a meeting.",
    role: 'Team lead',
    status: 'Internship',
    github: null,
    cover: { from: '#6E2BD9', to: '#120A24', sprite: 'audio' },
    image: null,
  },
  {
    slug: 'figma-component-generator',
    title: 'Figma Component Generator',
    description: 'A Figma plugin that turns structured input into ready-made components.',
    categories: ['AI', 'Web'],
    tags: ['Figma API', 'JavaScript'],
    details:
      'A Figma plugin that turns structured input into ready-made components.',
    role: 'Solo project',
    status: 'In progress',
    github: null, // repo github.com/gozdekcr/figma-component-generator is not public yet
    cover: { from: '#EDE4FF', to: '#9047FF', sprite: 'component' },
    image: null,
  },
  {
    slug: 'blur-cafe',
    title: 'Blur Cafe',
    description: 'A minimalist café website, evolving into a full-stack project.',
    categories: ['Web'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    details:
      "A minimalist café website that started as a front-end project. I'm growing it step by step into a full-stack app.",
    role: 'Solo project',
    status: 'In progress',
    github: null, // repo github.com/gozdekcr/blur-cafe is not public yet
    cover: { from: '#D9C8FF', to: '#5B2BB0', sprite: 'coffee' },
    image: null,
  },
  {
    slug: 'cs-quiz-cli',
    title: 'CS Quiz CLI',
    description: 'A terminal quiz app for computer science concepts.',
    categories: ['Python'],
    tags: ['Python', 'CLI'],
    details:
      'A terminal quiz app for practicing computer science concepts, written in Python. A small project that got me comfortable building CLI apps.',
    role: 'Solo project',
    status: 'Live',
    github: 'https://github.com/gozdekcr/cs-quiz-cli',
    cover: { from: '#3A1A78', to: '#050507', sprite: 'terminal' },
    image: null,
  },
  {
    slug: 'java-learning-path',
    title: 'Java Learning Path',
    description:
      'A structured OOP journey covering inheritance, polymorphism, interfaces and abstract classes.',
    categories: ['Java'],
    tags: ['Java', 'OOP'],
    details:
      'A structured journey through object-oriented programming in Java, covering inheritance, polymorphism, interfaces and abstract classes.',
    role: 'Solo project',
    status: 'In progress',
    github: 'https://github.com/gozdekcr/java-learning-path',
    cover: { from: '#9047FF', to: '#B99AFF', sprite: 'classes' },
    image: null,
  },
  {
    slug: 'dsa-fundamentals',
    title: 'DSA Fundamentals',
    description: 'Daily data structures & algorithms practice following NeetCode patterns.',
    categories: ['Python'],
    tags: ['Python', 'Algorithms', 'NeetCode'],
    details:
      'Daily data structures and algorithms practice in Python, organized by NeetCode patterns and starting with Arrays & Hashing.',
    role: 'Solo project',
    status: 'In progress',
    github: 'https://github.com/gozdekcr/dsa-fundamentals',
    cover: { from: '#2A0E5C', to: '#9047FF', sprite: 'bars' },
    image: null,
  },
]
