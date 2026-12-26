/**
 * Facts taken from /public/Siyad_Yusuf_Resume.pdf (pdftotext -layout),
 * plus items the site owner asked to add from the live blog, the chip-viewer
 * repo, and the Uference copy supplied for this update.
 * Experience bullets are copied from the resume only.
 */
export const PROFILE = {
  name: 'Siyad Yusuf',
  email: 'syusuf9@gmu.edu',
  linkedin: 'https://www.linkedin.com/in/siyadyusuf/',
  github: 'https://github.com/siyadyusuf',
  githubUser: 'siyadyusuf',
  /** Exact profile URLs from linktr.ee/siyadyusuf (__NEXT_DATA__ links), fetched 2026-10-06. Not on the resume. */
  instagram: 'https://www.instagram.com/siyadyusuf_',
  tiktok: 'https://www.tiktok.com/@yad2locked_',
  website: 'https://uference.com',
  resumePdf: '/Siyad_Yusuf_Resume.pdf',
}

/** YPINR site. Separate from PROFILE.website, which is the profile globe link. */
export const YPINR_URL = 'https://yourprinceisnotreal.net/'

/** Live blog post about the Qwen evaluation / fine-tuning project. */
export const LLM_EVAL_POST_URL = '/blog/fine-tuning-a-4b-qwen-model-for-health-related-tasks'

export const UFERENCE_DESCRIPTION =
  "I co-founded Uference, private AI for small accounting, tax and law firms. It runs on a computer in the firm's own office, so client files stay there. It answers questions about a document, shows the line each answer came from, and helps draft client emails."

export interface EducationItem {
  school: string
  location: string
  degree: string
  date: string
}

export const EDUCATION: EducationItem[] = [
  { school: 'George Mason University', location: 'Fairfax, VA', degree: 'B.S. in Computer Science', date: 'Apr 2024 – Aug 2027' },
  { school: 'Northern Virginia Community College', location: 'Annandale, VA', degree: "Associate's degree, Computer Science", date: 'Sep 2022 – Feb 2024' },
]

export const COURSEWORK = ['Data Structures & Algorithms', 'Computer Systems', 'Formal Methods & Models', 'Object-Oriented Programming']

export interface ExperienceItem {
  role: string
  employer: string
  location: string
  date: string
  bullets: string[]
}

/**
 * Experience. EngineeRD role, dates, and description from LinkedIn / the requested update.
 * Geek Squad and Apple Representative dates updated to the requested LinkedIn ranges.
 * Earlier Best Buy bullets remain the resume wording already on the site.
 */
export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Forward Deployed Engineer Intern',
    employer: 'EngineeRD Solutions',
    location: 'Fairfax, VA (Hybrid)',
    date: 'Dec 2026 – Present',
    bullets: [
      'Learning to work directly with small businesses: understanding how they work, defining the problem, and building and testing simple AI workflow tools with sample data.',
    ],
  },
  {
    role: 'Geek Squad IT Support',
    employer: 'Best Buy',
    location: 'Fairfax, VA',
    date: 'Apr 2025 – Dec 2026',
    bullets: [
      'Diagnose and resolve hardware, OS, peripheral, and network connectivity issues across a wide range of computers and consumer devices, handling ~10 tickets per day.',
      'Set up and configure Windows and macOS devices, translating technical issues into clear guidance for non-technical customers.',
      'Log diagnostics and resolutions in the ticketing system while managing service requests in a fast-paced, customer-facing environment.',
    ],
  },
  {
    role: 'Apple Representative',
    employer: 'Best Buy',
    location: 'Fairfax, VA',
    date: 'Jun 2024 – Apr 2025',
    bullets: [
      'Advised ~35 customers per shift on device compatibility, setup, and configuration across Mac, iPhone, iPad, and Apple Watch, resolving basic troubleshooting on the spot and translating technical features into plain-language recommendations for customers of all technical levels.',
    ],
  },
]

/** Skill groups exactly as they appear on resume v2 (coursework is shown under Education). */
export const SKILL_GROUPS: { group: string; items: string[] }[] = [
  {
    group: 'Languages',
    items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
  },
  {
    group: 'Frameworks & Data',
    items: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Chrome Extensions (MV3)', 'NumPy'],
  },
  {
    group: 'AI & ML',
    items: [
      'LLM Evaluation',
      'Local LLMs (Ollama)',
      'xAI Grok API',
      'ElevenLabs API',
      'OpenAI API',
      'Prompt Engineering',
      'REST APIs',
    ],
  },
  { group: 'Tools', items: ['Git', 'GitHub', 'GitHub Actions', 'GitHub Pages', 'Cursor', 'Linux', 'Windows'] },
]

