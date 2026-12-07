export type Accomplishment = {
  id: string
  title: string
  organization?: string
  date: string
  summary: string
  featured: boolean
  category: 'speaking' | 'credential' | 'community' | 'career' | 'research' | 'venture' | 'selection'
  href?: string
  verification: 'confirmed' | 'needs-review'
}

export const accomplishments: Accomplishment[] = [
  {
    id: 'uic-ahead-claude-oct-2026',
    title: 'Co-hosted and spoke at a university × industry AI event',
    organization: 'UIC × AHEAD × Claude Community Chicago',
    date: '2026-10',
    summary:
      'Co-hosted a collaborative AI event connecting campus and industry communities, and joined the panel on applied AI and engineering careers.',
    featured: true,
    category: 'speaking',
    verification: 'confirmed',
  },
  {
    id: 'anthropic-dual-foundations-2026',
    title: 'Earned dual Anthropic professional certifications',
    organization: 'Anthropic',
    date: '2026-11',
    summary:
      'Claude Certified Architect — Foundations (Nov 2026) and Claude Certified Developer — Foundations (Dec 2026).',
    featured: true,
    category: 'credential',
    verification: 'confirmed',
  },
  {
    id: 'global-shapers-chicago-2026',
    title: 'Accepted into Global Shapers Community — Chicago Hub',
    organization: 'World Economic Forum initiative',
    date: '2026-11',
    summary:
      'Incoming Chicago Hub Shaper (onboarding underway; full confirmation expected around Jan 2027). Joined the Global Youth Tech Assembly AI Research Initiative.',
    featured: true,
    category: 'community',
    href: 'https://www.globalshapers.org/',
    verification: 'confirmed',
  },
  {
    id: 'ahead-extension-2026',
    title: 'Earned year-round extension in enterprise AI',
    organization: 'AHEAD',
    date: '2026-08',
    summary:
      'Performance-based extension from a summer AI internship into a year-round enterprise AI engineering role continuing through May 2027.',
    featured: true,
    category: 'career',
    verification: 'confirmed',
  },
  {
    id: 'nsf-ai-edge-2026',
    title: 'Selected for NSF AI-EDGE research experience',
    organization: 'NSF AI-EDGE / The Ohio State University',
    date: '2026-06',
    summary:
      'Selected for an NSF-supported summer research experience covering distributed AI, generative models, security, and multi-agent systems. Exact appointment format kept under verification.',
    featured: true,
    category: 'selection',
    verification: 'needs-review',
  },
  {
    id: 'murl-chess-poster-2026',
    title: 'Completed ML, chess & mathematics research poster',
    organization: 'UIC Mathematical Undergraduate Research Laboratory',
    date: '2026-11',
    summary:
      'Faculty-supervised research comparing search methods in computational chess; research poster completed November 2026.',
    featured: true,
    category: 'research',
    href: 'https://github.com/ak23bar/murl-chess',
    verification: 'confirmed',
  },
  {
    id: 'aka-services-founded-2026',
    title: 'Founded AKA Services LLC',
    organization: 'AKA Services',
    date: '2026-08',
    summary:
      'Established an independent technology company for AI systems, software engineering, automation, and consulting. Public site: akaservices.dev.',
    featured: true,
    category: 'venture',
    href: 'https://akaservices.dev',
    verification: 'confirmed',
  },
  {
    id: 'hls4ml-2024',
    title: 'Selected for Northwestern hls4ml program',
    organization: 'Northwestern / CERN- & NSF-supported program',
    date: '2024-08',
    summary:
      'One of 20 students across UIC, UIUC, and Northwestern for an FPGA machine learning acceleration program. Not employment by CERN or NSF.',
    featured: true,
    category: 'selection',
    verification: 'confirmed',
  },
]

export const featuredAccomplishments = accomplishments.filter((a) => a.featured)
