// Timeline entries, oldest first (top) → newest last (bottom).
// `links` (optional): [{ label, href }] shown as small buttons under the points.

export const experience = [
  {
    org: 'Kampüs Patileri',
    role: 'Organization Team',
    note: 'Campus animal-care community',
    period: '2025 – 2026',
    points: [],
  },
  {
    org: 'Developer Students on Campus',
    role: 'Organization Team',
    period: '2026 – Present',
    points: [],
  },
  {
    org: 'Iceberg Digital',
    role: 'Software Intern',
    note: 'UK-based PropTech',
    period: 'June 2026 – Present',
    points: [
      'Led the "Plaud Transcript Retrieval" team mission, a pipeline that turns voice transcripts into CRM records and automated proposal letters',
      'Building a proof of concept that uses an LLM to extract structured data from unstructured text',
      'Working with the design team on Figma files and design optimization',
    ],
  },
  {
    org: 'clipboardline',
    role: 'Open Source Contributor',
    period: 'Nov 2026',
    points: [
      'Found and reported a bug (#302), which the maintainer confirmed and fixed',
      'My PR #308 adding Windows quick-start docs was merged',
    ],
    links: [
      { label: 'Issue #302', href: 'https://github.com/orkunisitmak/clipboardline/issues/302' },
      { label: 'PR #308', href: 'https://github.com/orkunisitmak/clipboardline/pull/308' },
    ],
  },
  {
    org: 'roboflow/supervision',
    role: 'Open Source Contributor',
    period: 'Dec 2026',
    points: [
      'Noticed on my own photo that labels near the image edge were cut off or not visible',
      'Opened PR #3463, which explains the fix in the docs (in review)',
    ],
    links: [
      { label: 'PR #3463', href: 'https://github.com/roboflow/supervision/pull/3463' },
    ],
  },
]
