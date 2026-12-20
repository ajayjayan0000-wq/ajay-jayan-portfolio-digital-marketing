/** Small in-house line icons (no icon library). All decorative: the text beside them carries the meaning. */
const P = {
  arrow: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7.5 8 6 8-6" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="3" /><path d="M16 8V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  linkedin: <><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M8 10.5V16M8 7.8v.1M12 16v-5.5M12 13c0-1.5 1-2.5 2.2-2.5S16 11.3 16 13v3" /></>,
  external: <><path d="M14 4h6v6M20 4l-8 8" /><path d="M18 14v3a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3h3" /></>,
  whatsapp: <><path d="m4 20 1.2-4A8.4 8.4 0 1 1 8.2 18.9z" /><path d="M9.3 8.1c-.9.7-1 1.9.5 3.9s3.2 3 4.2 3c.9 0 1.6-.7 1.7-1.5l-2-1.1-.9.9c-1-.5-1.8-1.4-2.2-2.3l.8-.8z" /></>,
  menu: <path d="M8 7h12M4 12h16M4 17h10" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  play: <path d="M8 5.5v13l11-6.5z" fill="currentColor" />,
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" /><path d="M12 12h.01" /></>,
  cursor: <path d="m5 4 14 6-6 2.5L10.5 19z" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
  spark: <path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18" />,
  video: <><rect x="3.5" y="5.5" width="17" height="13" rx="3.5" /><path d="m10.5 9.5 4 2.5-4 2.5z" /></>,
  scissors: <><circle cx="6" cy="7" r="2.5" /><circle cx="6" cy="17" r="2.5" /><path d="M8.2 8.3 20 16M8.2 15.7 20 8" /></>,
  pen: <path d="m4 20 1-5L16 4l4 4L9 19zM14 6l4 4" />,
}

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
      {P[name]}
    </svg>
  )
}
