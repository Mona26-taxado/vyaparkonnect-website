export type SiteConfig = typeof siteConfig

/**
 * WHITE-LABEL CONFIGURATION
 * Edit this file to rebrand the entire website.
 */
export const siteConfig = {
  businessName: 'Vyapar Konnect',
  tagline: 'The AI-Powered WhatsApp Platform Built for Modern Businesses',
  logo: {
    text: 'Vyapar Konnect',
    src: '/logo.png',
    alt: 'Vyapar Konnect — vyaparkonnect.com',
  },
  heroImage: {
    src: '/hero-banner.png?v=4',
    alt: 'Vyapar Konnect — WhatsApp Business CRM, broadcasts, automation and analytics',
  },

  pageHeroImages: {
    platform: {
      src: '/hero-platform.png?v=5',
      alt: 'Vyapar Konnect platform — unified inbox, CRM, automation and analytics',
    },
    aiSolutions: {
      src: '/hero-ai-solutions.png?v=5',
      alt: 'AI agents and smart WhatsApp conversations on Vyapar Konnect',
    },
    industries: {
      src: '/hero-industries.png?v=5',
      alt: 'WhatsApp automation for healthcare, retail, finance, education and more',
    },
    pricing: {
      src: '/hero-pricing.png?v=5',
      alt: 'Transparent Vyapar Konnect pricing plans for every business size',
    },
    about: {
      src: '/hero-about.png?v=5',
      alt: 'About Vyapar Konnect — building AI-powered WhatsApp growth from Bangalore',
    },
    contact: {
      src: '/hero-contact.png?v=5',
      alt: 'Contact Vyapar Konnect — demo, support and WhatsApp sales',
    },
  },

  colours: {
    primary: '#22C55E',
    primaryDark: '#16A34A',
    secondary: '#1F2937',
    accent: '#4ADE80',
    background: '#0A0F1A',
    surface: '#111827',
    muted: '#94A3B8',
  },

  typography: {
    display: '"Sora", system-ui, sans-serif',
    heading: '"Plus Jakarta Sans", system-ui, sans-serif',
    body: '"Inter", system-ui, sans-serif',
  },

  contact: {
    companyLegalName: 'CMDEV ENTREPRENEURSHIP SOLUTIONS LLP',
    phone: '+91 97397 73291',
    whatsapp: '+919739773291',
    email: 'support@vyaparkonnect.com',
    address:
      'UNIT 101 Oxford Towers, 139 HAL Old Airport Rd, Kodihalli, H.A.L II Stage, Bangalore North, Bangalore – 560008, Karnataka, India',
  },

  urls: {
    website: 'https://vyaparkonnect.com',
    login: 'https://app.vyaparkonnect.com/login',
    demo: 'https://vyaparkonnect.com/book-demo',
    trial: 'https://app.vyaparkonnect.com/signup',
  },

  social: {
    linkedin: 'https://linkedin.com/company/vyaparkonnect',
    twitter: 'https://twitter.com/vyaparkonnect',
    youtube: 'https://youtube.com/@vyaparkonnect',
    instagram: 'https://instagram.com/vyaparkonnect',
  },

  seo: {
    title: 'Vyapar Konnect — AI-Powered WhatsApp Business Platform',
    description:
      'Automate conversations, convert more leads, manage sales and deliver world-class customer support with AI-powered WhatsApp Business API, CRM and marketing automation.',
    keywords:
      'WhatsApp Business API, AI Agents, Customer Engagement, Marketing Automation, CRM, Broadcast Campaigns',
    ogImage: '/logo.png',
  },

  navigation: [
    { label: 'Platform', href: '/platform' },
    { label: 'AI Solutions', href: '/ai-solutions' },
    { label: 'Industries', href: '/industries' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],

  hero: {
    headline: 'The AI-Powered WhatsApp Platform Built for Modern Businesses',
    subheading:
      'Automate conversations, convert more leads, manage your sales team and deliver world-class customer support from one intelligent platform.',
    primaryCta: 'Start Free Demo',
    secondaryCta: 'Talk to an Expert',
    tertiaryLink: 'Watch Product Tour',
  },

  socialProof: {
    heading: 'Trusted by Businesses Worldwide',
    logos: [
      { name: 'NovaCare', initials: 'NC' },
      { name: 'EduSpark', initials: 'ES' },
      { name: 'RetailHub', initials: 'RH' },
      { name: 'TravelGo', initials: 'TG' },
      { name: 'FinEdge', initials: 'FE' },
      { name: 'BuildRight', initials: 'BR' },
    ],
    stats: [
      { label: 'Businesses', value: 12000, suffix: '+' },
      { label: 'Messages Sent', value: 250, suffix: 'M+' },
      { label: 'Customer Satisfaction', value: 98, suffix: '%' },
      { label: 'Campaign Success', value: 4.8, suffix: 'x', decimals: 1 },
      { label: 'Automation Workflows', value: 85000, suffix: '+' },
    ],
  },

  features: {
    heading: 'Everything You Need to Scale Customer Communication',
    subheading:
      'A complete suite of AI, messaging, CRM and automation tools — designed for teams that grow fast.',
    items: [
      {
        id: 'ai-chat',
        title: 'AI Chat Agent',
        description: '24×7 intelligent agents that qualify leads, answer FAQs and book appointments.',
        icon: 'Bot',
        visible: true,
      },
      {
        id: 'inbox',
        title: 'Shared Team Inbox',
        description: 'Collaborate on conversations with assignment, notes, tags and SLAs.',
        icon: 'Inbox',
        visible: true,
      },
      {
        id: 'whatsapp-api',
        title: 'WhatsApp Business API',
        description: 'Official Meta-approved API with high deliverability and template support.',
        icon: 'MessageCircle',
        visible: true,
      },
      {
        id: 'automation',
        title: 'Automation Builder',
        description: 'Visual workflows that trigger on messages, tags, time and CRM events.',
        icon: 'Workflow',
        visible: true,
      },
      {
        id: 'broadcast',
        title: 'Broadcast Campaigns',
        description: 'Segment audiences and send personalised campaigns at scale.',
        icon: 'Megaphone',
        visible: true,
      },
      {
        id: 'crm',
        title: 'CRM',
        description: 'Track every lead, deal and customer interaction in one timeline.',
        icon: 'Contact',
        visible: true,
      },
      {
        id: 'leads',
        title: 'Lead Management',
        description: 'Capture, score and route leads automatically to the right sales rep.',
        icon: 'UserPlus',
        visible: true,
      },
      {
        id: 'analytics',
        title: 'Smart Analytics',
        description: 'Real-time dashboards for conversations, campaigns, agents and ROI.',
        icon: 'BarChart3',
        visible: true,
      },
      {
        id: 'templates',
        title: 'Template Manager',
        description: 'Create, approve and version WhatsApp message templates with ease.',
        icon: 'FileText',
        visible: true,
      },
      {
        id: 'timeline',
        title: 'Customer Timeline',
        description: 'A unified history of chats, calls, notes and purchase activity.',
        icon: 'History',
        visible: true,
      },
      {
        id: 'api',
        title: 'Developer API',
        description: 'REST APIs to embed messaging and automation into your stack.',
        icon: 'Code2',
        visible: true,
      },
      {
        id: 'webhooks',
        title: 'Webhooks',
        description: 'Real-time event hooks for messages, status updates and CRM changes.',
        icon: 'Webhook',
        visible: true,
      },
    ],
  },

  aiAgent: {
    heading: 'Meet Your 24×7 AI Employee',
    subheading:
      'An always-on agent that answers customers, collects leads, books appointments and knows when to hand over to humans.',
    capabilities: [
      'AI answering customers instantly',
      'Collecting lead information',
      'Booking appointments',
      'Routing conversations',
      'Escalating to human agents',
      'Generating smart replies',
    ],
    cta: 'Experience AI',
    conversations: [
      {
        from: 'customer',
        text: 'Hi, I want to know about your premium plan pricing.',
      },
      {
        from: 'ai',
        text: 'Happy to help! Our Business plan starts at ₹4,999/mo and includes AI agents, CRM and unlimited team seats. Would you like a quick demo?',
      },
      {
        from: 'customer',
        text: 'Yes, can we schedule for Thursday afternoon?',
      },
      {
        from: 'ai',
        text: 'Perfect — I’ve booked Thursday 3:00 PM IST. You’ll get a calendar invite shortly. Anything else I can help with?',
      },
    ],
  },

  platformTabs: [
    {
      id: 'inbox',
      label: 'Inbox',
      title: 'Unified Team Inbox',
      description: 'Handle WhatsApp conversations with assignment, AI assist and SLA tracking.',
    },
    {
      id: 'automation',
      label: 'Automation',
      title: 'Visual Automation Builder',
      description: 'Design multi-step flows without code — triggers, conditions and actions.',
    },
    {
      id: 'ai',
      label: 'AI',
      title: 'AI Agent Studio',
      description: 'Train agents on your knowledge base and define escalation rules.',
    },
    {
      id: 'crm',
      label: 'CRM',
      title: 'Built-in CRM Pipeline',
      description: 'Move deals across stages with full conversation context.',
    },
    {
      id: 'campaigns',
      label: 'Campaigns',
      title: 'Broadcast Campaigns',
      description: 'Launch segmented WhatsApp campaigns with A/B testing and analytics.',
    },
    {
      id: 'analytics',
      label: 'Analytics',
      title: 'Smart Analytics',
      description: 'Measure response times, conversion rates and campaign ROI in real time.',
    },
  ],

  automationFlow: [
    'Customer Sends Message',
    'AI Responds',
    'Collect Requirement',
    'Assign Sales Team',
    'Schedule Follow-up',
    'Generate Report',
    'Customer Converted',
  ],

  industries: [
    {
      name: 'Healthcare',
      example: 'Appointment reminders, report delivery and patient FAQs.',
      icon: 'HeartPulse',
    },
    {
      name: 'Education',
      example: 'Admission queries, fee reminders and parent updates.',
      icon: 'GraduationCap',
    },
    {
      name: 'Retail',
      example: 'Order updates, abandoned cart recovery and loyalty offers.',
      icon: 'ShoppingBag',
    },
    {
      name: 'Travel',
      example: 'Booking confirmations, itinerary shares and upsells.',
      icon: 'Plane',
    },
    {
      name: 'Finance',
      example: 'KYC nudges, EMI reminders and lead qualification.',
      icon: 'Landmark',
    },
    {
      name: 'Insurance',
      example: 'Policy renewals, claim status and agent routing.',
      icon: 'Shield',
    },
    {
      name: 'Restaurants',
      example: 'Reservations, menu broadcasts and feedback loops.',
      icon: 'UtensilsCrossed',
    },
    {
      name: 'Real Estate',
      example: 'Site-visit booking, property alerts and agent handoff.',
      icon: 'Building2',
    },
    {
      name: 'Manufacturing',
      example: 'Dealer support, order status and B2B broadcasts.',
      icon: 'Factory',
    },
    {
      name: 'Agencies',
      example: 'Client onboarding, campaign ops and multi-account inbox.',
      icon: 'Briefcase',
    },
    {
      name: 'Professional Services',
      example: 'Consultation booking, document sharing and follow-ups.',
      icon: 'Scale',
    },
  ],

  aiCapabilities: [
    { title: 'Smart Replies', description: 'Context-aware suggested replies for agents.', icon: 'Sparkles' },
    { title: 'AI Knowledge Base', description: 'Train on docs, FAQs and product catalogues.', icon: 'BookOpen' },
    { title: 'Lead Qualification', description: 'Score and qualify leads in natural chat.', icon: 'Target' },
    { title: 'Appointment Booking', description: 'Sync calendars and confirm slots on WhatsApp.', icon: 'CalendarCheck' },
    { title: 'Conversation Summaries', description: 'Instant summaries when humans take over.', icon: 'AlignLeft' },
    { title: 'Multi-language Support', description: 'Serve customers in the languages they prefer.', icon: 'Languages' },
    { title: 'Sentiment Analysis', description: 'Detect urgency and emotion to prioritise chats.', icon: 'Smile' },
    { title: 'Human Handover', description: 'Seamless escalation with full context preserved.', icon: 'Users' },
  ],

  integrations: [
    { name: 'CRM', icon: 'Contact' },
    { name: 'Google Sheets', icon: 'Table2' },
    { name: 'Meta', icon: 'Share2' },
    { name: 'Zapier', icon: 'Zap' },
    { name: 'REST API', icon: 'Code2' },
    { name: 'Webhooks', icon: 'Webhook' },
    { name: 'Payment Gateway', icon: 'CreditCard' },
    { name: 'Email', icon: 'Mail' },
    { name: 'Calendar', icon: 'Calendar' },
    { name: 'ERP', icon: 'Database' },
  ],

  security: [
    { title: 'Encrypted Data', description: 'TLS in transit and encrypted storage at rest.', icon: 'Lock' },
    { title: 'Cloud Infrastructure', description: 'Scalable, redundant cloud architecture.', icon: 'Cloud' },
    { title: 'Role Based Permissions', description: 'Granular access control for every team role.', icon: 'KeyRound' },
    { title: 'Secure API', description: 'Authenticated APIs with rate limits and audit trails.', icon: 'ShieldCheck' },
    { title: 'Daily Backups', description: 'Automated backups with point-in-time recovery.', icon: 'HardDrive' },
    { title: 'Activity Logs', description: 'Full visibility into user and system actions.', icon: 'ScrollText' },
    { title: 'Compliance Ready', description: 'Built for enterprise security and data policies.', icon: 'BadgeCheck' },
  ],

  caseStudies: [
    {
      business: 'NovaCare Clinics',
      industry: 'Healthcare',
      challenge: 'Missed appointments and overloaded front-desk staff.',
      solution: 'AI booking agent + automated reminders on WhatsApp.',
      results: '42% fewer no-shows, 3× faster patient response.',
    },
    {
      business: 'RetailHub India',
      industry: 'Retail',
      challenge: 'Low cart recovery and fragmented customer support.',
      solution: 'Abandoned-cart flows, shared inbox and broadcast offers.',
      results: '2.6× campaign ROI, 55% faster first response.',
    },
    {
      business: 'FinEdge Advisors',
      industry: 'Finance',
      challenge: 'Slow lead qualification across multiple sales pods.',
      solution: 'AI lead scoring, CRM pipeline and smart routing.',
      results: '68% more qualified meetings booked weekly.',
    },
  ],

  pricing: {
    disclaimer:
      "Meta messaging charges are billed separately according to Meta's pricing policies.",
    plans: [
      {
        id: 'starter',
        name: 'Starter',
        price: '₹1,999',
        period: '/mo',
        description: 'For small teams getting started with WhatsApp.',
        highlighted: false,
        features: [
          '1 WhatsApp number',
          '3 team seats',
          'Basic automation',
          '1,000 conversations/mo',
          'Template manager',
          'Email support',
        ],
      },
      {
        id: 'business',
        name: 'Business',
        price: '₹4,999',
        period: '/mo',
        description: 'For growing teams that need AI and CRM.',
        highlighted: true,
        features: [
          '3 WhatsApp numbers',
          'Unlimited team seats',
          'AI Chat Agent',
          'Advanced automation',
          '10,000 conversations/mo',
          'CRM + analytics',
          'Priority support',
        ],
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        description: 'For large orgs with custom security and scale.',
        highlighted: false,
        features: [
          'Unlimited numbers',
          'Custom AI training',
          'SSO & advanced RBAC',
          'Dedicated success manager',
          'Custom SLAs',
          'On-premise options',
          '24×7 phone support',
        ],
      },
    ],
  },

  comparison: {
    heading: 'Compare Plans',
    rows: [
      { feature: 'WhatsApp Numbers', starter: '1', business: '3', enterprise: 'Unlimited' },
      { feature: 'Team Seats', starter: '3', business: 'Unlimited', enterprise: 'Unlimited' },
      { feature: 'AI Chat Agent', starter: '—', business: '✓', enterprise: '✓' },
      { feature: 'Automation Builder', starter: 'Basic', business: 'Advanced', enterprise: 'Custom' },
      { feature: 'CRM Pipeline', starter: '—', business: '✓', enterprise: '✓' },
      { feature: 'Broadcast Campaigns', starter: '✓', business: '✓', enterprise: '✓' },
      { feature: 'API & Webhooks', starter: '—', business: '✓', enterprise: '✓' },
      { feature: 'SSO / RBAC', starter: '—', business: 'Basic', enterprise: 'Advanced' },
      { feature: 'Support', starter: 'Email', business: 'Priority', enterprise: '24×7 Phone' },
    ],
  },

  testimonials: [
    {
      name: 'Ananya Sharma',
      role: 'Head of Growth',
      company: 'RetailHub',
      rating: 5,
      quote:
        'We replaced three tools with one platform. AI replies and broadcasts alone paid for the subscription in the first month.',
      avatar: 'AS',
    },
    {
      name: 'Rahul Mehta',
      role: 'Operations Director',
      company: 'NovaCare',
      rating: 5,
      quote:
        'Appointment no-shows dropped dramatically. The AI agent feels like a full-time receptionist who never sleeps.',
      avatar: 'RM',
    },
    {
      name: 'Priya Nair',
      role: 'Sales Lead',
      company: 'FinEdge',
      rating: 5,
      quote:
        'Lead routing and the shared inbox transformed our sales floor. Response times went from hours to minutes.',
      avatar: 'PN',
    },
  ],

  resources: [
    { title: 'Latest Articles', description: 'Insights on WhatsApp growth and AI CX.', icon: 'Newspaper' },
    { title: 'Product Updates', description: 'What’s new across the platform.', icon: 'Rocket' },
    { title: 'Documentation', description: 'Guides to set up and scale faster.', icon: 'BookMarked' },
    { title: 'API Reference', description: 'Complete developer docs and examples.', icon: 'Braces' },
    { title: 'Video Tutorials', description: 'Short walkthroughs for every feature.', icon: 'PlayCircle' },
    { title: 'Success Stories', description: 'How teams win with AI messaging.', icon: 'Trophy' },
  ],

  faqs: [
    {
      question: 'How does WhatsApp Business API work?',
      answer:
        'We provision an official WhatsApp Business API number through Meta. Your team sends and receives messages via our platform — with templates, automation, AI and analytics included.',
    },
    {
      question: 'Can I migrate my number?',
      answer:
        'Yes. Most businesses can migrate an existing WhatsApp Business number to the API. Our onboarding team guides you through Meta’s migration process step by step.',
    },
    {
      question: 'Can AI answer customers automatically?',
      answer:
        'Absolutely. Train the AI on your knowledge base, set escalation rules, and it will handle FAQs, lead capture and booking — handing over to humans when needed.',
    },
    {
      question: 'How secure is the platform?',
      answer:
        'We use encrypted transport and storage, role-based access, activity logs, secure APIs and daily backups. Enterprise plans include advanced compliance controls.',
    },
    {
      question: 'Can I integrate external software?',
      answer:
        'Yes. Connect via REST API, webhooks, Zapier, CRMs, Google Sheets, calendars, payment gateways and ERP systems.',
    },
    {
      question: 'Do you provide onboarding?',
      answer:
        'Every plan includes guided setup. Business and Enterprise customers get dedicated onboarding, template approval help and workflow design sessions.',
    },
    {
      question: 'How does pricing work?',
      answer:
        'You pay a platform subscription based on your plan. Meta messaging charges are billed separately according to Meta’s pricing policies.',
    },
  ],

  roi: {
    heading: 'Estimate Your ROI',
    subheading: 'See how much time and revenue AI-powered WhatsApp can unlock.',
    defaults: {
      monthlyLeads: 500,
      conversionRate: 8,
      avgDealValue: 15000,
      agentHoursSaved: 40,
      hourlyCost: 400,
    },
  },

  scheduling: {
    heading: 'Schedule a Call with Our Experts',
    subheading: 'Pick a time that works — we’ll walk you through the platform live.',
    slots: ['10:00 AM', '11:30 AM', '2:00 PM', '4:00 PM', '5:30 PM'],
  },

  finalCta: {
    headline: 'Ready to Build Smarter Customer Experiences?',
    description:
      'Grow faster using AI-powered conversations, automation, CRM and business messaging.',
    primaryCta: 'Book Demo',
    secondaryCta: 'Start Today',
  },

  footer: {
    columns: [
      {
        title: 'Platform',
        links: [
          { label: 'Inbox', href: '#platform' },
          { label: 'Automation', href: '#platform' },
          { label: 'Analytics', href: '#platform' },
          { label: 'API', href: '#platform' },
        ],
      },
      {
        title: 'Solutions',
        links: [
          { label: 'AI Agents', href: '#ai-solutions' },
          { label: 'Marketing', href: '#platform' },
          { label: 'Sales', href: '#platform' },
          { label: 'Support', href: '#platform' },
        ],
      },
      {
        title: 'Industries',
        links: [
          { label: 'Healthcare', href: '#industries' },
          { label: 'Retail', href: '#industries' },
          { label: 'Finance', href: '#industries' },
          { label: 'Education', href: '#industries' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '#about' },
          { label: 'Contact', href: '#contact' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Partners', href: '#contact' },
        ],
      },
      {
        title: 'Support',
        links: [
          { label: 'Help Centre', href: '#contact' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Security', href: '#platform' },
          { label: 'Onboarding', href: '#contact' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy', href: '#contact' },
          { label: 'Terms', href: '#contact' },
          { label: 'Cookies', href: '#contact' },
          { label: 'DPA', href: '#contact' },
        ],
      },
    ],
  },

  trustBadges: [
    'Meta Tech Partner',
    'SOC-Ready Controls',
    '99.9% Uptime',
    'GDPR-Aligned',
    'Encrypted at Rest',
  ],

  liveActivity: [
    { text: 'Priya from Mumbai just booked a demo', time: '2m ago' },
    { text: 'RetailHub launched a broadcast to 12k contacts', time: '5m ago' },
    { text: 'AI agent resolved 48 conversations this hour', time: '8m ago' },
    { text: 'FinEdge upgraded to Business plan', time: '12m ago' },
  ],
}
