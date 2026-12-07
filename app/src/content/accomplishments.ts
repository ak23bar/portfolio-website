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
    id: 'anthropic-dual-foundations-2026',
    title: 'Earned dual Anthropic professional certifications',
    organization: 'Anthropic',
    date: '2026-11',
    summary:
      'Claude Certified Architect Foundations (Nov 2026) and Claude Certified Developer Foundations (Dec 2026).',
    featured: true,
    category: 'credential',
    verification: 'confirmed',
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
