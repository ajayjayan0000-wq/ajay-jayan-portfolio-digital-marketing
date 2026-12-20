// Site-wide settings: routes, SEO copy.

// Live address, no trailing slash. The build takes its base path from this, so to move to
// a custom domain replace it here, in index.html, public/robots.txt and public/sitemap.xml.
export const SITE_URL = 'https://ajayjayan0000-wq.github.io/ajay-jayan-portfolio-digital-marketing'
export const SHARE_IMAGE = '/images/og/share.jpg'

const suffix = 'Ajay Jayan | Performance Marketing & Digital Strategy'

export const seo = {
  home: {
    title: 'Ajay Jayan — Performance Marketing & Digital Strategy Specialist',
    description: 'Performance marketing and digital strategy: Meta Ads, Google Ads, SEO, tracking, AI web design and AI video for clients across the GCC, UAE and UK.',
  },
  about: {
    title: `About me — ${suffix}`,
    description: 'Experience, education and working principles: freelance digital strategy for GCC and UAE clients, London marketing roles and a UK MBA.',
  },
  expertise: {
    title: `Expertise — ${suffix}`,
    description: 'Services: performance marketing on Google, Meta, TikTok, Snapchat, LinkedIn and Spotify, SEO, web and poster design, video editing, AI, tracking and CRM.',
  },
  work: {
    title: `Work — ${suffix}`,
    description: 'Performance marketing and SEO clients across Bahrain, the UAE and India, from vehicle protection to restaurants.',
  },
  certifications: {
    title: `Certifications — ${suffix}`,
    description: 'Eight certificates: CMI Level 7, Google Ads Search, HubSpot Digital Marketing, four Semrush SEO courses and IPCS Global.',
  },
  contact: {
    title: `Contact — ${suffix}`,
    description: 'Get in touch with Ajay Jayan about a performance marketing role or a digital marketing project. Email or LinkedIn.',
  },
  notFound: {
    title: `Page not found — ${suffix}`,
    description: 'This page does not exist. Go to the home page or see the work.',
  },
}

export const navLinks = [
  { to: '/work', label: 'Work' },
  { to: '/expertise', label: 'Expertise' },
  { to: '/about', label: 'About me' },
  { to: '/certifications', label: 'Certifications' },
]
