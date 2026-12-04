// Case-study content. A page is rendered from this, so adding a section is adding data.
// Image boxes are numbered 1..N down the page (logo, hero, then each section in order) by CaseStudy.

export type Box = {
  ratio: string // CSS aspect-ratio, e.g. '16/10'
  w?: number // share of the row; [1, 1] is 50/50, [2, 1] is wide + narrow (default 1)
  caption?: string
  note?: string // suggestion shown under the box number until the image is added
  src?: string // image in /public; replaces the number and note (with mock 'compare', the before image)
  after?: string // the after image of a 'compare' slider
  poster?: string // still frame shown before a 'video' loads
  mock?: 'browser' | 'phone' | 'float' | 'cover' | 'art' | 'compare' | 'video' // how the image is shown; cover fills the box
  alt?: string
}

export type Section = {
  id: string
  label?: string // small grey line above the heading ("Insight #1", "Design decision")
  heading: string
  body: string[]
  media: Box[][] // rows of boxes
}

export type Project = {
  slug: string
  title: string
  year: string
  summary: string[] // intro paragraphs
  team: string[] // lines under "Team"
  links: { label: string; href: string }[]
  logo?: string // square logo in /public, shown in the intro tile
  // home-grid cover (ProjectCover): Hexa's headline as [before, highlighted word, after], or Kili's tagline; and colours
  cover?: { kind?: 'kili'; headline?: [string, string, string]; tagline?: string; colors: Record<string, string> }
  hero: Box
  sections: Section[]
}

// Copy is filled in with the owner project by project; until then each page holds this placeholder.
const placeholder = (slug: string, title: string): Project => ({
  slug,
  title,
  year: '2025',
  summary: ['Placeholder: what this project is and who it is for.'],
  team: ['Placeholder: role and team'],
  links: [],
  hero: { ratio: '16/10' },
  sections: [
    { id: 'problem', label: 'Problem', heading: 'Placeholder heading', body: ['Placeholder paragraph.'], media: [[{ ratio: '4/3' }, { ratio: '4/3' }]] },
    { id: 'process', label: 'Process', heading: 'Placeholder heading', body: ['Placeholder paragraph.'], media: [[{ ratio: '16/9', caption: 'Placeholder caption' }]] },
    { id: 'result', label: 'Result', heading: 'Placeholder heading', body: ['Placeholder paragraph.'], media: [[{ ratio: '4/3', w: 2 }, { ratio: '4/5' }]] },
  ],
})

