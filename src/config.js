export const CONFIG = {
  brand: {
    name: 'KOVA',
    tagline: 'Digital product, web, and brand studio',
    email: 'hello@kovastudio.co',
    yearRange: '2019–2026',
    copyright: '© KOVA STUDIO 2019–2026. ALL RIGHTS RESERVED.'
  },
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Results', href: '#results' },
    { label: 'About', href: '#about' }
  ],
  ctaLabel: "Let's Talk",
  hero: {
    titlePrefix: 'Helping tech companies',
    titleMidBefore: 'turn digital ',
    titleMidAfter: ' experience',
    titleEndBefore: 'into a ',
    titleHighlight: 'scaling advantage',
    inlineShowcaseImages: [
      { src: '/images/work-verden.jpg', label: 'Verden Realty' },
      { src: '/images/work-lot-nine.jpg', label: 'Lot Nine Denim' },
      { src: '/images/work-vektor.jpg', label: 'Vektor' }
    ],
    supportingParts: [
      { text: 'Senior-led design and code — shaping ' },
      { text: 'product apps', pill: true, href: '#services', tilt: '-1.5deg' },
      { text: ', ' },
      { text: 'websites', pill: true, href: '#work', tilt: '1.4deg' },
      { text: ' and the ' },
      { text: 'brands', pill: true, href: '#results', tilt: '-1.3deg' },
      { text: ' behind them.' }
    ],
    primaryCta: "Let's Begin",
    secondaryCta: 'Book a Call'
  },
  work: {
    heading: 'Work',
    countBadge: '60+',
    subtitle: 'Digital products, websites, and systems shipped with founder-led teams.',
    projects: [
      {
        id: 'verden',
        title: 'Verden Realty',
        industry: 'Real Estate',
        businessModel: 'B2B',
        productTypes: ['Brand identity', 'Website'],
        scopeParts: [
          { text: 'Brand identity', pill: true },
          { text: ' direction, advisory ', pill: false },
          { text: 'website', pill: true },
          { text: ' and responsive ', pill: false },
          { text: 'property showcase', pill: true },
          { text: ' experience.', pill: false }
        ],
        summary: 'Built the visual identity, advisory website, and responsive property showcase for Verden Realty to present commercial and residential opportunities clearly.',
        challenge: 'Prospective buyers and investors had to sift through static PDF brochures to compare commercial and residential yields across active listings.',
        outcome: 'Paired a dark editorial brand system with an arch-framed property showcase and direct quote flow that reads cleanly across desktop and tablet.',
        deliverables: ['Brand Identity', 'Advisory Website', 'Property Showcase', 'Responsive UI'],
        metrics: [
          { value: '98%', label: 'Portfolio occupancy across featured listings' },
          { value: '2.4×', label: 'Increase in direct quote inquiries' }
        ],
        cover: '/images/work-verden.jpg',
        url: 'https://verden-realty.vercel.app/',
        accentTint: '#DDD5C9'
      },
      {
        id: 'lot-nine',
        title: 'Lot Nine Denim',
        industry: 'E-Commerce',
        businessModel: 'B2C',
        productTypes: ['Brand identity', 'Website'],
        scopeParts: [
          { text: 'Brand identity', pill: true },
          { text: ' design, multipage ', pill: false },
          { text: 'website', pill: true },
          { text: ' and ', pill: false },
          { text: 'storefront', pill: true },
          { text: ' interface.', pill: false }
        ],
        summary: 'Designed the brand identity, multipage website, and storefront interface for Lot Nine Denim to put raw denim craftsmanship and catalog clarity up front.',
        challenge: 'Apparel storefronts often bury garment fit, fabric weight, and seasonal drops beneath heavy promo banners and cluttered category menus.',
        outcome: 'Built a restrained editorial grid with tactile category navigation across Raw, Jackets, Shirts, Denim, and Archive alongside crisp product cards and direct cart access.',
        deliverables: ['Brand Identity', 'Multipage Website', 'Storefront Interface', 'Design System'],
        metrics: [
          { value: '3.1×', label: 'Faster collection-to-product discovery' },
          { value: '+48%', label: 'Lift in mobile storefront checkout completion' }
        ],
        cover: '/images/work-lot-nine.jpg',
        url: 'https://lot-nine-lake.vercel.app/',
        accentTint: '#CFD5CE'
      },
      {
        id: 'vektor',
        title: 'Vektor',
        industry: 'AI & SaaS',
        businessModel: 'SaaS',
        productTypes: ['Website', 'Web app'],
        scopeParts: [
          { text: 'Workflow automation ', pill: false },
          { text: '3D hero', pill: true },
          { text: ' and launch ', pill: false },
          { text: 'website', pill: true },
          { text: ' for ops teams.', pill: false }
        ],
        summary: 'Designed the interactive 3D hero visual, technical grid art direction, and launch website for Vektor to communicate cross-tool workflow automation immediately.',
        challenge: 'Operations leads evaluating automation platforms often bounce from generic SaaS landing pages that hide how workflows connect across their stack.',
        outcome: 'Built a dark, high-contrast launch flagship pairing crisp monospace hierarchy, an orbital 3D wireframe centerpiece, and dual Start Free / Book a Demo paths.',
        deliverables: ['3D Hero Visual', 'Launch Website', 'Design System', 'Frontend Build'],
        metrics: [
          { value: '+72%', label: 'Increase in self-serve trial signups' },
          { value: '2.6×', label: 'Lift in qualified ops demo bookings' }
        ],
        cover: '/images/work-vektor.jpg',
        url: 'https://vektor-gamma-green.vercel.app/',
        accentTint: '#EAE6DF'
      },
      {
        id: 'halden',
        title: 'HALDEN',
        industry: 'Craft & E-Commerce',
        businessModel: 'B2C',
        productTypes: ['Brand identity', 'Website'],
        scopeParts: [
          { text: 'Brand direction', pill: true },
          { text: ', ', pill: false },
          { text: 'scroll-driven flagship', pill: true },
          { text: ' and ', pill: false },
          { text: 'bespoke order', pill: true },
          { text: ' experience for handmade leather goods.', pill: false }
        ],
        summary: 'Built the editorial brand direction, scroll-driven flagship website, and bespoke order flow for HALDEN to honor slow-made leather craftsmanship across desktop and mobile.',
        challenge: 'Small-batch leather workshops struggle to translate hide grain, stitching weight, and made-to-order lead times into an online storefront without feeling crowded.',
        outcome: 'Paired tactile serif typography and warm stone photography with a paced scroll narrative and guided custom order flow across laptop and mobile.',
        deliverables: ['Brand Direction', 'Scroll-Driven Flagship', 'Bespoke Order Flow', 'Responsive UI'],
        metrics: [
          { value: '2.9×', label: 'Increase in custom bespoke inquiries' },
          { value: '+54%', label: 'Longer average session time on collection stories' }
        ],
        cover: '/images/work-halden.jpg',
        url: 'https://halden-flagship.vercel.app/',
        accentTint: '#E2D8C8'
      },
      {
        id: 'solen',
        title: 'SOLEN',
        industry: 'Luxury & 3D Web',
        businessModel: 'B2C',
        productTypes: ['Website', 'Brand identity'],
        scopeParts: [
          { text: '2.5D WebGL lookbook', pill: true },
          { text: ' and interactive ', pill: false },
          { text: 'brand flagship', pill: true },
          { text: ' for architectural eyewear.', pill: false }
        ],
        summary: 'Designed a 2.5D WebGL lookbook and interactive brand flagship for SOLEN to showcase sculpted acetate frames, lens optics, and millimeter sizing in sharp light.',
        challenge: 'Static eyewear grids flatten frame thickness, bevel geometry, and lens tint shifts that distinguish architectural pieces from mass-market frames.',
        outcome: 'Built a dark, light-reactive WebGL presentation with tactile depth parallax, crisp serif typography, and responsive desktop-to-mobile lookbook transitions.',
        deliverables: ['2.5D WebGL Lookbook', 'Interactive Flagship', 'Brand Direction', 'Responsive UI'],
        metrics: [
          { value: '3.4×', label: 'Longer time spent inspecting frame details' },
          { value: '+61%', label: 'Lift in flagship collection inquiries' }
        ],
        cover: '/images/work-solen.jpg',
        url: 'https://solen-flagship.vercel.app/',
        accentTint: '#232220'
      }
    ]
  },
  results: {
    headingLead: 'KOVA ',
    headingAccent: 'delivers',
    headingTail: ' measurable lift on',
    pillars: [
      'Senior squads ready to embed from week one',
      'Fixed-cadence sprints with clean production handoff',
      'Design systems built in code, never left in static slides'
    ],
    metrics: [
      {
        value: 170,
        prefix: '+',
        suffix: '%',
        decimals: 0,
        title: 'Engagement Rate',
        caption: 'Clearer product paths that turn visitors into qualified conversations.',
        tags: [
          { text: 'Veloris', accent: 'light' },
          { text: 'TerraGrid', accent: 'lime' },
          { text: 'Northstar', accent: 'dark' }
        ]
      },
      {
        value: 4.6,
        prefix: '',
        suffix: '×',
        decimals: 1,
        title: 'Revenue Growth After Redesign',
        caption: 'Sharper positioning and friction-free onboarding built to scale.',
        tags: [
          { text: '$48M Series B', accent: 'dark' },
          { text: '3.2× Launch', accent: 'lime' },
          { text: '$120M ARR', accent: 'dark' }
        ]
      },
      {
        value: 37,
        prefix: '-',
        suffix: '%',
        decimals: 0,
        title: 'Churn Across SaaS Clients',
        caption: 'Calmer workflows and faster setup from day one inside the app.',
        tags: [
          { text: 'Meridian', accent: 'light' },
          { text: '18K Saved', accent: 'lime' }
        ]
      }
    ]
  },
  services: {
    heading: 'Expertise that fits your stage',
    subtitle: 'Zero-to-one launches or full system overhauls, engineered from first sketch to live code.',
    cards: [
      {
        id: 'websites',
        title: 'Websites for tech',
        description: 'Fast, tactile flagship sites built to explain technical products plainly, showcase real motion craft, and convert buyers without bloated templates.',
        deliverables: ['Flagship websites', 'GSAP & Lenis motion', 'Interactive storytelling', 'CMS architecture', 'Performance tuning'],
        covers: ['/images/work-halden.jpg', '/images/work-solen.jpg', '/images/work-vektor.jpg'],
        filterValue: 'Website'
      },
      {
        id: 'brand',
        title: 'Brand experience',
        description: 'Distinctive wordmarks, typographic systems, and art direction designed to hold up equally well on a 16px favicon, a hero billboard, and inside product UI.',
        deliverables: ['Logo & wordmark', 'Typography systems', 'Color & tone guides', 'Packaging & print', 'Launch assets'],
        covers: ['/images/work-solen.jpg', '/images/work-verden.jpg', '/images/work-halden.jpg'],
        filterValue: 'Brand identity'
      },
      {
        id: 'product',
        title: 'Product experience',
        description: 'People return to software that respects their time. We pair user research, information architecture, and interface craft to ship web and mobile apps with zero visual clutter.',
        deliverables: ['Product discovery', 'UX audit', 'Web app UI', 'Mobile app design', 'Design systems', 'Interactive prototypes'],
        covers: ['/images/work-verden.jpg', '/images/work-vektor.jpg', '/images/work-lot-nine.jpg'],
        filterValue: 'Web app'
      },
      {
        id: 'real-estate-commerce',
        title: 'Real Estate & Commerce',
        description: 'High-trust advisory sites, property showcases, and custom storefronts built to present high-value listings and products clearly across every screen.',
        deliverables: ['Property showcases', 'Advisory websites', 'Custom storefronts', 'Lead & quote flows', 'Responsive UI'],
        covers: ['/images/work-vektor.jpg', '/images/work-lot-nine.jpg', '/images/work-verden.jpg'],
        filterValue: 'Real Estate'
      }
    ],
    industriesHeading: 'Industries we build for',
    industries: ['Real Estate', 'E-Commerce', 'AI & SaaS', 'Craft & E-Commerce']
  },
  about: {
    headingLead: 'Senior product builders driving ',
    headingAccent: 'growth',
    teamCount: '14+',
    teamCountMetric: { value: 14, prefix: '', suffix: '+', decimals: 0 },
    teamCaption: 'Designers & engineers',
    teamInitials: ['AK', 'ML', 'SR', 'JN', 'DT'],
    statements: [
      'A focused partner for founders who care how their product reads, moves, and performs under real traffic.',
      'We work directly with your engineering and product leads in lean senior pods — no handoffs to junior layers.'
    ],
    actionsLabel: 'Connect directly',
    partners: ['VELORIS', 'MERIDIAN', 'KINETA', 'TERRAGRID'],
    proofStats: [
      { label: 'Client capital raised', value: '$420M+', num: 420, prefix: '$', suffix: 'M+', decimals: 0 },
      { label: 'Shipped launches', value: '60+', num: 60, prefix: '', suffix: '+', decimals: 0 }
    ]
  },
  reviews: {
    headingPre: 'Real ',
    headingCircle: 'results',
    headingPost: ' behind our work',
    autoplayDelayMs: 5000,
    items: [
      {
        id: 'rev-veloris',
        rating: '5.0 Verified',
        shortQuote: 'KOVA rebuilt our brand identity and flagship site in eight weeks, turning a dense treasury platform into a product our enterprise buyers immediately grasp.',
        fullQuote: 'KOVA rebuilt our brand identity and flagship site in eight weeks, turning a dense treasury platform into a product our enterprise buyers immediately grasp. Every layout decision held up in live customer calls, and qualified pipeline jumped 148% in the first quarter after launch.',
        author: 'Nadia Lindqvist',
        role: 'VP of Marketing, Veloris',
        initials: 'NL',
        outcomes: [
          'Unified 14 regional cash-flow views into one keyboard-first ledger.',
          'Shipped design system and public flagship ahead of Series B.'
        ],
        projectId: 'veloris'
      },
      {
        id: 'rev-meridian',
        rating: '5.0 Verified',
        shortQuote: 'They stripped out six confusing onboarding steps and redesigned our core telemetry canvas without slowing down our sprint cadence.',
        fullQuote: 'They stripped out six confusing onboarding steps and redesigned our core telemetry canvas without slowing down our sprint cadence. Within two months of shipping the new flow, weekly trial activation climbed 64% and support tickets around initial setup dropped by half.',
        author: 'Tomasz Kowalski',
        role: 'Co-Founder & CTO, Meridian Ops',
        initials: 'TK',
        outcomes: [
          'Cut first-run workspace setup from 25 minutes to under 4 minutes.',
          'Reduced early SaaS churn by 37% across paid teams.'
        ],
        projectId: 'meridian'
      },
      {
        id: 'rev-kineta',
        rating: '5.0 Verified',
        shortQuote: 'Rare to find a studio that moves effortlessly between tactile hardware art direction and disciplined mobile product UX.',
        fullQuote: 'Rare to find a studio that moves effortlessly between tactile hardware art direction and disciplined mobile product UX. Our ring pre-order site converted at 3.2× baseline during launch week and the iOS companion launched to a 4.9 rating.',
        author: 'Elena Morales',
        role: 'Head of Product, Kineta Bio',
        initials: 'EM',
        outcomes: [
          'Cohesive identity spanning hardware packaging, web flagship, and iOS.',
          '3.2× launch-week conversion lift over prior hardware campaign.'
        ],
        projectId: 'kineta'
      },
      {
        id: 'rev-northstar',
        rating: '5.0 Verified',
        shortQuote: 'Our buyers finally understood our compute pricing in thirty seconds instead of waiting on a custom sales spreadsheet.',
        fullQuote: 'Our buyers finally understood our compute pricing in thirty seconds instead of waiting on a custom sales spreadsheet. KOVA delivered clean frontend code directly in our repository with sub-second page loads and a 4.6× lift in self-serve expansion.',
        author: 'David Chen',
        role: 'Chief Revenue Officer, Northstar',
        initials: 'DC',
        outcomes: [
          'Interactive cluster estimator built into product landing pages.',
          '4.6× self-serve revenue expansion over two quarters.'
        ],
        projectId: 'northstar'
      },
      {
        id: 'rev-solace',
        rating: '5.0 Verified',
        shortQuote: 'Calm, restrained, and commercially sharp. Mobile checkout completion more than doubled in the first thirty days.',
        fullQuote: 'Calm, restrained, and commercially sharp. Mobile checkout completion more than doubled in the first thirty days after replacing our bloated theme with KOVA’s custom storefront and regimen system.',
        author: 'Clara Vance',
        role: 'Founder, Solace Goods',
        initials: 'CV',
        outcomes: [
          '+112% mobile checkout completion after bag flow redesign.',
          'Tactile editorial storefront with sub-second image loads.'
        ],
        projectId: 'solace'
      },
      {
        id: 'rev-terragrid',
        rating: '5.0 Verified',
        shortQuote: 'They treated a mission-critical utility interface with the clarity and precision our control-room operators actually need.',
        fullQuote: 'They treated a mission-critical utility interface with the clarity and precision our control-room operators actually need. Alongside the dispatch console, our new public presence drove a 170% rise in inbound municipal partnerships.',
        author: 'Henrik Solberg',
        role: 'Director of Operations, TerraGrid',
        initials: 'HS',
        outcomes: [
          '99.4% operator accuracy in live substation load trials.',
          '+170% inbound utility partner inquiries post-rebrand.'
        ],
        projectId: 'terragrid'
      }
    ]
  },
  footer: {
    statement: "Let's explore what's next",
    ctaLabel: "LET'S COLLABORATE",
    newsletterLabel: 'JOIN OUR NEWSLETTER',
    newsletterPlaceholder: 'Email address',
    newsletterButton: 'SUBSCRIBE',
    newsletterDisclaimer: 'Occasional studio notes and shipped case studies. Unsubscribe anytime.',
    legalLinks: [
      { label: 'PRIVACY POLICY', href: '#footer' },
      { label: 'TERMS OF USE', href: '#footer' }
    ],
    socialLinks: [
      { label: 'DRIBBBLE', href: 'https://dribbble.com' },
      { label: 'X', href: 'https://x.com' },
      { label: 'LINKEDIN', href: 'https://linkedin.com' },
      { label: 'GITHUB', href: 'https://github.com' }
    ]
  }
};
