/**
 * All copy that isn't a project. Projects live in src/content/projects/.
 *
 * Copy rules: Australian English, plain first person, no em dashes, no phone
 * numbers or WhatsApp, no client names for agency work, and never the agency's name.
 */

export const site = {
  name: 'Joel Nottle',
  title: 'Joel Nottle · Web designer and developer · jnot.net',
  description:
    'Web designer and developer building websites, online stores, memberships, payments, tracking and integrations for businesses, not-for-profits and schools. Based in Vietnam, working with clients across Australia and internationally.',
  ogTitle: 'Joel Nottle · Web designer and developer',
  ogDescription: 'Websites, online stores and the systems behind them.',
  url: 'https://jnot.net',
  locale: 'en_AU',
  gaId: 'G-5CLXPD2KRE',
} as const;

export const contact = {
  email: 'admin@jnot.net',
  linkedin: 'https://www.linkedin.com/in/joelnottle',
  /** "Start a project" and "Send a brief" open an email with this brief template filled in. */
  brief: {
    subject: 'Project enquiry from jnot.net',
    body: 'Hi Joel,\n\nWhat I need:\n\nTimeline:\n\nBudget (roughly):\n\nCurrent website (if any):\n\n',
  },
  reply: 'I reply within one business day.',
} as const;

/** mailto: link with the brief template. */
export const briefMailto = `mailto:${contact.email}?subject=${encodeURIComponent(contact.brief.subject)}&body=${encodeURIComponent(contact.brief.body)}`;

export const nav = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#maintenance', label: 'Maintenance' },
  { href: '#skills', label: 'Skills' },
] as const;

export const hero = {
  eyebrow: 'Joel Nottle · Web designer and developer',
  headline: 'What will you ask of me',
  headlineShine: 'next?',
  intro:
    'I design and build websites, online stores and the systems behind them: memberships, payments, tracking and integrations that keep working long after launch.',
  sub: 'For small businesses, trades, not-for-profits, schools and government-funded programs. Based in Vietnam, working with clients across Australia and internationally.',
} as const;

/** The "What I do" card in the hero. `icon` picks an outline icon in Hero.astro. */
export const whatIDo = [
  { icon: 'web', title: 'Websites', detail: 'WordPress, Shopify and full-stack custom builds' },
  { icon: 'store', title: 'Stores, memberships and payments', detail: 'Shopify, WooCommerce, Stripe renewals, forms' },
  { icon: 'chart', title: 'Tracking, SEO and ads', detail: 'GA4, Tag Manager, Meta and Google Ads, Ad Grants' },
  { icon: 'flow', title: 'Integrations and automation', detail: 'CRMs, email platforms, Shopify Flow, custom plugins' },
] as const;

export const facts = [
  { label: 'Now', value: 'Web developer for an Adelaide Marketing & Advertising Agency' },
  { label: 'Also', value: 'Co-founder, IP Venture Studio' },
] as const;

/** The slow-scrolling strip of tools under the hero. */
export const marquee = [
  'WordPress', 'Shopify', 'Next.js', 'React', 'PHP', 'Python', 'GA4', 'Google Tag Manager',
  'Stripe', 'HubSpot', 'Cloudflare', 'AWS', 'Gravity Forms', 'Meta Conversions API', 'PostGIS', 'Shopify Flow',
] as const;

export const services = [
  {
    group: 'Websites and stores',
    items: [
      'Website design and build (WordPress, Shopify or full-stack custom code)',
      'Online stores, including custom Shopify sections and theme changes',
      'Custom WordPress plugins',
      'Logos and branding, through a trusted graphic designer',
    ],
  },
  {
    group: 'Memberships, forms and payments',
    items: ['Paid memberships and subscriptions', 'Online forms, signing and payments', 'CRM and email integrations'],
  },
  {
    group: 'Tracking and marketing',
    items: ['Analytics, tracking and SEO', 'Meta and Google conversion tracking', 'Google Ad Grants setup'],
  },
  {
    group: 'Automation and hosting',
    items: [
      'Shopify automations',
      'WordPress maintenance, from $100 AUD a month',
      'Domain and DNS record updates, and smaller hosting changes',
      'Hosting, security and reliability through a trusted hosting expert in Adelaide, so everything is verified and assured. Australian clients are hosted locally',
    ],
  },
] as const;

export const process = [
  { title: 'Brief and questions', body: 'Goals, audience and must-haves, pinned down before anything is built.' },
  { title: 'First build', body: 'A working draft early, on a link you can click through.' },
  { title: 'Feedback rounds', body: 'Focused rounds of changes, so you always know where things stand.' },
  { title: 'Launch and handover', body: 'Go live, with notes or training so you can run it yourself.' },
] as const;

