/** Centred section header: small grey label and title. */
export default function SectionHeader({ label, title, id }) {
  return (
    <header className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
      {label && <p className="t-label">{label}</p>}
      <h2 id={id} className="t-h2 mt-3 w-full" data-reveal="lines">{title}</h2>
    </header>
  )
}
