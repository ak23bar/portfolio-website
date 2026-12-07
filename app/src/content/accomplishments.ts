export type Accomplishment = {
  id: string
  title: string
  organization: string
  date: string
  summary: string
  featured: boolean
  href?: string
  linkLabel?: string
  verification: 'confirmed' | 'needs-review'
}

export const accomplishments: Accomplishment[] = [
  {
    id: 'notable-men-2026',
    title: 'Featured Professional',
    organization: 'Notable Men',
    date: '2026',
    summary:
      'Invited to participate in a professional editorial profile highlighting my work across enterprise AI, engineering, entrepreneurship, education, and technical leadership.',
    featured: true,
    href: 'https://notablemen.com/connect/akbar-aman',
    linkLabel: 'View profile →',
    verification: 'confirmed',
  },
  {
    id: 'uic-ahead-claude-oct-2026',
    title: 'University–Industry AI Panel',
    organization: 'UIC × AHEAD × Claude Community Chicago',
    date: 'October 2026',
    summary:
      'Co-hosted a collaborative AI event connecting university, industry, and technology communities, serving as a panelist on applied AI and engineering careers.',
    featured: true,
    verification: 'confirmed',
  },
  {
    id: 'nsf-ai-edge-2026',
    title: 'AI-EDGE Research Fellow',
    organization: 'NSF AI-EDGE Institute / The Ohio State University',
    date: 'June 2026',
    summary:
      'Selected for an NSF-supported summer research experience exploring distributed AI, generative models, AI security, and multi-agent systems.',
    featured: true,
    verification: 'needs-review',
  },
  {
    id: 'hls4ml-2024',
    title: 'hls4ml Fellow',
    organization: 'Northwestern University',
    date: 'August 2024',
    summary:
      'Selected as one of 20 students across UIC, UIUC, and Northwestern University for a CERN- and NSF-supported program focused on FPGA-accelerated machine learning and hardware/software co-design.',
    featured: true,
    verification: 'confirmed',
  },
]

export const featuredAccomplishments = accomplishments.filter((a) => a.featured)

export const recognitionIntro =
  'Selected milestones spanning technical leadership, research, and professional recognition.'
