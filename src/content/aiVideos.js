// Ajay's own AI-made sample reels, shown on the Work page under the AI websites.
// The shops and characters are made up. None of these is client work.
const BASE = import.meta.env.BASE_URL

const reel = (name) => ({ src: `${BASE}video/ai-reel-${name}.mp4`, poster: `${BASE}images/work/ai-reel-${name}-poster.webp`, width: 720, height: 1280 })

export const aiVideos = [
  { ...reel('meta-ads'), topic: 'Meta Ads', title: 'Tired ad? Say something new.', alt: 'Animated reel about a lemonade seller who needs a new ad, not a bigger budget.' },
  { ...reel('seo'), topic: 'SEO', title: 'Use the words your customers search for.', alt: 'Animated reel about a shoe repair shop that moves to page one by using its customers’ words.' },
  { ...reel('google-ads'), topic: 'Google Ads', title: 'Pay for buyers, not browsers.', alt: 'Animated reel about a wedding cake baker who uses negative keywords to stop paying for the wrong clicks.' },
  { ...reel('website'), topic: 'Web Design', title: 'One page. One goal. One button.', alt: 'Animated reel about a website with nine doors that works better with one clear door.' },
  { ...reel('pomodoro'), topic: 'Study tip, in Malayalam', title: 'The Pomodoro technique.', alt: 'Animated reel in Malayalam explaining the Pomodoro technique: 25 minutes of focus, then a short break.' },
]
