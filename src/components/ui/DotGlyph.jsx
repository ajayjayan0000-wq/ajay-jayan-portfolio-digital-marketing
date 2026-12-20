// Dot-matrix pictograms for the page cards. '#' bright, '+' mid, '.' faint.
const MAPS = {
  // rising bars
  work: ['........#', '........#', '......#.#', '......#.#', '....#.#.#', '..#.#.#.#', '..#.#.#.#', '#.#.#.#.#', '#.#.#.#.#'],
  // funnel
  expertise: ['#########', '+#######+', '.+#####+.', '..+###+..', '...+#+...', '....#....', '....#....', '....#....', '....+....'],
  // steps
  contact: ['.........', '#########', '##.....##', '#.#...#.#', '#..#.#..#', '#...#...#', '#.......#', '#########', '.........'],
  // person
  about: ['...###...', '..#####..', '..#####..', '..#####..', '...###...', '.........', '..+###+..', '.#######.', '#########'],
  // rosette
  certifications: ['...###...', '.##+++##.', '.#+.#.+#.', '#+.###.+#', '.#+.#.+#.', '.##+++##.', '...###...', '..#+.+#..', '.#+...+#.'],
}
const OPACITY = { '#': 0.95, '+': 0.5, '.': 0.2 }

/** One path per brightness level, so a whole pictogram is three DOM nodes. */
export default function DotGlyph({ name, fill = '#fff', className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 90 90" className={className} fill={fill}>
      {Object.entries(OPACITY).map(([ch, o]) => {
        let d = ''
        MAPS[name].forEach((row, y) => [...row].forEach((c, x) => {
          if (c === ch) d += `M${x * 10 + 1} ${y * 10 + 5}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`
        }))
        return d && <path key={ch} d={d} fillOpacity={o} />
      })}
    </svg>
  )
}
