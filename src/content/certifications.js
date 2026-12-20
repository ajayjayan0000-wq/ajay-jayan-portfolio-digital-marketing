// Certificates. Issue dates only. `image: null` shows a labelled placeholder.
const BASE = import.meta.env.BASE_URL // '/' on a custom domain, '/repo/' on GitHub Pages

const img = (name, w1, h1, w2, h2) => ({
  src: `${BASE}images/certificates/${name}-${w2}.webp`,
  srcSet: `${BASE}images/certificates/${name}-${w1}.webp ${w1}w, ${BASE}images/certificates/${name}-${w2}.webp ${w2}w`,
  thumb: `${BASE}images/certificates/${name}-${w1}.webp`,
  width: w2,
  height: h2,
  thumbWidth: w1,
  thumbHeight: h1,
})

export const certifications = [
  { slug: 'cmi-level-7', title: 'CMI Level 7 Diploma in Strategic Management and Leadership Practice', issuer: 'Chartered Management Institute (CMI)', issued: 'June 2024', image: img('cmi-level-7', 640, 905, 1415, 2000) },
  { slug: 'google-ads-search', title: 'Google Ads Search Certification', issuer: 'Google', issued: 'September 2025', image: img('google-ads-search', 640, 495, 1600, 1237) },
  { slug: 'hubspot-digital-marketing', title: 'Digital Marketing Certified', issuer: 'HubSpot Academy', issued: 'September 2025', image: img('hubspot-digital-marketing', 640, 494, 1140, 880) },
  { slug: 'semrush-seo-essentials', title: 'SEO Essentials with Semrush', issuer: 'Semrush Academy', issued: '2025', image: img('semrush-seo-essentials', 640, 453, 1600, 1132) },
  { slug: 'semrush-on-page-seo', title: 'On-Page SEO Essentials with Semrush', issuer: 'Semrush Academy', issued: '2025', image: img('semrush-on-page-seo', 640, 453, 1600, 1132) },
  { slug: 'semrush-keyword-research', title: 'Keyword Research Essentials with Semrush', issuer: 'Semrush Academy', issued: '2025', image: img('semrush-keyword-research', 640, 453, 1600, 1132) },
  { slug: 'semrush-international-seo', title: 'International SEO', issuer: 'Semrush Academy', issued: '2025', image: img('semrush-international-seo', 640, 453, 1600, 1132) },
  // PLACEHOLDER — certificate file not supplied yet; add images and the issue date.
  { slug: 'ipcs-advanced-digital-marketing', title: 'Advanced Certification in Digital Marketing', issuer: 'IPCS Global', issued: null, image: null, placeholderLabel: 'IPCS-CERTIFICATE.WEBP' },
]