export interface Project {
  id: string
  name: string
  role?: string
  meta?: string[]
  url?: string
  tech: string[]
  bullets: string[]
}

export const PROJECTS: Project[] = [
  {
    id: 'uference',
    name: 'Uference',
    role: 'Co-founder & CEO',
    meta: ['Early stage', 'Started Dec 2026'],
    url: 'https://uference.com',
    tech: ['Python', 'Local LLMs', 'Document Q&A', 'OCR'],
    bullets: [UFERENCE_DESCRIPTION],
  },
  {
    id: 'llm-eval',
    name: 'Domain-Specific LLM Evaluation & Fine-Tuning',
    meta: ['Nov 2026 – Present'],
    url: LLM_EVAL_POST_URL,
    tech: ['Python', 'Qwen', 'Gemini', 'LoRA'],
    bullets: [
      'Built a 92-task benchmark of healthcare administrative tasks and a Python harness that runs each task 3 times against a local open model (Qwen 4B), then grades and logs every run.',
      'The base model scores about 27% on a held-out set of tasks, a reproducible baseline.',
      'Now comparing against Gemini and fine-tuning with LoRA on a local GPU to measure improvement.',
    ],
  },
  {
    id: 'ypinr',
    name: 'YPINR',
    role: 'Developer & Co-Founder',
    meta: ['4-Person Team', 'HopHacks 2026, Johns Hopkins'],
    url: YPINR_URL,
    tech: ['React', 'Vite', 'Python', 'PostgreSQL', 'TF-IDF', 'ElevenLabs API', 'xAI Grok API', 'Chrome Extension (MV3)', 'GitHub Actions'],
    bullets: [
      'Co-founded and built an AI scam-prevention platform detecting scam calls and messages, backed by a public encyclopedia of 30+ scam methods; live at yourprinceisnotreal.net.',
      'Integrated 2 third-party AI APIs (ElevenLabs for AI-cloned voice scoring, and xAI Grok for voice transcription + Grok-4 JSON classification) to identify scam type, confidence, and method in real time.',
      'Built an on-device Chrome extension (Manifest V3) flagging risky text across 5 social media platforms with zero data uploaded off-device; awaiting Chrome Web Store verification.',
      'Built Python/Postgres backend with TF-IDF retrieval over 100+ indexed scam records.',
      'Developed React/Vite frontend with automated deployment through GitHub Actions.',
    ],
  },
  {
    id: 'chip-viewer',
    name: 'chip-viewer',
    url: 'https://chip-viewer.vercel.app',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Three.js', 'Sketchfab'],
    bullets: [
      'Library of 3D rendered computer components along with specific descriptions.',
      'Educational static site (Vite, React, TypeScript, and Tailwind) for browsing Sketchfab embeds of current and legacy computer chips and components.',
    ],
  },
  {
    id: 'homelab',
    name: 'Networking Home Lab',
    role: 'Personal Infrastructure Project',
    tech: ['Proxmox', 'Linux', 'VLANs', 'Managed Switch', 'OPNsense', 'VPN'],
    bullets: [
      'Repurposed an old HP computer as a home server running Proxmox virtualization, hosting a Linux server VM with headless management and secure remote access over VPN.',
      'Segmented the network with VLANs on a managed switch and configured an OPNsense firewall/VPN to control traffic between segments and protect the network.',
    ],
  },
  {
    id: 'inventory',
    name: 'AI Inventory Management App',
    tech: ['React', 'Node/Express', 'PostgreSQL', 'OpenAI Vision API'],
    bullets: [
      'Built a full-stack inventory tool with React, Node/Express, and PostgreSQL that uses the OpenAI vision API to scan photos of products and add them to a store’s existing inventory.',
      'Included an editable quantity field and an AI-generated short item description, designed for mom-and-pop shops that want simple inventory management.',
    ],
  },
]

/**
 * Recognition. Resume: "Top 10 of 100 · Best ElevenLabs AI Award | HopHacks 2026, Johns Hopkins".
 * Existing award title kept; Top 10 of 100 added beside it.
 */
export const RECOGNITION = [
  { title: 'ElevenLabs Best Use of AI', tag: 'Award', detail: ['HopHacks 2026', 'Johns Hopkins'], project: 'YPINR' },
  { title: 'Top 10 of 100', tag: 'Finalist', detail: ['HopHacks 2026', 'Johns Hopkins'], project: 'YPINR' },
]
