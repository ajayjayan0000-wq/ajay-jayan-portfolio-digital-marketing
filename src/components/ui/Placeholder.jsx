/**
 * Clearly labelled placeholder for a missing asset: a grey hatched block in a fixed
 * aspect ratio, labelled with the intended file name.
 */
export default function Placeholder({ label, ratio = '4/5', note = 'Placeholder — asset to come', className = '', as: Tag = 'div' }) {
  return (
    <Tag role="img" aria-label={`Placeholder for ${label}`} className={`ph relative block w-full overflow-hidden rounded-[20px] ${className}`} style={{ aspectRatio: ratio }}>
      <span className="absolute inset-0 flex flex-col justify-end gap-1 p-4 text-left text-[0.875rem] leading-snug">
        <span className="text-body">{note}</span>
        <span className="font-medium">{label}</span>
      </span>
    </Tag>
  )
}