/** WordPress maintenance plan (section 04). */
export const maintenance = {
  title: 'WordPress maintenance',
  intro: [
    'WordPress sites are facing more cyber attacks than ever, so regular maintenance matters. From just $100 AUD a month, I keep your site live, secure and performing as it should.',
    'Every week I update plugins and check your site’s health, and every month I back up the whole site. I also watch for the things you won’t notice as a site is gradually updated, like PHP versions, memory limits and speed, and apply minor fixes before they become an issue or anyone notices.',
  ],
  price: 100,
  tagline: 'Live, secure and performing as it should.',
  included: [
    'Weekly plugin updates',
    'Site health checks',
    'Monthly backups of the whole site',
    'Monitoring of PHP versions, memory limits and speed',
    'Minor fixes before they become an issue',
  ],
  hostingNote: 'Works best when I have direct access to your hosting, or your site is hosted through my trusted hosting provider.',
  extrasTitle: 'Need more?',
  extras: [
    'Management of paid plugins can be arranged by agreement.',
    'Online stores, regular content updates, blog posts, events or any other ongoing work: discounted, all-inclusive retainer packages are available.',
  ],
  askSubject: 'WordPress maintenance enquiry',
} as const;

export const skills = [
  {
    group: 'WordPress',
    items: [
      'WordPress',
      'Cornerstone / Pro',
      'Elementor',
      'Avada',
      'WooCommerce',
      'Gravity Forms (Stripe, User Registration, Advanced Post Creation, Gravity PDF)',
      'WPForms',
      'Form spam protection (reCAPTCHA, Turnstile)',
      'Pods',
      'ACF',
      'The Events Calendar Pro',
      'Caching (WP Rocket, LiteSpeed Cache)',
      'Custom plugin development (REST API, WP-Cron, Action Scheduler, mu-plugins)',
    ],
  },
  {
    group: 'Shopify & other platforms',
    items: ['Shopify', 'Custom Shopify sections and themes', 'Liquid', 'Shopify Flow', 'HubSpot CMS', 'Kajabi', 'Craft CMS', 'Wix'],
  },
  {
    group: 'Front end & mobile',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind',
      'React Native / Expo (EAS Build)',
      'MapLibre',
      'Google Maps API',
      'SVG illustration and masking',
      'Accessibility (WCAG 2.1 AA)',
      'Core Web Vitals and PageSpeed',
      'Image optimisation',
    ],
  },
  {
    group: 'Back end & integrations',
    items: [
      'PHP',
      'Python',
      'Django',
      'Node.js / Express 5',
      'PostgreSQL / PostGIS',
      'Supabase',
      'Firebase',
      'SQLite',
      'REST APIs, webhooks and OAuth 2.0 (incl. Google Calendar API)',
      'Payments (Stripe Checkout, subscriptions and webhooks; PayPal; eWay)',
      'Data migration and imports (WXR, CSV, pandas)',
      'Geospatial and weather data (Open-Meteo, WindNinja)',
    ],
  },
  {
    group: 'Hosting & DevOps',
    items: [
      'Cloudflare (Pages, Access, WAF and bot rules, DNS)',
      'AWS (ECS Fargate, RDS, S3, Organizations, CLI)',
      'Azure (Functions, Key Vault, Entra ID)',
      'Vercel',
      'GitHub Pages',
      'SiteGround',
      'Cloudways',
      'cPanel',
      'Git / GitHub',
      'Docker',
      'Staging sites',
      'Claude Code',
    ],
  },
  {
    group: 'SEO, ads & analytics',
    items: [
      'SEO',
      'Yoast SEO',
      'Google Search Console',
      'Google Business Profile',
      'Structured data (JSON-LD / schema)',
      'GA4',
      'Google Tag Manager',
      'Google Site Kit',
      'Looker Studio',
      'AgencyAnalytics',
      'Microsoft Clarity',
      'CookieYes',
      'Google Ads (incl. Google Ad Grants)',
      'Meta Ads',
      'Meta Pixel and Conversions API',
      'UTM and lead attribution',
    ],
  },
  {
    group: 'CRM, email & automation',
    items: ['HubSpot (CRM)', 'Pipedrive', 'Mailchimp', 'Klaviyo', 'Omnisend', 'Brevo', 'Email template design', 'Zapier'],
  },
] as const;

export const sectors = {
  items: [
    'Not-for-profits and community',
    'Government and industry bodies',
    'Education',
    'E-commerce',
    'Trades, building and NDIS home modifications',
    'Health and wellness',
    'Insurance and finance',
    'Manufacturing',
    'Membership associations',
    'Veterans’ services',
    'Venture studios and startups',
    'Emergency management',
  ],
} as const;
