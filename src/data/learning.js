// Learning roadmap. Groups render in order along a winding path.
// `note` (optional) shows as a small side note under the group label.

export const learning = [
  {
    id: 'done',
    label: 'Done',
    symbol: '✓',
    items: [
      'Python basics + CLI apps',
      'HTML & CSS (first portfolio)',
      'Java OOP',
      'AI API integrations at my internship',
      'Data structures & algorithms',
      'Git, GitHub and my first open-source PR',
      'First live app, built with Claude Code (Pocky)',
    ],
  },
  {
    id: 'now',
    label: 'Now',
    symbol: '●',
    items: [
      'Advanced Python (type hints, modules, pytest)',
      'Java library system (OOP + SOLID)',
      'Comparing LLMs and prompt techniques',
      'C/C++ basics',
    ],
  },
  {
    id: 'next',
    label: 'Next',
    symbol: '○',
    note: 'Data and image processing come first',
    items: [
      'Data analysis and SQL',
      'Image processing and OCR',
      'scikit-learn',
      'NLP and text embeddings',
      'Agentic AI',
      'Backend development',
    ],
  },
  {
    id: 'later',
    label: 'Long-term',
    symbol: '☆',
    items: ['Data science, with backend and cybersecurity still on my radar'],
  },
]
