export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  date: string
  readMinutes: number
  tags: string[]
  body: string[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'ev-vs-petrol-attock',
    title: 'How Much Can You Save Switching to Electric in Attock?',
    excerpt:
      'A practical look at monthly fuel vs electricity costs for daily Kamra Road commuters.',
    date: '2026-11-10',
    readMinutes: 4,
    tags: ['Savings', 'Tips'],
    body: [
      'Petrol prices keep climbing, while home charging stays comparatively predictable. If you ride 40–60 km a day around Attock, an LD electric scooter can cut running costs dramatically.',
      'Use our savings calculator on the site, then visit E-vibe EV Zone on Kamra Road for a test ride. Bring your typical daily distance — we will help pick the right battery range.',
      'Remember: real savings also include less workshop time — no engine oil, filters, or carburetor cleaning.',
    ],
  },
  {
    slug: 'battery-care-tips',
    title: '5 Battery Care Tips for Longer Range',
    excerpt: 'Simple habits that help graphene, sodium, and lithium packs last longer.',
    date: '2026-10-22',
    readMinutes: 3,
    tags: ['Battery', 'Maintenance'],
    body: [
      'Avoid leaving the scooter at 0% for days. Top up after rides when convenient.',
      'Do not charge immediately after a very hot ride — let the pack cool in the shade first.',
      'Use the charger supplied with your LD model and keep connectors clean and dry.',
      'Store indoors when possible during extreme heat or monsoon humidity.',
      'Book a free check-up at our Attock showroom if range suddenly drops.',
    ],
  },
  {
    slug: 'choosing-ld-model',
    title: 'Which LD Model Is Right for You?',
    excerpt: 'M2, M3, F53, F71 series, or F56L — a quick buyer guide.',
    date: '2026-09-05',
    readMinutes: 5,
    tags: ['Buying Guide'],
    body: [
      'Choose M2 or M3 for budget-friendly city commuting. Pick F53 if you want dual disc brakes on a similar platform.',
      'The F71 family adds a 1500W motor and 12-inch wheels — great if you want stronger acceleration. Battery chemistry (graphene / sodium / lithium) is the main trade-off between price and range.',
      'F56L offers lithium range with 10-inch wheels at a slightly lower price than F71L. Compare models on our Compare page, then book a test ride.',
    ],
  },
]

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}
