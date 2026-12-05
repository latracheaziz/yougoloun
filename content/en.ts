import type { Content } from './types';

/**
 * English copy — verbatim from docs/yougoloun-content.pdf (pages 1–3; the content-writing & media-buying
 * version, Dec 2026). Editorial decision (confirmed): email = yougoloun@natheelco.com (the PDF's English
 * page reads "yougoloun.com@…", its Arabic page has the confirmed address).
 */
export const en: Content = {
  lang: 'en',
  dir: 'ltr',
  brand: { name: 'YOUGOLOUN', nameAlt: 'يقولون' },

  // §1 Navigation & Header
  nav: {
    items: [
      { target: 'home', label: 'Home' },
      { target: 'about', label: 'About' },
      { target: 'services', label: 'Services' },
      { target: 'portfolio', label: 'Portfolio' },
      { target: 'process', label: 'How We Work' },
      { target: 'faq', label: 'FAQ' },
      { target: 'contact', label: 'Contact' },
    ],
    privacy: 'Privacy Policy',
    cta: { short: "Let's Talk", long: 'Book a Free Consultation' },
  },

  // §2 Hero
  hero: {
    tagline: 'CONTENT WRITING & MEDIA BUYING AGENCY FOR GCC & MENA',
    headline: 'Content That Communicates & Advertising That Converts.',
    subheadline:
      'We write the content that carries your message and run the ads that turn attention into orders, store visits, and sales. Two focused services, built for businesses across the GCC and MENA.',
    actions: { primary: 'Book a Free Consultation', secondary: 'View Our Work' },
    pillars: ['Content That Communicates', 'Advertising That Converts'],
  },

  // §3 About
  about: {
    title: 'About Yougoloun',
    body: 'Yougoloun is a content writing and media buying agency. We write Arabic and English copy that states your message clearly, and we run paid campaigns that turn that message into measurable results: online orders, store visits, and inquiries. Everything we do is tied to one question: did it reach the right people, and did it lead them to act?',
  },

  // §4 Two Core Services
  cornerstones: {
    title: 'Two Core Services',
    statement: {
      lead: 'Our work rests on two connected services.',
      emphasis: 'The content gives people a reason to care, and the advertising puts it in front of the right people.',
    },
    items: [
      { key: 'content', title: 'Content That Communicates', body: "Clear, persuasive Arabic and English writing that carries your brand's message across social media, ads, websites, and product pages." },
      { key: 'advertising', title: 'Advertising That Converts', body: 'Paid campaigns on Meta, TikTok, Snapchat, and Google Ads, planned and tracked to deliver orders, visits, and leads at a cost that makes sense.' },
    ],
  },

  // §5 Core Positioning: From Message to Results
  positioning: {
    label: 'Core Positioning',
    title: 'From Message to Results',
    items: [
      { num: '01', from: 'Writing', to: 'To Clarity', body: 'Copy that says what your brand offers, in a voice your audience recognizes.' },
      { num: '02', from: 'Content', to: 'To Action', body: 'Every post, ad, and page ends with a clear next step: follow, order, visit, or message us.' },
      { num: '03', from: 'Ads', to: 'To Revenue', body: 'Campaigns measured against real outcomes (orders, store visits, inquiries), so the budget goes to what works.' },
    ],
  },

  // §6 Our Services
  services: {
    title: 'Our Services',
    // the hero's "Two focused services" (the PDF gives §6 no label of its own)
    label: 'Two focused services',
    items: [
      {
        num: '01',
        title: 'Content Writing & Brand Messaging',
        body: 'Arabic and English copy, including local dialect where it suits the brand, for social media posts, reel and video scripts, story copy, ad creatives, websites, product descriptions, and launch campaigns. Every piece includes a clear call to action.',
      },
      {
        num: '02',
        title: 'Media Buying & Paid Advertising',
        body: 'Planning, launching, and optimizing paid campaigns on Meta (Instagram & Facebook), TikTok, Snapchat, and Google Ads, with pixel and conversion tracking set up and monthly reports on cost per acquisition and return on ad spend.',
      },
    ],
  },

  // §7 Featured Projects & Portfolio
  portfolio: {
    title: 'Featured Projects & Portfolio',
    scopeLabel: 'Scope',
    items: [
      {
        slug: 'hajiss',
        name: 'Hajiss Cafe',
        nameAlt: 'مقهى هاجس',
        description: 'A specialty coffee destination dedicated strictly to refined coffee craft and cafe hospitality, designed without a working space.',
        scope: ['Launch content writing', 'media buying'],
      },
      {
        slug: 'ghalia',
        name: 'Ghalia Chocolate',
        nameAlt: 'شوكولاتة غالية',
        description: 'An artisanal chocolate and luxury confectionery brand crafted for elevated gifting and indulgence.',
        scope: ['Seasonal gifting campaign copy', 'paid social acquisition'],
      },
      {
        slug: 'odun',
        name: 'Odun Pide',
        nameAlt: 'أودن بيديه',
        description: 'An authentic Turkish baked goods and traditional oven-baked pide concept bringing handcrafted flavors to the table.',
        scope: ['Launch copywriting', 'local awareness ads'],
      },
    ],
  },

  // §8 How We Work
  process: {
    title: 'How We Work',
    label: '4-Step Process',
    stepLabel: 'Step',
    steps: [
      { num: '01', title: 'Discovery & Audit', body: 'We learn your business, audience, competitors, and current content and ad accounts to find where the message and the budget can work harder.' },
      { num: '02', title: 'Messaging & Tracking Setup', body: 'We define your voice and key messages, agree on a content plan, and set up pixel and conversion tracking.' },
      { num: '03', title: 'Writing & Campaign Launch', body: 'We write the content and ad copy and launch targeted campaigns on the right platforms.' },
      { num: '04', title: 'Optimization & Scaling', body: 'We review results weekly, rewrite what underperforms, and put more budget behind the ads that convert.' },
    ],
  },

  // §9 FAQ
  faq: {
    title: 'Frequently Asked Questions',
    label: 'FAQ',
    items: [
      {
        q: 'What industries does Yougoloun specialize in?',
        a: 'We work across multiple sectors in the GCC and MENA, with deep hands-on expertise in specialty coffee, F&B, restaurants, luxury confectionery, retail, and e-commerce.',
      },
      {
        q: 'Do you offer both one-time launch packages and monthly retainers?',
        a: 'Yes. We provide launch packages for new concepts (a content plan plus launch campaigns) and monthly retainers covering content writing and media buying.',
      },
      {
        q: 'How do you measure campaign success?',
        a: 'Every partnership is tied to clear KPIs—including cost per acquisition (CPA), return on ad spend (ROAS), qualified leads, store foot traffic, and online order revenue.',
      },
    ],
  },

  // §10 Call-to-Action & Footer
  contact: {
    headline: 'Ready for content that communicates and advertising that converts?',
    body: 'Book a free consultation with the Yougoloun team today.',
    labels: { email: 'Email', phone: 'Phone / WhatsApp', location: 'Locations' },
    location: 'Hail, Kingdom of Saudi Arabia',
    copyright: '© 2026 YOUGOLOUN (يقولون). All rights reserved.',
  },

  // ⚠ NOT FROM THE PDF
  ui: {
    skipToContent: 'Skip to content',
    scrollHint: 'Scroll',
    menu: 'Menu',
    close: 'Close',
    switchLang: { label: 'العربية', short: 'AR', ariaLabel: 'التبديل إلى العربية' },
    rail: { label: 'Chapters', chapters: ['Home', 'About', 'Core Services', 'Positioning'] },
    holdHint: 'Hold anywhere to awaken the voice',
    cursor: { view: 'View', drag: 'Drag', talk: 'Talk', react: 'React', hold: 'Hold' },
    altitude: 'Altitude',
    localTime: 'Local time in Hail',
    sound: { on: 'Sound on', off: 'Sound off' },
    whatsapp: 'WhatsApp',
    whatsappMessage: "Hello Yougoloun, I'd like to book a free consultation.",
    loading: 'Loading',
    hailLabel: 'Hail, KSA',
    earthCredit: 'Earth textures: Solar System Scope (CC BY 4.0)',
    notFound: { title: 'Page not found', back: 'Back to home' },
    arrival: { place: 'Hail, Saudi Arabia', cities: { riyadh: 'Riyadh', jeddah: 'Jeddah', dubai: 'Dubai', kuwait: 'Kuwait', doha: 'Doha', cairo: 'Cairo' } },
    serviceFilters: { all: 'All', growth: 'Growth', brand: 'Brand', content: 'Content' },
    carousel: { previous: 'Previous project', next: 'Next project' },
    mapLabels: { aja: 'AJA', salma: 'SALMA', nafud: 'NAFUD' },
    visitSite: 'Visit website',
    buzz: {
      word: 'They say',
      hashtag: '#Yougoloun',
      handle: '@yougoloun',
      live: 'Live',
      growth: 'Growth',
      funnelTitle: 'Funnel',
      notifications: ['New follower', 'New order', 'New message', 'You were mentioned'],
      funnel: ['Reach', 'Engagement', 'Conversion', 'Loyalty'],
      hint: 'Tap to react',
    },
    feed: {
      title: 'Fresh from our studio',
      hint: 'Drag a card to browse',
      open: 'View creative',
      previous: 'Previous creative',
      next: 'Next creative',
      posts: [
        'Yougoloun ad creative: marketing that makes a difference in your numbers',
        'Yougoloun creative: managing and integrating smart conversations with confidence',
        'Yougoloun creative: your smart partner for voice conversations',
        'Yougoloun creative: transform your office into a sustainable workspace',
      ],
    },
    showreel: { title: 'Yougoloun in 30 seconds', play: 'Play', pause: 'Pause' },
    services: {
      ask: 'Discuss this service',
      message: "Hello Yougoloun, I'd like to know more about this service:",
    },
    social: {
      title: 'Follow us',
      hint: 'Scroll to switch platforms',
      follow: 'Follow us on',
      newTab: '(opens in a new tab)',
      about: {
        tiktok: 'Short videos, trends and the stories behind our campaigns.',
        snapchat: 'Everyday moments from behind the scenes at our studio.',
        facebook: 'News, case studies and our community.',
        threads: 'Quick updates, ideas and conversations.',
        youtube: 'In-depth case studies and full productions.',
        instagram: 'Our campaigns and creative work, post by post.',
        bluesky: 'Marketing news and insights, shared openly.',
      },
    },
    process: {
      scenes: ['Audit', 'Messaging & tracking', 'Writing & launch', 'Optimization & scaling'],
      audit: {
        axes: ['Business', 'Audience', 'Competitors', 'Content & ads'],
        today: 'Today',
        potential: 'Potential',
        found: 'Where the message and budget can work harder',
      },
      roadmap: {
        title: 'Messaging plan',
        weeks: 'Weeks',
        rows: ['Brand voice', 'Key messages', 'Content plan', 'Conversion tracking'],
        tracking: 'Tracking',
        site: 'Your site',
        connected: 'Connected',
      },
      launch: { formats: ['Photo', 'Video', 'Copy'], channels: 'Channels', live: 'Live' },
      scale: { chart: 'Weekly conversions', week: 'Week', test: 'Creative test', winner: 'Winner', budget: 'Budget', scaling: 'Scaling' },
    },
  },

  // ⚠ NOT FROM THE PDF — title approved by the client
  seo: {
    title: 'Yougoloun | Digital Marketing & Growth Agency in Hail, Saudi Arabia',
    description: 'Content That Communicates & Advertising That Converts. Yougoloun is a content writing and media buying agency in Hail, Saudi Arabia, for businesses across the GCC and MENA.',
    ogLocale: 'en_US',
  },
};
