/** Client logo, or the client's name when no logo exists yet. */
export default function ClientMark({ client, size = 64, className = '' }) {
  if (client.logo) {
    const ratio = client.logo.width / client.logo.height
    return (
      <img
        src={client.logo.src}
        alt={`${client.client} logo`}
        width={Math.round(size * ratio)}
        height={size}
        loading="lazy"
        decoding="async"
        className={`object-contain ${className}`}
        style={{ height: size, width: 'auto' }}
      />
    )
  }
  return (
    <span className={`ph inline-flex items-center justify-center rounded-xl px-4 text-center text-[0.875rem] font-medium leading-tight ${className}`} style={{ height: size, minWidth: size }} title="Logo placeholder">
      {client.client}
    </span>
  )
}