export const PROJECTS: Project[] = [
  {
    ...placeholder('hexa-shifts', 'Hexa Shifts'),
    summary: [
      'Hexa Shifts is an AI-native CRM for workforce management, built for large-scale events and assembly lines.',
      'I redesigned its entire UX and UI, so everyday compliance and workforce tasks run on AI and people only see the alerts and high-value actions that need them.',
    ],
    year: '2026',
    team: ['Product lead (me)', 'A product of Sciaxo Labs'],
    links: [{ label: 'Book a call', href: 'https://sciaxolabs.com' }],
    logo: '/work/hexa-shifts/logo.svg',
    cover: {
      headline: ['Workforce management for', 'stadiums', 'and events'],
      // solid darks from the Hexa brand ramp
      colors: { bg: '#07061a', card: '#110f2b', field: '#1a1740', line: '#ffffff14', text: '#f3f2fe', muted: '#8f8bbd', hi: '#afbcff', box: '#7283f6' },
    },
    hero: { ratio: '16/9', note: 'Demo video of the CRM', src: '/work/hexa-shifts/showcase.mp4', poster: '/work/hexa-shifts/showcase-poster.webp', mock: 'video', alt: 'A walkthrough of the Hexa Shifts dashboard' },
    sections: [
      {
        id: 'problem',
        label: 'Problem',
        heading: 'Manual work was drowning CRM users',
        body: ['Most CRMs still leave people to do every compliance and workforce task by hand. At large events and on assembly lines that volume piles up, and the few things that really matter get lost among the routine ones.'],
        media: [
          [{ ratio: '16/9', caption: 'The product before the redesign', note: 'Before: a busy screen of the old product that shows the clutter', src: '/work/hexa-shifts/old-schedule.webp', mock: 'browser', alt: 'The old schedule screen with a dark sidebar and dense filters' }],
          [
            { ratio: '4/3', note: 'Insight 1: manual tasks piling up (a long task or approvals table)', src: '/work/hexa-shifts/old-table.webp', mock: 'cover', alt: 'The old attendance list, edited row by row' },
            { ratio: '4/3', note: 'Insight 2: an important alert buried among routine items', src: '/work/hexa-shifts/old-dashboard.webp', mock: 'cover', alt: 'The old dashboard with eight equal cards, one marked requires attention' },
          ],
        ],
      },
      {
        id: 'approach',
        label: 'Approach',
        heading: 'Rebuilding from the ground up',
        body: [
          'I joined after the product was already built and redid the whole UI and UX. I worked from low fidelity up: first the information architecture, then a rebuilt UI library, and only then the final UI.',
          'The idea was to hand everyday work to AI and bring people only the alerts and high-value actions, in an inbox that is easy to reach.',
        ],
        media: [[{ ratio: '16/9', note: 'Workflow diagram of the product', src: '/work/hexa-shifts/ia-flow.svg', mock: 'cover', alt: 'A workflow diagram: shifts, staff and live signals moving from fixture import through scheduling, check-in and a staffing check to approval and payroll' }]],
      },
      {
        id: 'ia',
        label: 'Information architecture',
        heading: 'Half the navigation, every feature kept',
        body: ['I mapped every screen and feature, grouped what belonged together, and cut the navigation items by half without removing a feature or making one harder to use.'],
        media: [
          [{ ratio: '1440/1300', note: 'Before and after: the old and new navigation (slider)', src: '/work/hexa-shifts/compare-old.webp', after: '/work/hexa-shifts/compare-new.webp', mock: 'compare', alt: 'Before and after: the old dark sidebar and dashboard against the new light sidebar and overview' }],
        ],
      },
      {
        id: 'ui-library',
        label: 'UI library',
        heading: 'One set of parts for every screen',
        body: ['I rebuilt the UI library so every screen is made from the same components. Consistent parts keep the product easier to learn and quicker to extend.'],
        media: [
          [{ ratio: '16/10', note: 'Component overview: buttons, inputs, tables, tags', src: '/work/hexa-shifts/fixtures.webp', mock: 'float', alt: 'The fixtures list: KPI tiles, search, filters, a table and status tags' }],
          [
            { ratio: '4/3', note: 'One key component up close, with its states (table row or status tag)', src: '/work/hexa-shifts/table.webp', mock: 'cover', alt: 'The attendance table with late, early and awaiting status tags' },
            { ratio: '4/3', note: 'The foundations: colour, type and spacing', src: '/work/hexa-shifts/foundations.svg', mock: 'art', alt: 'The design foundations: colour, type, radius and elevation' },
          ],
        ],
      },
      {
        id: 'final-ui',
        label: 'Final UI',
        heading: 'An inbox for what needs a human',
        body: ['AI takes the everyday compliance and workforce tasks. Alerts and high-value actions land in one easy-to-reach inbox, so people spend their time on decisions, not routine.'],
        media: [
          [{ ratio: '16/10', note: 'The inbox screen', src: '/work/hexa-shifts/inbox.webp', mock: 'browser', alt: 'The inbox with a shift offer open beside the notification list' }],
          [
            { ratio: '3/2', w: 2, note: 'A view of what the AI handled for the user', src: '/work/hexa-shifts/live-ops.webp', mock: 'cover', alt: 'Live Operations: zone presence tiles and live alerts' },
            { ratio: '3/4', note: 'An alert detail, or a phone view', src: '/work/hexa-shifts/phone-inbox.webp', mock: 'phone', alt: 'The inbox on a phone' },
          ],
        ],
      },
      {
        id: 'results',
        label: 'Results',
        heading: 'Faster to act, lighter to navigate',
        body: ['After the changes shipped, time to action on the most important tasks improved by 30%, and the navigation shrank by half, with every feature and its usability kept.'],
        media: [
          [
            { ratio: '4/3', note: 'Stat card: 30% faster time to action', src: '/work/hexa-shifts/stat-time.svg', mock: 'art', alt: '30% faster time to action on the most important tasks' },
            { ratio: '4/3', note: 'Stat card: 50% fewer navigation items', src: '/work/hexa-shifts/stat-nav.svg', mock: 'art', alt: '50% fewer navigation items' },
          ],
        ],
      },
      {
        id: 'reflection',
        label: 'Reflection',
        heading: 'A CRM has a lot of moving parts',
        body: ['A CRM like this has many moving parts, and any of them can make or break it. Next I would build a more robust timeline for scheduling tasks and events, which would make the experience much better.'],
        media: [[{ ratio: '16/9', caption: 'Scheduling today', note: 'Concept of the scheduling timeline (next step), or a team photo', src: '/work/hexa-shifts/schedule.webp', mock: 'browser', alt: 'The day schedule grouped by workforce position' }]],
      },
    ],
  },
  {
    ...placeholder('labs', 'Glitchnobody/Labs'),
    summary: [
      'Glitchnobody/Labs is my collection of UI experiments, from interaction details and UI sounds to the small tools I use in my design process.',
    ],
    year: '2026',
    team: ['Solo project'],
    links: [{ label: 'labs.glitchnobody.com', href: 'https://labs.glitchnobody.com' }],
    hero: { ratio: '16/10', note: 'The Labs library: a wide shot of the collection' },
    sections: [
      {
        id: 'labs',
        label: 'The collection',
        heading: 'Where ideas get tested before they ship',
        body: [
          'Labs is where I try new ideas before they go into a real project. There is no roadmap, it is a dump of experiments: interactions, UI sounds and the tools that help me work.',
          'When an idea holds up, it moves into a project. When it does not, it stays here as a reference.',
        ],
        media: [[{ ratio: '16/10', note: 'A few more components from the collection' }]],
      },
    ],
  },
  {
    ...placeholder('kili', 'Kili'),
    summary: [
      'Kili turns an AI agent’s idle time into an ad marketplace. Developers earn 50% of net ad revenue whenever their agent is thinking, and advertisers get labelled, relevant suggestions inside AI answers.',
      'As product lead I shaped the product and its design system, with the component library and UI style as the core of the work.',
    ],
    year: '2026',
    team: ['Product lead (me)', 'Archived project'],
    links: [],
    logo: '/work/kili/logo.svg',
    cover: { kind: 'kili', tagline: 'Earn back your inference costs', colors: { bg: '#050506', glyph: '#fafafa', text: '#fafafa', muted: '#a1a1aa', card: '#0f0f11', line: '#27272a', green: '#23be70', orange: '#e8743b' } },
    hero: { ratio: '16/9', src: '/work/kili/showcase.mp4', poster: '/work/kili/showcase-poster.webp', mock: 'video', alt: 'A showcase of the Kili dashboards in dark mode' },
    sections: [
      {
        id: 'problem',
        label: 'Problem',
        heading: 'AI apps burn tokens and have no way to earn them back',
        body: [
          'Ads kept the web free, but AI has no equivalent. Developers pay for every token their agent spends, and advertisers have a new problem: user intent now lives in chat boxes, where there are no cookies and often no browser.',
          'Kili sits between the two. It places a labelled ad during natural wait states, never over the work, and measures results without cookies or third-party profiles.',
        ],
        media: [
          [
            { ratio: '4/3', caption: 'For developers', note: 'Developer side: the landing page', src: '/work/kili/land-home.webp', mock: 'cover', alt: 'The Kili landing page: Earn back your inference costs' },
            { ratio: '4/3', caption: 'For advertisers', note: 'Advertiser side: the advertiser page', src: '/work/kili/land-adv.webp', mock: 'cover', alt: 'The Kili advertiser page: Brands suggested inside AI answers' },
          ],
        ],
      },
      {
        id: 'approach',
        label: 'Approach',
        heading: 'Information architecture first, then the system',
        body: [
          'I mapped the MVP down to the widget level for both the Advertiser and the Developer flows, kept it small (a three-step campaign wizard, one overview per side), and noted why each screen exists.',
          'From that map I listed every component the screens needed and built the library, before designing the final screens.',
        ],
        media: [[{ ratio: '16/9', note: 'The information architecture', src: '/work/kili/ia.webp', mock: 'cover', alt: 'The information architecture page, down to the widget level' }]],
      },
      {
        id: 'library',
        label: 'Component library',
        heading: 'Over 50 components, from atoms to organisms',
        body: [
          'The library has three levels: atoms like buttons, inputs and badges, molecules like KPI tiles, tables, charts and modals, and organisms like the sidebar, the campaign table and the campaign wizard.',
          'Every component is documented with its states and where it is used, and tracked as built or not started.',
        ],
        media: [
          [{ ratio: '16/10', note: 'Library overview', src: '/work/kili/components.webp', mock: 'cover', alt: 'The components page: every atom documented with where it is used' }],
          [
            { ratio: '3/2', note: 'Buttons', src: '/work/kili/c-button.webp', mock: 'cover', alt: 'Buttons: all variants and sizes with their states' },
            { ratio: '3/2', note: 'Badges', src: '/work/kili/c-badge.webp', mock: 'cover', alt: 'Badges: tones and campaign statuses' },
          ],
          [{ ratio: '1600/705', note: 'Trend chart', src: '/work/kili/c-trend.webp', mock: 'cover', alt: 'The trend chart molecule with its range filter' }],
        ],
      },
      {
        id: 'style',
        label: 'UI style',
        heading: 'A glossy, clear look for a data-heavy product',
        body: ['The style runs on shared colour variables in light and dark mode (shown here in dark), Satoshi for headings and Work Sans for body text, and a glossy shimmer ring on the main buttons so actions stand out against dense data.'],
        media: [
          [{ ratio: '16/9', note: 'Colour palette', src: '/work/kili/palette.svg', mock: 'art', alt: 'The dark-mode colour palette' }],
          [
            { ratio: '4/3', caption: 'Advertiser', note: 'Advertiser overview', src: '/work/kili/adv-overview.webp', mock: 'cover', alt: 'The advertiser overview in dark mode' },
            { ratio: '4/3', caption: 'Developer', note: 'Developer overview', src: '/work/kili/dev-overview.webp', mock: 'cover', alt: 'The developer overview in dark mode' },
          ],
        ],
      },
      {
        id: 'screens',
        label: 'Screens',
        heading: 'Built from the library',
        body: ['The final screens are assembled from the library: an overview that answers "is my money working" at a glance, a campaign wizard, and the developer earnings and payout settings.'],
        media: [
          [{ ratio: '16/10', note: 'Campaigns', src: '/work/kili/adv-campaigns.webp', mock: 'browser', alt: 'The campaigns table with live spend and performance' }],
          [
            { ratio: '3/2', w: 2, note: 'Create Campaign wizard', src: '/work/kili/adv-new.webp', mock: 'cover', alt: 'Step one of the Create Campaign wizard' },
            { ratio: '3/4', note: 'Developer earnings', src: '/work/kili/phone-earnings.webp', mock: 'phone', alt: 'Developer earnings and payout on a phone' },
          ],
        ],
      },
      {
        id: 'learnings',
        label: 'Learnings',
        heading: 'Learning how agent harnesses work',
        body: ['Kili lives inside AI agents, so I learned how agent harnesses work and made extensions for them. That is how an ad can appear while an agent is thinking without touching the answer.'],
        media: [[{ ratio: '1146/526', caption: 'Concept: shipping the ad placement from inside Claude Code', note: 'Kili inside a harness', src: '/work/kili/concept.webp', mock: 'cover', alt: 'Concept shot: VS Code with Claude Code wiring Kili into an app, and a Kili ad while it works' }]],
      },
    ],
  },
  {
    ...placeholder('scribble', 'Scribble'),
    summary: [
      'Scribble is a B2B startup product that gets brands cited in AI answers. Businesses audit where they are invisible, create content to close the gap, and pay a network of 50,000 creators to amplify it.',
      'It has two sides: a dashboard for businesses and an app for creators. As product lead I designed both and the whole workflow between them.',
    ],
    year: '2026',
    team: ['Product lead (me)', '2 Frontend developers', '1 Backend developer', 'Archived project'],
    links: [],
    hero: { ratio: '16/10', note: 'The Scribble landing page hero' },
    sections: [
      {
        id: 'problem',
        label: 'Problem',
        heading: 'Customers ask AI first, and most brands are not in the answer',
        body: [
          'AI does not rank pages. It builds answers from citations: credible third-party sources that name your brand. A perfect site and strong domain authority can still be invisible to it.',
          '60% of US adults now read AI-generated search answers (Pew, 2026), and a live exchange we tested appeared in just 2% of its buyers’ queries.',
        ],
        media: [[{ ratio: '16/9', note: 'The pitch deck problem slide' }]],
      },
      {
        id: 'research',
        label: 'Research',
        heading: 'A custom GEO agency, delivered in one product',
        body: [
          'I started with user research and a competitor analysis. GEO has three jobs: monitor, audit and create content. The field crowds the first two, and Scribble is the only platform that also distributes with creators, who generate most of the AI mentions.',
        ],
        media: [
          [{ ratio: '16/9', caption: 'Competitor analysis', note: 'The competitor table (Profound, Peec, daydream, Gushwork, CrowdReply)' }],
          [{ ratio: '16/9', note: 'User research: the key insights or interview notes' }],
        ],
      },
      {
        id: 'workflow',
        label: 'Workflow',
        heading: 'Audit, create, amplify. One loop across two sides',
        body: [
          'A business audits the queries it is losing, generates citation-ready pages, and turns its biggest gaps into bounties. Creators pick up those bounties, write for the queries, and submit their links. The business pays only when AI cites the work.',
        ],
        media: [[{ ratio: '16/9', note: 'The whole workflow diagram: business side, creator side and what passes between them' }]],
      },
      {
        id: 'business',
        label: 'Business UI',
        heading: 'One dashboard for AI visibility',
        body: ['The business side tracks citation share by model, topic and time, shows who AI recommends instead of you, and turns gaps into content and campaigns.'],
        media: [
          [{ ratio: '16/10', note: 'Overview: visibility by model, over time' }],
          [
            { ratio: '4/3', note: 'Queries insight: tracked queries and visibility' },
            { ratio: '4/3', note: 'Competitor insight: who AI recommends instead of you' },
          ],
          [
            { ratio: '4/3', note: 'Conversation Radar: threads where your brand should appear' },
            { ratio: '4/3', note: 'Content Hub: citation-ready pages' },
          ],
          [{ ratio: '16/9', note: 'Managing a campaign and bounties, with submissions' }],
        ],
      },
      {
        id: 'creators',
        label: 'Creator UI',
        heading: 'A separate app for the people who write',
        body: ['Creators see the open bounties, submit their posts from any social platform, and track what they have been paid for. It is a different audience with a different job, so it has its own, simpler interface, on desktop and on phones.'],
        media: [
          [{ ratio: '16/10', note: 'Creator dashboard: open bounties' }],
          [
            { ratio: '4/3', note: 'A bounty in detail' },
            { ratio: '4/3', note: 'Submit flow: paste a link, import from socials' },
          ],
          [
            { ratio: '4/5', note: 'Mobile: home' },
            { ratio: '4/5', note: 'Mobile: bounty' },
            { ratio: '4/5', note: 'Mobile: submission' },
          ],
        ],
      },
      {
        id: 'system',
        label: 'Design system',
        heading: 'One component library behind both sides',
        body: ['Both products are built from the same component library, so the two sides feel related while staying different. It also covers the states in between: skeleton loading, onboarding walkthroughs, limit modals and emails.'],
        media: [
          [{ ratio: '16/10', note: 'Component library overview' }],
          [
            { ratio: '4/3', note: 'Skeleton loading states' },
            { ratio: '4/3', note: 'Onboarding walkthrough or checklist' },
          ],
        ],
      },
      {
        id: 'results',
        label: 'Results',
        heading: 'From invisible to recommended in 90 days',
        body: ['For one live client, AI citation share grew from 2% to 20% across 25 priority queries and 5 models in three months. Across all clients, creators have had 6,000+ pieces cited across AI assistants.'],
        media: [[{ ratio: '16/9', caption: 'Citation share over the first three months', note: 'The citation share chart from the case study' }]],
      },
      {
        id: 'learnings',
        label: 'Learnings',
        heading: 'Designing for scale and for many personas',
        body: ['I learned to design for scale and for several kinds of people at once: businesses, creators and admins all use one product in different ways, so every decision had to hold up across all of them.'],
        media: [[{ ratio: '16/9', note: 'The personas side by side: business, creator, admin' }]],
      },
    ],
  },
  {
    ...placeholder('buidlerstribe', 'Buidlerstribe'),
    summary: [
      'Buidl.so by Buidlerstribe is a global, distributed web3 incubator and community that helps early-stage startups in their 0-1 journey. Startups that show progress get ecosystem benefits: knowledge, network and capital.',
      'I was the UX/UI designer, working on the information architecture and the UI for founders, investors and programs.',
    ],
    year: '2023–2024',
    team: ['UX/UI designer (me)', 'Archived project'],
    links: [],
    hero: { ratio: '16/10', note: 'The Buidl.so landing page hero' },
    sections: [
      {
        id: 'purpose',
        label: 'Purpose',
        heading: 'A home for web3 startups to show progress and get support',
        body: [
          'Founders post regular updates on their startup. The ones that show progress unlock credits for tools, introductions to mentors and investors, and places in programs and demo days.',
          'An "Ask" feature and Request-to-Connect gave them one place to find help with hiring, mentoring, networking and VC connections.',
        ],
        media: [[{ ratio: '16/9', note: 'How it works: knowledge, network and capital for startups that show progress' }]],
      },
      {
        id: 'ia',
        label: 'Information architecture',
        heading: 'Mapping the ecosystem into one product',
        body: ['I organised the product around the startup feed and profile, the ecosystem (programs, credits, the tribe and requests for builders), and separate dashboards for investors and program managers.'],
        media: [[{ ratio: '16/9', note: 'The information architecture: feed, profile, ecosystem and dashboards' }]],
      },
      {
        id: 'ui',
        label: 'UI',
        heading: 'One interface for founders, investors and programs',
        body: ['I designed the screens for each audience across desktop, tablet and phone, along with the states in between: joining the tribe, empty and loading states, and errors.'],
        media: [
          [{ ratio: '16/10', note: 'Startup feed on desktop' }],
          [
            { ratio: '4/5', caption: 'Phone', note: 'Startup feed on phone' },
            { ratio: '4/5', caption: 'Tablet', note: 'Startup feed on tablet' },
          ],
          [{ ratio: '16/10', note: 'Ecosystem page: programs, credits and the tribe' }],
          [
            { ratio: '4/3', note: 'Investor dashboard' },
            { ratio: '4/3', note: 'Program dashboard' },
          ],
          [{ ratio: '16/9', note: 'Join Tribe flow' }],
          [
            { ratio: '4/3', note: 'Empty state' },
            { ratio: '4/3', note: 'Loading state' },
            { ratio: '4/3', note: 'Error or access denied' },
          ],
        ],
      },
      {
        id: 'results',
        label: 'Results',
        heading: 'A growing ecosystem',
        body: ['The landing page reports 1,458+ startups, more than $3.37M in credits disbursed, 408+ value adders and 106+ asks fulfilled.'],
        media: [[{ ratio: '16/5', note: 'The stats strip from the landing page' }]],
      },
    ],
  },
]

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)
