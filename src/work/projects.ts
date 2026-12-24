// Case-study content. A page is rendered from this, so adding a section is adding data.
// Image boxes are numbered 1..N down the page (logo, hero, then each section in order) by CaseStudy.

export type Box = {
  ratio: string // CSS aspect-ratio, e.g. '16/10'
  w?: number // share of the row; [1, 1] is 50/50, [2, 1] is wide + narrow (default 1)
  caption?: string
  note?: string // suggestion shown under the box number until the image is added
  src?: string // image in /public; replaces the number and note (with mock 'compare', the before image)
  dark?: string // the same image for the dark theme; src is then the light one
  after?: string // the after image of a 'compare' slider
  poster?: string // still frame shown before a 'video' loads
  mock?: 'browser' | 'browser-l' | 'browser-r' | 'phone' | 'float' | 'cover' | 'art' | 'compare' | 'video' // how the image is shown; cover fills the box; browser-l/-r: an enlarged window pinned top-left/top-right, cropped by the box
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
  did: string // what I did, shown on the home page
  summary: string[] // intro paragraphs
  team: string[] // lines under "Team"
  links: { label: string; href: string }[]
  logo?: string // square logo in /public, shown in the intro tile
  cover?: { bg: string; fg: string } // home-page cover colours; the drawing is in ProjectCover
  hero: Box
  sections: Section[]
}

