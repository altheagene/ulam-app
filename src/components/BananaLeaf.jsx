const VEINS = [40, 74, 108, 142, 176, 210, 244, 278, 312, 346]

export default function BananaLeaf(props) {
  return (
    <svg className={props.className} viewBox="0 0 400 160" aria-hidden="true">
      <g filter="url(#painted)">
        <path d="M4 84C50 22 130 2 196 8l6 20 12-19c70 4 132 26 182 62-38 40-84 62-134 72l-10-18-8 21C150 156 62 140 4 84z" fill="#5c8f4e" />
        <path d="M4 84C130 72 262 66 396 71c-38 40-84 62-134 72l-10-18-8 21C150 156 62 140 4 84z" fill="#4a7b43" />
        <g fill="none" stroke="#8fb872" strokeWidth="2.5" strokeLinecap="round">
          {VEINS.map((x) => {
            const reach = 52 * Math.sin((Math.PI * x) / 400)
            return <path key={x} d={`M${x} 77l26 ${-reach}M${x} 77l26 ${reach}`} />
          })}
          <path d="M4 84C130 72 262 66 396 71" stroke="#c9d99a" strokeWidth="5" />
        </g>
      </g>
    </svg>
  )
}
