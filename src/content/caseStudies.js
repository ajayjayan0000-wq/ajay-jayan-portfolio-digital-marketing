// Work page content. Production renders only `confirmed: true`; empty fields are hidden.
// In development, unconfirmed entries render with a visible draft label.
const BASE = import.meta.env.BASE_URL // '/' on a custom domain, '/repo/' on GitHub Pages

const work = (name, w, h) => ({ src: `${BASE}images/work/${name}-960.webp`, srcSet: `${BASE}images/work/${name}-480.webp 480w, ${BASE}images/work/${name}-960.webp 960w`, width: w, height: h })
const video = (name) => ({ type: 'video', src: `${BASE}video/${name}.mp4`, poster: `${BASE}images/work/${name}-poster.webp`, width: 540, height: 960 })

const greenMarkSite = { type: 'image', src: `${BASE}images/work/green-mark-home-960.webp`, srcSet: `${BASE}images/work/green-mark-home-480.webp 480w, ${BASE}images/work/green-mark-home-960.webp 960w, ${BASE}images/work/green-mark-home-1440.webp 1440w`, width: 1440, height: 810, alt: 'Green Mark International website home page: “Fresh vegetables, supplied wholesale.”' }
const ceramicProSite = { type: 'image', src: `${BASE}images/work/ceramic-pro-site-home-960.webp`, srcSet: `${BASE}images/work/ceramic-pro-site-home-480.webp 480w, ${BASE}images/work/ceramic-pro-site-home-960.webp 960w, ${BASE}images/work/ceramic-pro-site-home-1440.webp 1440w`, width: 1440, height: 810, alt: 'Test website for Ceramic Pro Bahrain: home page reading “Protection. Perfected.”' }

const seoShot = (name, alt) => ({ src: `${BASE}images/work/${name}-1280.webp`, srcSet: `${BASE}images/work/${name}-640.webp 640w, ${BASE}images/work/${name}-1280.webp 1280w`, width: 1280, height: 640, alt })

// Google results from screenshots, December 2026. State only what they show:
// positions for the named searches, on that date. Not a claim about other searches.
const ceramicProSeo = {
  query: 'best ceramic coating in bahrain',
  note: 'Google search with the location set to Bahrain, December 2026. Rankings change over time.',
  items: [
    { value: 'Named first', label: 'in Google’s AI Overview', image: seoShot('ceramic-pro-seo-ai', 'Google AI Overview for “best ceramic coating in bahrain”, with Ceramic Pro Bahrain marked as the first business named.') },
    { value: '1st', label: 'in the map results', image: seoShot('ceramic-pro-seo-map', 'Google map results for “best ceramic coating in bahrain”, with Ceramic Pro Bahrain marked in first place.') },
    { value: '1st', label: 'website in the search results', image: seoShot('ceramic-pro-seo-web', 'Google search results for “best ceramic coating in bahrain”, with the Ceramic Pro Bahrain website marked as the first website listed.') },
  ],
}

const autokraftSeo = {
  note: 'Google searches, December 2026. Rankings change over time.',
  items: [
    { value: 'Named first', label: 'in Google’s AI Overview', query: 'Garage Equipments Supplier in UAE and GCC', image: seoShot('autokraft-seo-ai', 'Google AI Overview for “Garage Equipments Supplier in UAE and GCC”, with Autokraft marked as the first supplier named.') },
    { value: '1st', label: 'website in the search results', query: 'Garage Equipments Supplier in UAE and GCC', image: seoShot('autokraft-seo-web', 'Google search results for “Garage Equipments Supplier in UAE and GCC”, with the Autokraft UAE website marked as the first website listed.') },
    { value: '1st', label: 'in the map results', query: 'Best Paint Booth in UAE and GCC', image: seoShot('autokraft-seo-map', 'Google map results for “Best Paint Booth in UAE and GCC”, with AutoKraft Trading LLC marked in first place.') },
  ],
}