// Copy is filled in with the owner project by project; until then each page holds this placeholder.
const placeholder = (slug: string, title: string): Project => ({
  slug,
  title,
  year: '2025',
  did: 'Placeholder: what I did.',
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
    ...placeholder('labs', 'Glitchnobody/Labs'),
    did: 'My UI experiments: 60 blocks, 20 sounds and 5 tools, designed and built solo.',
    logo: '/work/labs/logo.svg',
    cover: { bg: '#fcfbfa', fg: '#0d0d0d' },
    summary: [
      'Glitchnobody/Labs is my collection of UI experiments, from interaction details and UI sounds to the small tools I use in my design process.',
    ],
    year: '2026',
    team: ['Solo project'],
    links: [{ label: 'labs.glitchnobody.com', href: 'https://labs.glitchnobody.com' }],
    hero: { ratio: '16/9', src: '/work/labs/showcase.mp4', poster: '/work/labs/showcase-poster.webp', mock: 'video', alt: 'Labs blocks in use: toasts, a storage donut, a liquid toggle, an image compare, a view switcher, a card stack, a jelly slider and a bar chart' },
    sections: [
      {
        id: 'labs',
        label: 'The collection',
        heading: 'Where ideas get tested before they ship',
        body: [
          'Labs is where I try new ideas before they go into a real project. It holds 60 interactive blocks, 20 UI sounds and 5 small tools that help me work.',
          'When an idea holds up, it moves into a project. When it does not, it stays here as a reference.',
        ],
        media: [[{ ratio: '3846/2404', src: '/work/labs/board.webp', mock: 'cover', alt: 'Twelve blocks from the collection, including an activity heatmap, a radar, a meeting picker and a warp carousel' }]],
      },
      {
        id: 'blocks',
        label: 'Blocks',
        heading: 'Every block is live, adjustable and ready to copy',
        body: [
          'Each block opens on a live stage with its controls beside it. The controls are the component’s own props, so what you tune on the page is what you get in the code.',
          'The source, the sounds it uses and a note on how it works are one tab away. You can copy a prompt or download the files.',
        ],
        media: [
          [{ ratio: '16/10', src: '/work/labs/block.webp', dark: '/work/labs/block-dark.webp', mock: 'browser', alt: 'The storage donut block on its stage, with its controls on the right' }],
          [{ ratio: '16/10', src: '/work/labs/code.webp', dark: '/work/labs/code-dark.webp', mock: 'browser', alt: 'The code tab for the same block: install, usage, code, sounds and how it works' }],
        ],
      },
      {
        id: 'system',
        label: 'Design system',
        heading: 'Sixty experiments, one set of rules',
        body: [
          'Every block started as a short written spec: how it looks, how it behaves, what it does for keyboard, touch and reduced motion, and how it sounds.',
          'They share one set of colours, corners, type and shadows, so each one works in light and dark. Only the motion is tuned block by block.',
        ],
        media: [],
      },
      {
        id: 'sounds',
        label: 'Sounds',
        heading: 'Small sounds, kept quiet',
        body: ['Every block makes a sound when you use it. All 60 share a library of 20, kept soft and levelled to the same quiet volume. Each sound has its own page with the waveform, the blocks that use it and the file.'],
        media: [[{ ratio: '16/10', src: '/work/labs/sound.webp', dark: '/work/labs/sound-dark.webp', mock: 'browser', alt: 'The page for the join sound: its waveform, a player and the blocks that use it' }]],
      },
      {
        id: 'tools',
        label: 'Tools',
        heading: 'The tools I kept needing',
        body: ['Five tools came out of my own design work: colour palettes with contrast checks, gradients, type scales, QR codes and image dithering.'],
        media: [
          [{ ratio: '4/3', src: '/work/labs/palette.webp', dark: '/work/labs/palette-dark.webp', mock: 'browser-l', alt: 'The colour palette tool with a blue scale' }, { ratio: '4/3', src: '/work/labs/gradient.webp', dark: '/work/labs/gradient-dark.webp', mock: 'browser-l', alt: 'The gradient tool' }],
          [{ ratio: '4/3', src: '/work/labs/type.webp', dark: '/work/labs/type-dark.webp', mock: 'browser-l', alt: 'The type scale tool' }, { ratio: '4/3', src: '/work/labs/dither.webp', dark: '/work/labs/dither-dark.webp', mock: 'browser-l', alt: 'The dither tool on a painting of a fox in a meadow' }],
        ],
      },
    ],
  },
  {
    ...placeholder('hexa-shifts', 'Hexa Shifts'),
    did: 'Led product and redesigned the full UX and UI of an AI-native workforce CRM.',
    summary: [
      'Hexa Shifts is an AI-native CRM for workforce management, built for large-scale events and assembly lines.',
      'I redesigned its entire UX and UI, so everyday compliance and workforce tasks run on AI and people only see the alerts and high-value actions that need them.',
    ],
    year: '2026',
    team: ['Product lead (me)', 'A product of Sciaxo Labs'],
    links: [{ label: 'Book a call', href: 'https://sciaxolabs.com' }],
    logo: '/work/hexa-shifts/logo.svg',
    cover: { bg: '#4f46e5', fg: '#fff' },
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
            { ratio: '4/3', note: 'Insight 1: manual tasks piling up (a long task or approvals table)', src: '/work/hexa-shifts/old-table.webp', mock: 'browser-l', alt: 'The old attendance list, edited row by row' },
            { ratio: '4/3', note: 'Insight 2: an important alert buried among routine items', src: '/work/hexa-shifts/old-dashboard.webp', mock: 'browser-l', alt: 'The old dashboard with eight equal cards, one marked requires attention' },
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
        media: [[{ ratio: '1690/793', note: 'Workflow diagram of the product', src: '/work/hexa-shifts/ia-flow.svg', dark: '/work/hexa-shifts/ia-flow-dark.svg', mock: 'cover', alt: 'A workflow diagram: shifts, staff and live signals moving from fixture import through scheduling, check-in and a staffing check to approval and payroll' }]],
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
            { ratio: '4/3', note: 'One key component up close, with its states (table row or status tag)', src: '/work/hexa-shifts/table.webp', mock: 'browser-l', alt: 'The attendance table with late, early and awaiting status tags' },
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
            { ratio: '3/2', w: 2, note: 'A view of what the AI handled for the user', src: '/work/hexa-shifts/live-ops.webp', mock: 'browser-l', alt: 'Live Operations: zone presence tiles and live alerts' },
            { ratio: '3/4', note: 'An alert detail, or a phone view', src: '/work/hexa-shifts/phone-inbox.webp', mock: 'phone', alt: 'The inbox on a phone' },
          ],
        ],
      },
      {
        id: 'results',
        label: 'Results',
        heading: 'Faster to act, lighter to navigate',
        body: ['After the changes shipped, time to action on the most important tasks improved by 30%, and the navigation shrank by half, with every feature and its usability kept.'],
        media: [],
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
    ...placeholder('kili', 'Kili'),
    did: 'Led product and designed the UI and component library of an ad marketplace for AI agents.',
    summary: [
      'Kili turns an AI agent’s idle time into an ad marketplace. Developers earn 50% of net ad revenue whenever their agent is thinking, and advertisers get labelled, relevant suggestions inside AI answers.',
      'As product lead I shaped the product and its design system, with the component library and UI style as the core of the work.',
    ],
    year: '2026',
    team: ['Product lead (me)', 'Archived project'],
    links: [],
    logo: '/work/kili/logo.svg',
    cover: { bg: '#050506', fg: '#fafafa' },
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
            { ratio: '4/3', caption: 'For advertisers', note: 'Advertiser overview', src: '/work/kili/adv-overview.webp', mock: 'browser-l', alt: 'The advertiser overview in dark mode' },
            { ratio: '4/3', caption: 'For developers', note: 'Developer earnings', src: '/work/kili/dev-earnings.webp', mock: 'browser-l', alt: 'The developer earnings page in dark mode' },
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
        media: [
          [{ ratio: '1381/548', caption: 'Developer', note: 'Developer IA', src: '/work/kili/ia-developer.webp', dark: '/work/kili/ia-developer-dark.webp', mock: 'cover', alt: 'The developer information architecture: Home, Surfaces, Monetization and Account, down to the widget level' }],
          [{ ratio: '1554/1186', caption: 'Advertiser', note: 'Advertiser IA', src: '/work/kili/ia-advertiser.webp', dark: '/work/kili/ia-advertiser-dark.webp', mock: 'cover', alt: 'The advertiser information architecture: Home, Campaigns, Tracking, Billing and Account, down to the widget level' }],
        ],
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
          [{ ratio: '1600/1496', note: 'Component moodboard', src: '/work/kili/components-board.webp', mock: 'cover', alt: 'A moodboard of Kili components: API status heartbeats, KPI tiles, charts, an open dropdown and calendar, buttons, badges, alert rows and cards' }],
        ],
      },
      {
        id: 'style',
        label: 'UI style',
        heading: 'A glossy, clear look for a data-heavy product',
        body: ['The style runs on shared colour variables in light and dark mode (shown here in dark), Satoshi for headings and Work Sans for body text, and a glossy shimmer ring on the main buttons so actions stand out against dense data.'],
        media: [
          [{ ratio: '1130/469', note: 'Colour palette', src: '/work/kili/palette.svg', mock: 'art', alt: 'The dark-mode colour palette' }],
        ],
      },
      {
        id: 'screens',
        label: 'Screens',
        heading: 'Built from the library',
        body: ['The final screens are assembled from the library: an overview that answers "is my money working" at a glance, a campaign wizard, and the developer earnings and payout settings.'],
        media: [
          [{ ratio: '16/10', note: 'Campaigns', src: '/work/kili/adv-campaigns.webp', mock: 'browser', alt: 'The campaigns page in card view: each campaign with its status, spend and performance' }],
          [
            { ratio: '3/2', w: 2, note: 'Create Campaign wizard', src: '/work/kili/adv-new.webp', mock: 'browser-l', alt: 'Step one of the Create Campaign wizard' },
            { ratio: '3/4', note: 'Developer earnings', src: '/work/kili/phone-earnings.webp', mock: 'phone', alt: 'Developer earnings and payout on a phone' },
          ],
        ],
      },
      {
        id: 'learnings',
        label: 'Learnings',
        heading: 'Learning how agent harnesses work',
        body: ['Kili lives inside AI agents, so I learned how agent harnesses work and made extensions for them. That is how an ad can appear while an agent is thinking without touching the answer.'],
        media: [[{ ratio: '1146/598', caption: 'Concept: shipping the ad placement from inside Claude Code', note: 'Kili inside a harness', src: '/work/kili/concept.webp', mock: 'cover', alt: 'Concept shot: VS Code with Claude Code wiring Kili into an app, and a Kili ad while it works' }]],
      },
    ],
  },
  {
    ...placeholder('scribble', 'Scribble'),
    did: 'Led product and designed both sides of an AI visibility platform.',
    logo: '/work/scribble/logo.svg',
    cover: { bg: '#cbf36c', fg: '#14180a' },
    summary: [
      'Scribble is a B2B startup product that gets brands cited in AI answers. Businesses audit where they are invisible, create content to close the gap, and pay a network of 50,000 creators to amplify it.',
      'It has two sides: a dashboard for businesses and an app for creators. As product lead I designed both and the whole workflow between them.',
    ],
    year: '2026',
    team: ['Product lead (me)', '2 Frontend developers', '1 Backend developer', 'Archived project'],
    links: [],
    hero: { ratio: '16/9', src: '/work/scribble/showcase.mp4', poster: '/work/scribble/showcase-poster.webp', mock: 'video', alt: 'A walkthrough of the Scribble design' },
    sections: [
      {
        id: 'problem',
        label: 'Problem',
        heading: 'Customers ask AI first, and most brands are not in the answer',
        body: [
          'AI does not rank pages. It builds answers from citations: credible third-party sources that name your brand. A perfect site and strong domain authority can still be invisible to it.',
          '60% of US adults now read AI-generated search answers (Pew, 2026), and a live exchange we tested appeared in just 1% of its buyers’ queries.',
        ],
        media: [[{ ratio: '16/9', note: 'The pitch deck problem slide', src: '/work/scribble/problem.webp', mock: 'cover', alt: 'A pitch deck slide: AI is 15% of search but only 1% of budgets' }]],
      },
      {
        id: 'research',
        label: 'Research',
        heading: 'A custom GEO agency, delivered in one product',
        body: [
          'I started with user research and a competitor analysis. GEO has three jobs: monitor, audit and create content. The field crowds the first two, and Scribble is the only platform that also distributes with creators, who generate most of the AI mentions.',
        ],
        media: [
          [{ ratio: '3040/1540', caption: 'Competitor analysis', note: 'The competitor table (Profound, Peec, daydream, Gushwork, CrowdReply)', src: '/work/scribble/rivals.webp', mock: 'art', alt: 'A table of what each competitor covers: Scribble is the only one with monitoring, audits, content, creators and ads' }],
          [{ ratio: '1600/650', note: 'User research: the key insights or interview notes', src: '/work/scribble/research.svg', dark: '/work/scribble/research-dark.svg', mock: 'cover', alt: 'What search optimizers and brand managers want, and what each does next' }],
        ],
      },
      {
        id: 'workflow',
        label: 'Workflow',
        heading: 'Audit, create, amplify. One loop across two sides',
        body: [
          'A business audits the queries it is losing, generates citation-ready pages, and turns its biggest gaps into bounties. Creators pick up those bounties, write for the queries, and submit their links. The business pays only when AI cites the work.',
        ],
        media: [[{ ratio: '1600/740', note: 'The whole workflow diagram: business side, creator side and what passes between them', src: '/work/scribble/workflow.svg', dark: '/work/scribble/workflow-dark.svg', mock: 'cover', alt: 'The workflow loop: audit, create, post a bounty, pick it up, submit a link, get cited, pay per citation' }]],
      },
      {
        id: 'business',
        label: 'Business UI',
        heading: 'One dashboard for AI visibility',
        body: ['The business side tracks citation share by model, topic and time, shows who AI recommends instead of you, and turns gaps into content and campaigns.'],
        media: [
          [{ ratio: '16/10', note: 'Overview: visibility by model, over time', src: '/work/scribble/overview.webp', mock: 'browser', alt: 'The overview: total visibility, a timeline and a score for each AI model' }],
          [
            { ratio: '4/3', note: 'Queries insight: tracked queries and visibility', src: '/work/scribble/queries.webp', mock: 'browser-l', alt: 'Tracked queries beside the visibility of the selected one' },
            { ratio: '4/3', note: 'Competitor insight: who AI recommends instead of you', src: '/work/scribble/competitors.webp', mock: 'browser-l', alt: 'A brand compared with a competitor across six AI models' },
          ],
          [
            { ratio: '4/3', note: 'Conversation Radar: threads where your brand should appear', src: '/work/scribble/radar.webp', mock: 'browser-l', alt: 'Conversation Radar: unread threads by type and source' },
            { ratio: '4/3', note: 'Content Hub: citation-ready pages', src: '/work/scribble/content-hub.webp', mock: 'browser-l', alt: 'The Content Hub: generated articles in batches' },
          ],
          [{ ratio: '16/9', note: 'Managing a campaign and bounties, with submissions', src: '/work/scribble/campaign.webp', mock: 'browser', alt: 'Managing a campaign: brief, FAQs, platforms, categories and the budget left' }],
        ],
      },
      {
        id: 'creators',
        label: 'Creator UI',
        heading: 'A separate app for the people who write',
        body: ['Creators see the open bounties, submit their posts from any social platform, and track what they have been paid for. It is a different audience with a different job, so it has its own, simpler interface, on desktop and on phones.'],
        media: [
          [{ ratio: '16/10', note: 'Creator dashboard: open bounties', src: '/work/scribble/bounties.webp', mock: 'browser', alt: 'The creator dashboard: open bounties beside a leaderboard' }],
          [
            { ratio: '4/3', note: 'A bounty in detail', src: '/work/scribble/bounty.webp', mock: 'browser-r', alt: 'A bounty in detail: the brief, the reward and where to submit' },
            { ratio: '4/3', note: 'Submit flow: paste a link, import from socials', src: '/work/scribble/submit.webp', mock: 'browser-r', alt: 'The submit panel with a link pasted and a category chosen' },
          ],
          [
            { ratio: '4/5', note: 'Mobile: home', src: '/work/scribble/phone-home.webp', mock: 'phone', alt: 'Open bounties on a phone' },
            { ratio: '4/5', note: 'Mobile: bounty', src: '/work/scribble/phone-bounty.webp', mock: 'phone', alt: 'A bounty on a phone' },
            { ratio: '4/5', note: 'Mobile: submission', src: '/work/scribble/phone-submit.webp', mock: 'phone', alt: 'Submitting an entry on a phone' },
          ],
        ],
      },
      {
        id: 'system',
        label: 'Design system',
        heading: 'One component library behind both sides',
        body: ['Both products are built from the same component library, so the two sides feel related while staying different. It also covers the states in between: skeleton loading, onboarding walkthroughs, limit modals and emails.'],
        media: [
          [{ ratio: '3024/1745', note: 'Component library overview', src: '/work/scribble/components.webp', mock: 'cover', alt: 'Scribble components: gauges, timelines, stat cards, tags, tabs and buttons' }],
          [
            { ratio: '4/3', note: 'Skeleton loading states', src: '/work/scribble/skeleton.webp', mock: 'browser-l', alt: 'The creator app while bounties load' },
            { ratio: '4/3', note: 'Onboarding walkthrough or checklist', src: '/work/scribble/walkthrough.webp', mock: 'float', alt: 'The welcome walkthrough, on the step about analyzing queries' },
          ],
        ],
      },
      {
        id: 'results',
        label: 'Results',
        heading: 'From invisible to recommended in 90 days',
        body: ['For one live client, AI citation share grew from 1% to 25% across 24 priority queries in three months. Across all clients, creators have had 6,000+ pieces cited across AI assistants.'],
        media: [[{ ratio: '1600/660', caption: 'Citation share over the first three months', note: 'The citation share chart from the case study', src: '/work/scribble/results.svg', dark: '/work/scribble/results-dark.svg', mock: 'cover', alt: 'Citation share at the start, 1%, and in month three, 25%' }]],
      },
      {
        id: 'learnings',
        label: 'Learnings',
        heading: 'Designing for scale and for many personas',
        body: ['I learned to design for scale and for several kinds of people at once: businesses, creators and admins all use one product in different ways, so every decision had to hold up across all of them.'],
        media: [[{ ratio: '1600/660', note: 'The personas side by side: business, creator, admin', src: '/work/scribble/personas.svg', dark: '/work/scribble/personas-dark.svg', mock: 'cover', alt: 'Three personas: business, creator and admin' }]],
      },
    ],
  },
  {
    ...placeholder('buidlerstribe', 'Buidlerstribe'),
    did: 'Designed the UX and UI of a web3 incubator for founders, investors and programs.',
    logo: '/work/buidlerstribe/logo.svg',
    cover: { bg: '#ea0b69', fg: '#fff' },
    summary: [
      'Buidl.so by Buidlerstribe is a global, distributed web3 incubator and community that helps early-stage startups in their 0-1 journey. Startups that show progress get ecosystem benefits: knowledge, network and capital.',
      'I was the UX/UI designer, working on the information architecture and the UI for founders, investors and programs.',
    ],
    year: '2023–2024',
    team: ['UX/UI designer (me)', 'Archived project'],
    links: [],
    hero: { ratio: '16/9', src: '/work/buidlerstribe/showcase.mp4', poster: '/work/buidlerstribe/showcase-poster.webp', mock: 'video', alt: 'A walkthrough of the Buidl.so design' },
    sections: [
      {
        id: 'purpose',
        label: 'Purpose',
        heading: 'A home for web3 startups to show progress and get support',
        body: [
          'Founders post regular updates on their startup. The ones that show progress unlock credits for tools, introductions to mentors and investors, and places in programs and demo days.',
          'An "Ask" feature and Request-to-Connect gave them one place to find help with hiring, mentoring, networking and VC connections.',
        ],
        media: [[{ ratio: '1224/1098', note: 'How it works: knowledge, network and capital for startups that show progress', src: '/work/buidlerstribe/offerings.webp', mock: 'cover', alt: 'The offerings: asks, programs, Request-to-Connect, tool credits and automated updates' }]],
      },
      {
        id: 'ia',
        label: 'Information architecture',
        heading: 'Mapping the ecosystem into one product',
        body: ['I organised the product around the startup feed and profile, the ecosystem (programs, credits, the tribe and requests for builders), and separate dashboards for investors and program managers.'],
        media: [[{ ratio: '1520/690', note: 'The information architecture: feed, profile, ecosystem and dashboards', src: '/work/buidlerstribe/ia.svg', dark: '/work/buidlerstribe/ia-dark.svg', mock: 'cover', alt: 'The information architecture: startup, ecosystem, dashboards and account' }]],
      },
      {
        id: 'ui',
        label: 'UI',
        heading: 'One interface for founders, investors and programs',
        body: ['I designed the screens for each audience across desktop, tablet and phone, along with the states in between: joining the tribe, empty and loading states, and errors.'],
        media: [
          [{ ratio: '16/10', note: 'Startup feed on desktop', src: '/work/buidlerstribe/feed.webp', mock: 'browser', alt: 'The startup feed with stats and a summary beside it' }],
          [
            { ratio: '4/5', caption: 'Phone', note: 'Startup feed on phone', src: '/work/buidlerstribe/feed-phone.webp', mock: 'phone', alt: 'The startup feed on a phone' },
            { ratio: '4/5', caption: 'Tablet', note: 'Startup feed on tablet', src: '/work/buidlerstribe/feed-tablet.webp', mock: 'browser', alt: 'The startup feed on a tablet' },
          ],
          [{ ratio: '16/10', note: 'Ecosystem page: programs, credits and the tribe', src: '/work/buidlerstribe/ecosystem.webp', mock: 'browser', alt: 'The programs page: a featured program, search and program cards' }],
          [
            { ratio: '4/3', note: 'Investor dashboard', src: '/work/buidlerstribe/investor.webp', mock: 'browser-l', alt: 'The investor dashboard: top startups and their updates' },
            { ratio: '4/3', note: 'Program dashboard', src: '/work/buidlerstribe/manager.webp', mock: 'browser-l', alt: 'The program manager dashboard: actions, startup insights and mentor distribution' },
          ],
          [{ ratio: '1600/700', note: 'Join Tribe flow', src: '/work/buidlerstribe/join.webp', mock: 'cover', alt: 'Joining the tribe in three steps: join, share your expertise, get found' }],
          [
            { ratio: '4/3', note: 'Empty state', src: '/work/buidlerstribe/empty.webp', mock: 'float', alt: 'The empty updates state' },
            { ratio: '4/3', note: 'Loading state', src: '/work/buidlerstribe/loading.webp', mock: 'browser', alt: 'The loading state' },
            { ratio: '4/3', note: 'Error or access denied', src: '/work/buidlerstribe/denied.webp', mock: 'browser', alt: 'The access denied page' },
          ],
        ],
      },
      {
        id: 'results',
        label: 'Results',
        heading: 'A growing ecosystem',
        body: ['The landing page reports 1,458+ startups, more than $3.37M in credits disbursed, 408+ value adders and 106+ asks fulfilled.'],
        media: [[{ ratio: '2102/306', note: 'The stats strip from the landing page', src: '/work/buidlerstribe/stats.webp', mock: 'cover', alt: '1458+ startups, $3,371,996+ credits disbursed, 408+ value adders, 106+ asks fulfilled' }]],
      },
    ],
  },
]

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)
