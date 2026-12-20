import { Link } from 'react-router'
import Icon from './Icons'

const base = 'group inline-flex min-h-[52px] items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[1.0625rem] font-medium tracking-[-0.02em] transition-colors duration-200 select-none'
const variants = {
  solid: 'bg-ink text-white',
  outline: 'bg-paper-2 text-ink hover:bg-card-pale',
}

/** The round black badge with the green arrow. */
export function ArrowBadge({ size = 36, down = false }) {
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center justify-center rounded-full bg-ink text-green" style={{ width: size, height: size }}>
      <Icon name="arrow" size={size * 0.6} className={`transition-transform duration-300 ${down ? 'rotate-[135deg]' : 'group-hover:rotate-45'}`} />
    </span>
  )
}

/** Button: renders a router Link (`to`) or a <button>. */
export default function Button({ to, variant = 'solid', down, type = 'button', className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${className}`
  const inner = <><span>{children}</span><ArrowBadge down={down} /></>
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  return <button type={type} className={cls} {...rest}>{inner}</button>
}