export const caseStudies = [
  {
    slug: 'ceramic-pro-bahrain',
    confirmed: true,
    // Built by Ajay with Claude as a TEST site (20 Dec 2026) — not the client's official website.
    claudeSite: { label: 'Test website built with Claude', shot: ceramicProSite },
    seoResults: ceramicProSeo,
    url: 'https://ajayjayan0000-wq.github.io/ceramicprobh/',
    urlLabel: 'Test website',
    client: 'Ceramic Pro Bahrain',
    logo: { src: `${BASE}images/clients/ceramic-pro.webp`, width: 225, height: 225 },
    market: 'Bahrain',
    sector: 'Vehicle protection & detailing',
    period: null,
    engagement: null,
    summary: 'Performance marketing and SEO for a vehicle-protection studio in Bahrain, including KAVACA paint protection film — plus a test website designed and built with Claude.',
    services: ['Performance marketing', 'SEO', 'Test website built with Claude'],
    mediaLabel: 'Campaign creative and test website',
    roles: [],
    media: [
      { type: 'image', ...work('ceramic-pro-kavaca-lamborghini', 960, 1279), alt: 'Campaign poster: a Lamborghini protected with KAVACA paint protection film, for Ceramic Pro Bahrain.' },
      { ...video('ceramic-pro-mercedes-sl500'), alt: 'Campaign reel: a Mercedes-Benz SL 500 receiving paint protection at Ceramic Pro Bahrain.' },
      { ...video('ceramic-pro-mustang-dark-horse'), alt: 'Campaign reel: a Ford Mustang Dark Horse protected with KAVACA paint protection film.' },
      { ...video('ceramic-pro-bmw-m1000rr'), alt: 'Campaign reel: a BMW M1000 RR motorcycle wrapped in KAVACA paint protection film.' },
      ceramicProSite,
      { type: 'image', src: `${BASE}images/work/ceramic-pro-site-phone-480.webp`, width: 480, height: 1038, alt: 'Test website for Ceramic Pro Bahrain on a phone.' },
    ],
    results: [],
  },
  {
    slug: 'autokraft-uae',
    confirmed: true,
    seoResults: autokraftSeo,
    client: 'Autokraft UAE',
    logo: { src: `${BASE}images/clients/autokraft.webp`, width: 320, height: 127 },
    market: 'United Arab Emirates',
    sector: 'Automotive workshop equipment',
    period: null,
    engagement: null,
    summary: 'Performance marketing and SEO for a supplier of automotive workshop equipment in the UAE — from car lifts to paint booths.',
    services: ['Performance marketing', 'SEO'],
    roles: [],
    media: [
      { type: 'image', ...work('autokraft-wireless-hydraulic', 960, 1200), alt: 'Campaign poster for the Autokraft AK-WH30, a 30-ton wireless hydraulic lift for buses and trucks.' },
      { type: 'image', ...work('autokraft-paint-booth', 960, 1200), alt: 'Campaign poster for Autokraft UAE paint booth solutions.' },
      { ...video('autokraft-uae-projects'), alt: 'Campaign reel: Autokraft UAE workshop projects completed across the UAE.' },
      { ...video('autokraft-workshop'), alt: 'Campaign reel: “A workshop without Autokraft equipment is an incomplete workshop.”' },
    ],
    results: [],
  },
  {
    slug: 'green-mark-international',
    confirmed: true,
    claudeSite: { label: 'Website built with Claude', shot: greenMarkSite }, // featured in Work's AI section
    client: 'Green Mark International',
    logo: { src: `${BASE}images/clients/green-mark.webp`, width: 371, height: 300 },
    market: 'Qatar',
    sector: 'Wholesale fresh vegetables',
    url: 'https://ajayjayan0000-wq.github.io/Green-mark/',
    period: null,
    engagement: null,
    summary: 'Performance marketing, and a website designed and built with Claude, for a wholesale vegetable supplier to restaurants, hotels and supermarkets.',
    services: ['Performance marketing', 'Website built with Claude'],
    roles: [],
    mediaLabel: 'Website',
    media: [
      greenMarkSite,
      { type: 'image', src: `${BASE}images/work/green-mark-phone-480.webp`, width: 480, height: 958, alt: 'Green Mark International website on a phone.' },
      { type: 'image', ...work('green-mark-quote', 960, 506), alt: 'Green Mark International website: the “Request a quote” page with its enquiry form.' },
    ],
    results: [],
  },
  {
    slug: 'tellx',
    confirmed: true,
    client: 'TellX',
    logo: { src: `${BASE}images/clients/tellx.webp`, width: 320, height: 320 },
    market: 'Kochi, India',
    sector: 'Digital out-of-home (DOOH) advertising',
    url: 'https://tellx.in/',
    period: null,
    engagement: null,
    summary: 'Performance marketing for a digital out-of-home advertising company based in Kochi.',
    services: ['Performance marketing'],
    roles: [],
    media: [],
    results: [],
  },
  {
    slug: 'jack-and-jill-restaurant',
    confirmed: true,
    client: 'Jack & Jill Restaurant',
    logo: { src: `${BASE}images/clients/jack-and-jill.webp`, width: 150, height: 150 },
    market: 'Adliya, Bahrain',
    sector: 'Multi-cuisine restaurant',
    url: 'https://www.instagram.com/jackandjill_restaurant/',
    period: null,
    engagement: null,
    summary: 'Performance marketing for a multi-cuisine restaurant in Adliya, Bahrain.',
    services: ['Performance marketing'],
    roles: [],
    media: [],
    results: [],
  },
  {
    slug: 'washing-town-ayoor',
    confirmed: true,
    client: 'Washing Town Ayoor',
    logo: { src: `${BASE}images/clients/washing-town.webp`, width: 150, height: 150 },
    market: 'Ayoor, Kerala, India',
    sector: 'Car wash & detailing',
    url: 'https://www.instagram.com/washingtownayoor/',
    period: null,
    engagement: null,
    summary: 'Performance marketing for a car wash and detailing hub in Ayoor, Kerala.',
    services: ['Performance marketing'],
    roles: [],
    media: [],
    results: [],
  },
  {
    slug: 'print-mart-kollam',
    confirmed: true,
    client: 'Print Mart Kollam',
    logo: { src: `${BASE}images/clients/print-mart.webp`, width: 400, height: 400 },
    market: 'Kollam, Kerala, India',
    sector: 'Custom printing',
    period: null,
    engagement: null,
    summary: 'Performance marketing for a custom printing business in Kollam.',
    services: ['Performance marketing'],
    roles: [],
    media: [],
    results: [],
  },

  // ---- Example entry: shows the full schema. Never renders in production. ----
  {
    slug: 'example-client',
    confirmed: false,
    client: '[PLACEHOLDER] Client name',
    logo: null,
    market: '[PLACEHOLDER] Market',
    sector: '[PLACEHOLDER] Sector',
    period: '[PLACEHOLDER] YYYY – YYYY',
    engagement: '[PLACEHOLDER] e.g. Via Honeycomb Solutions',
    summary: '[PLACEHOLDER] One or two sentences on the brief and what was done.',
    services: ['[PLACEHOLDER] Service'],
    roles: [
      { task: '[PLACEHOLDER] Meta Ads campaigns', role: 'executed' },
      { task: '[PLACEHOLDER] Creative direction', role: 'managed' },
      { task: '[PLACEHOLDER] Poster design', role: 'team' },
    ],
    media: [{ type: 'placeholder', label: 'CLIENT-SCREENSHOT.WEBP', ratio: '4/5' }],
    results: [{ label: '[PLACEHOLDER] Metric', value: '[PLACEHOLDER] Value', source: '[PLACEHOLDER] Source' }],
  },
]

export const roleLabels = {
  executed: { label: 'Executed', note: 'Did the work hands-on' },
  managed: { label: 'Managed', note: 'Directed the work' },
  team: { label: 'Team', note: 'Delivered by the team Ajay coordinated' },
}

export const visibleCaseStudies = caseStudies.filter((c) => c.confirmed || import.meta.env.DEV)
