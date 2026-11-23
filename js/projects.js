// ============================================================================
// PROJECTS — edit this list to change the "Selected projects" section.
// Each entry becomes a card + a details dialog. Order here = order on the page.
//
//   id        unique short name (letters/numbers)
//   name      card title
//   category  "desktop" | "web" | "security"   (used by the filter buttons)
//   eyebrow   small label above the title
//   summary   one-line description on the card
//   stack     technology tags
//   repo      GitHub repo name under github.com/ridjan-xhika/
//   year      shown on the card
//   intro     first paragraph in the details dialog
//   points    bullet list in the details dialog
//   art       card illustration: jake | pixels | chart | kanban | vision | data | radar | code
//   featured  true = wide card (use for one project)
// ============================================================================
window.PROJECTS = [
  {
    id: 'jki', name: 'JKI / Jake', category: 'desktop', eyebrow: 'Voice & desktop automation', year: '2026',
    summary: 'A voice companion that brings your Linux desktop into the conversation.',
    stack: ['Python', 'GTK 4', 'Whisper', 'Codex'], repo: 'JKI', art: 'jake', featured: true,
    intro: 'Jake connects local speech recognition with an existing Codex conversation, turning a wake word into desktop commands and spoken replies.',
    points: [
      'Vosk wake-word detection and Whisper transcription run locally.',
      'Piper speech, an animated GTK orb, music controls, and startup integration.',
      'Model and reasoning controls persist and travel with each new request.',
    ],
  },
  {
    id: 'mygimp', name: 'MyGimp', category: 'desktop', eyebrow: 'Graphics & creative tools', year: '2026',
    summary: 'A pixel editor, built close to the GPU. A little canvas with plenty underneath.',
    stack: ['Rust', 'wgpu', 'winit'], repo: 'MyGimp', art: 'pixels',
    intro: 'A lightweight pixel-art editor written in Rust, using wgpu for rendering and winit for the application window.',
    points: [
      'Brush drawing, a color palette, and adjustable brush size.',
      'PNG and JPEG import, image export, and project save/load.',
      'A practical exploration of GPU rendering and native application design.',
    ],
  },
  {
    id: 'visibility', name: 'AI Visibility Tracker', category: 'web', eyebrow: 'Full-stack & AI tools', year: '2026',
    summary: 'Exploring how brands appear in AI answers, with analysis you can follow.',
    stack: ['React', 'Express', 'MySQL', 'Ollama'], repo: 'DecuplerExercice', art: 'chart',
    intro: 'An application for analyzing brand mentions in answers from AI providers, including local Ollama and Google Gemini.',
    points: [
      'Generates queries and analyzes mentions, competitors, and sentiment.',
      'Streams analysis progress and presents visibility history in charts.',
      'Connects a React interface, an Express API, and MySQL storage.',
    ],
  },
  {
    id: 'epitrello', name: 'EpiTrello', category: 'web', eyebrow: 'Collaboration & web apps', year: '2025',
    summary: 'Boards, cards, and a shared view of what needs to happen next.',
    stack: ['React', 'Node.js', 'MySQL', 'Docker'], repo: 'EpiTrello', art: 'kanban',
    intro: 'A collaborative task-management application with a React client and an Express/MySQL backend.',
    points: [
      'Board, list, table, and calendar views for organizing work.',
      'Organizations, sharing, user profiles, and audit logs.',
      'Authentication and permissions are handled by the backend.',
    ],
  },
  {
    id: 'visage', name: 'V.I.S.A.G.E', category: 'security', eyebrow: 'Computer vision & security', year: '2025',
    summary: 'Camera monitoring, motion detection, and a conversation with your camera.',
    stack: ['Python', 'OpenCV', 'Telegram'], repo: 'V.I.S.A.G.E', art: 'vision',
    intro: 'A Python camera-monitoring project combining OpenCV processing with Telegram bot controls.',
    points: [
      'Live camera capture and motion detection.',
      'Face detection, snapshots, and video capture commands.',
      'An exploration of camera pipelines and event-driven automation.',
    ],
  },
  {
    id: 'dataviz', name: 'DataViz', category: 'web', eyebrow: 'Data & visualization', year: '2025',
    summary: 'Turning a dataset into an interface you can explore and understand.',
    stack: ['Python', 'Dash', 'Plotly', 'MySQL'], repo: 'DataViz', art: 'data',
    intro: 'An interactive COVID-19 data dashboard built with Dash and Plotly, backed by MySQL.',
    points: [
      'Country and date filters for exploring historical data.',
      'Charts and summary views built around a reusable data pipeline.',
      'Python modules for fetching, storing, and synchronizing data.',
    ],
  },
  {
    id: 'eagleeye', name: 'EagleEye', category: 'security', eyebrow: 'Network research', year: '2025',
    summary: 'Learning how networks behave by getting closer to the systems behind them.',
    stack: ['C', 'Networking', 'Security'], repo: 'EagleEye', art: 'radar',
    intro: 'An educational network-security research project written in C.',
    points: [
      'Hands-on systems and networking exploration.',
      'Developed for research in environments where testing is authorized.',
      'Part of an ongoing interest in how software communicates.',
    ],
  },
  {
    id: 'rle', name: 'RLE Compressor', category: 'desktop', eyebrow: 'Systems foundations', year: '2024',
    summary: 'A small C program exploring what happens when repetition becomes data.',
    stack: ['C', 'Make', 'Algorithms'], repo: 'simple-RSE', art: 'code',
    intro: 'A text-compression project implementing run-length encoding in C.',
    points: [
      'Replaces repeated characters with a character and repetition count.',
      'Works with input and output files through a command-line interface.',
      'A focused exercise in algorithms, file handling, and small native tools.',
    ],
  },
];
