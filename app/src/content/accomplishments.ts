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

/** Featured homepage recognition only. Keep this short and non-redundant with Impact. */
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
    id: 'nsf-ai-edge-2026',
    title: 'Selected for NSF AI-EDGE research experience',
    organization: 'NSF AI-EDGE / The Ohio State University',
    date: '2026-06',
    summary:
      'Selected for an NSF-supported summer research experience on distributed AI, generative models, security, and multi-agent systems.',
    featured: true,
    category: 'selection',
    verification: 'needs-review',
  },
  {
    id: 'hls4ml-2024',
    title: 'Selected for Northwestern hls4ml program',
    organization: 'Northwestern (CERN- and NSF-supported program)',
    date: '2024-08',
    summary:
      'One of 20 students across UIC, UIUC, and Northwestern for an FPGA machine learning acceleration program. Not employment by CERN or NSF.',
    featured: true,
    category: 'selection',
    verification: 'confirmed',
  },
]

export const featuredAccomplishments = accomplishments.filter((a) => a.featured)
