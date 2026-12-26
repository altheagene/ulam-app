import { pickDrawing } from '../pickDrawing.js'

// Every ingredient drawing, on a 120 x 120 canvas.
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

function bottle(glass, label, cap) {
  return (
    <>
      <rect x="50" y="8" width="20" height="14" rx="3" fill={cap} />
      <path d="M52 21h16v16c0 8 14 12 14 26v40c0 6-4 9-9 9H47c-5 0-9-3-9-9V63c0-14 14-18 14-26z" fill={glass} />
      <rect x="38" y="66" width="44" height="28" fill={label} />
      <path d="M46 76h28M46 85h18" stroke={glass} strokeWidth="4" {...line} />
      <path d="M46 58c2-6 8-8 10-14" stroke="#fff" strokeOpacity=".45" strokeWidth="4" {...line} />
    </>
  )
}

function bowl(filling) {
  return (
    <>
      {filling}
      <path d="M10 60h100c0 26-16 44-34 48H44C26 104 10 86 10 60z" fill="#3f7f86" />
      <path d="M14 70h92" stroke="#f7efdd" strokeWidth="4" strokeDasharray="1 11" {...line} />
    </>
  )
}

const drawings = {
  onion: (
    <>
      <path d="M46 104l-6 9M56 106l-2 10M66 106l3 10M75 104l7 8" stroke="#c9a878" strokeWidth="3" {...line} />
      <path d="M60 6c-1 18-8 27-26 38C6 62 8 104 60 107c52-3 54-45 26-63C68 33 61 24 60 6z" fill="#96306f" />
      <path d="M60 30c-3 10-10 16-22 24-22 16-18 44 22 46 40-2 44-30 22-46-12-8-19-14-22-24z" fill="#f8e6f0" />
      <path d="M60 42c-34 22-38 44-12 56M60 42c34 22 38 44 12 56M60 48c-18 20-20 38-6 51M60 48c18 20 20 38 6 51M60 54v44" stroke="#c06a9f" strokeWidth="3" {...line} />
    </>
  ),
  garlic: (
    <>
      <path d="M56 8c2 18-4 28-20 38C10 62 12 98 54 100c44-2 46-38 20-54C62 38 62 26 66 8z" fill="#f3e3c8" />
      <path d="M58 40C36 56 32 80 46 98M62 40c22 16 24 40 12 57M60 42v57" stroke="#b9976c" strokeWidth="3" {...line} />
      <path d="M74 112c-3-16 8-30 26-34 8 14 4 32-14 38-6 1-10 0-12-4z" fill="#ecd3b4" />
      <path d="M82 108c1-10 6-18 14-24" stroke="#c9a47c" strokeWidth="3" {...line} />
    </>
  ),
  tomato: (
    <>
      <circle cx="60" cy="62" r="48" fill="#d9402f" />
      <circle cx="60" cy="62" r="40" fill="#f27a62" />
      {[0, 72, 144, 216, 288].map((turn) => (
        <g key={turn} transform={`rotate(${turn} 60 62)`}>
          <path d="M60 52c-14-6-16-18-10-24 6-4 14-4 20 0 6 6 4 18-10 24z" fill="#c93426" />
          <path d="M55 36l1 5M65 36l-1 5" stroke="#fbe3a2" strokeWidth="4" {...line} />
        </g>
      ))}
    </>
  ),
  pepper: (
    <>
      <path d="M56 28c-2-10 2-18 12-22l7 6c-7 4-8 9-7 16z" fill="#4c7a3a" />
      <path d="M60 30c-14-12-44-8-46 20-2 26 14 58 30 60 8 1 10-4 16-4s8 5 16 4c16-2 32-34 30-60-2-28-32-32-46-20z" fill="#d63a2a" />
      <path d="M60 42c-12-10-32-6-34 12-1 18 10 42 20 44 6 1 8-4 14-4s8 5 14 4c10-2 21-26 20-44-2-18-22-22-34-12z" fill="#f4836b" />
      <path d="M60 44v50" stroke="#fbd9c4" strokeWidth="6" {...line} />
      <path d="M46 46c6-6 22-6 28 0 0 12-6 18-14 20-8-2-14-8-14-20z" fill="#fbeccb" />
      <path d="M53 50v3M60 48v3M67 50v3M56 57v2M64 57v2" stroke="#e2b65a" strokeWidth="4" {...line} />
    </>
  ),
  chili: (
    <>
      <path d="M30 24c-4-6-3-12 2-17" stroke="#4c7a3a" strokeWidth="6" {...line} />
      <path d="M18 30c4-10 22-12 28 0-6 6-22 6-28 0z" fill="#4c7a3a" />
      <path d="M19 32c-2 40 24 72 76 78-30-18-46-42-50-78-8 5-18 5-26 0z" fill="#d63a2a" />
      <path d="M28 44c4 24 16 40 32 50" stroke="#f79a80" strokeWidth="4" {...line} />
      <path d="M72 30c4-9 20-9 24 1-6 5-18 5-24-1z" fill="#4c7a3a" />
      <path d="M73 32c-2 26 8 46 32 56-12-16-13-34-10-56-6 4-16 4-22 0z" fill="#e85a3f" />
    </>
  ),
  carrot: (
    <>
      <path d="M78 40C74 24 80 12 90 6c4 10 2 18-4 26 6-10 16-14 26-12-2 12-12 20-26 24z" fill="#5d8f45" />
      <path d="M62 38c10-8 26 6 20 20-12 26-34 46-68 56 6-34 22-60 48-76z" fill="#ec8432" />
      <path d="M52 50l10 8M40 64l12 10M58 76l8 7M32 82l8 6" stroke="#c9601a" strokeWidth="4" {...line} />
    </>
  ),
  egg: (
    <>
      <path d="M58 14c20-6 28 10 40 20 16 14 10 34 2 46-8 14-24 12-36 24-14 10-34 2-42-10-8-14 0-24-4-38-4-20 18-36 40-42z" fill="#fffdf6" stroke="#dcc9a4" strokeWidth="3" />
      <circle cx="60" cy="58" r="22" fill="#f5b22d" />
      <path d="M48 54c1-6 5-9 11-10" stroke="#fde7a5" strokeWidth="5" {...line} />
    </>
  ),
  chicken: (
    <>
      <path d="M80 78l18 18" stroke="#efdcbc" strokeWidth="13" {...line} />
      <circle cx="104" cy="94" r="9" fill="#efdcbc" />
      <circle cx="95" cy="104" r="9" fill="#efdcbc" />
      <path d="M18 26c18-22 50-16 62 6 8 16 2 28 6 40 2 8-6 16-14 14-12-4-24 2-40-6C10 70 4 44 18 26z" fill="#c9702c" />
      <path d="M26 34c10-12 28-12 38-2" stroke="#eda55f" strokeWidth="6" {...line} />
      <path d="M36 56l4 4M54 50l4 5M52 68l5 3" stroke="#93490f" strokeWidth="4" {...line} />
    </>
  ),
  pork: (
    <>
      <path d="M20 34C36 10 74 12 96 28c20 16 14 50-6 66-20 14-52 14-68-2C6 76 8 52 20 34z" fill="#fbe6de" />
      <path d="M28 40c12-18 42-16 58-4 16 14 12 38-4 50-16 10-40 10-52-2-12-14-10-30-2-44z" fill="#e58283" />
      <path d="M38 50c12 6 16-8 30 0M42 72c10-10 22 4 36-8M66 34c0 10 12 8 14 18" stroke="#fbdcd8" strokeWidth="5" {...line} />
    </>
  ),
  beef: (
    <>
      <path d="M14 50c2-26 32-36 58-32 26 2 40 20 34 40-4 18-24 18-34 30-12 16-36 18-48 4C14 80 12 66 14 50z" fill="#f6dccb" />
      <path d="M22 52c2-20 28-28 50-24 20 2 30 14 26 28-4 14-22 14-32 26-10 12-26 14-34 4-8-10-11-22-10-34z" fill="#a93a35" />
      <circle cx="46" cy="50" r="9" fill="#fbf6ea" />
      <path d="M62 42c8 2 14 0 22 6M58 64c8-2 12-6 20-6M36 72c4 2 8 2 12 0" stroke="#e9b3a4" strokeWidth="4" {...line} />
    </>
  ),
  fish: (
    <>
      <path d="M86 60l28-26c-4 18-4 34 0 52z" fill="#3f7f86" />
      <path d="M48 32c10-14 24-14 32-8l-6 16zM52 86c6 10 16 12 24 8l-8-14z" fill="#3f7f86" />
      <path d="M6 62c18-34 60-40 90-2-30 38-72 34-90 2z" fill="#6fb0b0" />
      <path d="M10 66c22 24 58 24 80 0-28 8-54 8-80 0z" fill="#e6f0e4" />
      <path d="M36 42c8 12 8 26 0 40M52 50c4 6 4 12 0 18M66 50c4 6 4 12 0 18" stroke="#2f656c" strokeWidth="4" {...line} />
      <circle cx="24" cy="57" r="4" fill="#17352b" />
    </>
  ),
  shrimp: (
    <>
      <path d="M30 30C20 16 10 14 4 18M34 26C30 12 22 6 14 6" stroke="#c94f37" strokeWidth="3" {...line} />
      <path d="M24 34c30-22 80-10 82 30 2 30-26 46-50 42 18-8 26-20 20-34-8-16-36-8-52-22-4-4-4-12 0-16z" fill="#f0805f" />
      <path d="M58 24c-2 12-4 20-10 28M80 32c-6 10-10 16-14 24M100 52c-10 4-16 8-24 14M100 78c-8 0-16-2-24-4" stroke="#fbc9b3" strokeWidth="5" {...line} />
      <path d="M58 106c-14-4-22 0-28 8 12 4 24 2 28-8zM56 104c-10-10-20-12-28-8 6 10 18 14 28 8z" fill="#c94f37" />
      <circle cx="34" cy="38" r="4" fill="#17352b" />
    </>
  ),
  rice: bowl(
    <>
      <path d="M16 62c4-28 24-40 44-40s40 12 44 40z" fill="#fffdf6" stroke="#d3c19b" strokeWidth="3" />
      <path d="M38 44l6-3M54 34l7 1M72 42l6 4M50 52l6-2M68 54l7-1M84 54l4 3M30 56l4-3" stroke="#dccfb4" strokeWidth="4" {...line} />
    </>,
  ),
  noodles: bowl(
    <>
      <path d="M16 62c4-26 24-36 44-36s40 10 44 36z" fill="#f3cf63" />
      <path d="M22 58c4-20 28-26 36-10M40 58c0-20 30-24 36-4M62 56c4-16 26-14 34 2M34 38c10-10 30-10 44-2" stroke="#c99527" strokeWidth="4" {...line} />
      <path d="M74 8L54 44M88 12L62 46" stroke="#8b4a2b" strokeWidth="5" {...line} />
    </>,
  ),
  mushroom: (
    <>
      <path d="M46 58h28c-2 18 0 32 8 44-12 10-32 10-44 0 8-12 10-26 8-44z" fill="#f4e5cf" />
      <path d="M8 58C10 26 34 12 60 12s50 14 52 46c-4 14-22 14-30 6-4 6-10 4-10-2H48c0 6-6 8-10 2-8 8-26 8-30-6z" fill="#c89f79" />
      <path d="M20 54c2-20 20-32 40-32s38 12 40 32c-6 4-14 2-16-6H36c-2 8-10 10-16 6z" fill="#fbf2e2" />
      <path d="M44 48c-4 6-8 8-12 8M76 48c4 6 8 8 12 8" stroke="#8a5a3b" strokeWidth="5" {...line} />
    </>
  ),
  potato: (
    <>
      <path d="M56 14c22-8 48 6 52 28 2 20-14 30-30 28-24 0-44-10-42-30 0-12 8-22 20-26z" fill="#b5803f" />
      <path d="M18 54c16-14 46-10 58 6 12 18 2 42-20 46-22 4-44-4-48-22-2-12 2-22 10-30z" fill="#d6a45a" />
      <path d="M26 68l5 1M48 64l4 3M36 88l5-1M58 84l3-3M78 32l4 3M92 50l1 4" stroke="#8a5a26" strokeWidth="4" {...line} />
    </>
  ),
  eggplant: (
    <>
      <path d="M92 20c4-6 10-10 16-10" stroke="#4c7a3a" strokeWidth="8" {...line} />
      <path d="M74 30c14 0 20 10 18 24-4 30-34 56-62 58-20 0-26-20-12-34 20-18 34-22 56-48z" fill="#5b2a5e" />
      <path d="M66 32c4-14 18-20 30-14 8 8 6 24-4 32-2-8-6-10-10-6-2-8-8-14-16-12z" fill="#5d8f45" />
      <path d="M26 92c6-14 20-20 32-32" stroke="#a271a3" strokeWidth="5" {...line} />
    </>
  ),
  greens: (
    <>
      <path d="M50 114c-4-26-8-36-20-46h60c-12 10-16 20-20 46z" fill="#eef0d6" />
      <path d="M52 74C22 80 4 60 14 36c4-10 14-14 22-12 14 6 20 26 16 50z" fill="#4c7a3a" />
      <path d="M68 74c30 6 48-14 38-38-4-10-14-14-22-12-14 6-20 26-16 50z" fill="#5d8f45" />
      <path d="M60 84C36 64 34 26 60 6c26 20 24 58 0 78z" fill="#74a653" />
      <path d="M60 108V24M60 62l-12-12M60 62l12-12M46 78C40 62 34 50 26 42M74 78c6-16 12-28 20-36" stroke="#eef0d6" strokeWidth="4" {...line} />
    </>
  ),
  cheese: (
    <>
      <path d="M8 60L84 18c18 6 28 20 28 42z" fill="#f9d873" />
      <path d="M8 60h104v42H8z" fill="#efb636" />
      <circle cx="36" cy="80" r="9" fill="#cf8f1c" />
      <circle cx="72" cy="88" r="7" fill="#cf8f1c" />
      <circle cx="92" cy="72" r="6" fill="#cf8f1c" />
    </>
  ),
  citrus: (
    <>
      <circle cx="60" cy="60" r="48" fill="#7aa23a" />
      <circle cx="60" cy="60" r="41" fill="#f5f2cf" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
        <path key={turn} d="M60 56L47 27c8-6 18-6 26 0z" fill="#c8d65a" transform={`rotate(${turn} 60 60)`} />
      ))}
    </>
  ),
  ginger: (
    <>
      <path d="M12 72c-4-14 10-22 22-16 2-12-4-24 6-32 12-6 22 4 20 18 0 8 6 10 14 8 6-14 22-20 32-10 8 12-2 22-14 24 4 14 0 30-14 32-12 0-14-10-18-18-14 10-42 14-48-6z" fill="#d9a866" />
      <path d="M26 62c4 4 4 10 2 14M42 38c6 0 10-2 14-4M60 58c4 6 4 14 0 20M84 52c2 6 2 10 0 14" stroke="#a87436" strokeWidth="4" {...line} />
    </>
  ),
  coconut: (
    <>
      <circle cx="60" cy="60" r="49" fill="#6b4427" />
      <circle cx="60" cy="60" r="39" fill="#fffdf6" />
      <circle cx="60" cy="62" r="25" fill="#dfe9e2" />
      <path d="M44 56c4-8 12-12 22-10" stroke="#fff" strokeWidth="5" {...line} />
    </>
  ),
  tofu: (
    <>
      <path d="M12 48l44-22 52 18-42 26z" fill="#fffdf6" />
      <path d="M12 48l54 22v38L14 86z" fill="#f1e4c8" />
      <path d="M66 70l42-26v36l-42 28z" fill="#dcc7a0" />
      <path d="M26 66l4 2M44 84l4 2M30 80l3 1M84 74l4-3" stroke="#c5a873" strokeWidth="4" {...line} />
    </>
  ),
  soy: bottle('#33231c', '#d63a2a', '#d63a2a'),
  vinegar: bottle('#cfe0cf', '#5d8f45', '#5d8f45'),
  oil: bottle('#e9b832', '#fff6d8', '#d63a2a'),
  sauce: bottle('#c93426', '#fbe3a2', '#fffdf6'),
  mound: (
    <>
      <path d="M8 98c14-14 26-52 52-66 26 14 38 52 52 66-20 10-84 10-104 0z" fill="#fff8ea" stroke="#dcc8a2" strokeWidth="3" />
      <path d="M40 74l3 2M58 54l3 2M72 78l3-2M54 88l4 1M84 90l3-2M30 92l3 1M62 68l2 2" stroke="#cbb283" strokeWidth="4" {...line} />
    </>
  ),
  water: (
    <>
      <path d="M26 12h68l-8 92c0 5-4 8-9 8H43c-5 0-9-3-9-8z" fill="#dfeceb" />
      <path d="M29 42c14 6 22-6 34 0s18 4 28 0l-5 60c0 4-3 6-7 6H41c-4 0-7-2-7-6z" fill="#8dbfca" />
      <path d="M42 54l3 40" stroke="#fff" strokeOpacity=".6" strokeWidth="6" {...line} />
    </>
  ),
  bayleaf: (
    <>
      <path d="M14 96C10 52 38 14 78 10c6 42-22 80-64 86z" fill="#6d8a48" />
      <path d="M44 108c4-34 30-58 64-58-2 34-28 60-64 58z" fill="#8ca35c" />
      <path d="M16 94C32 66 50 40 76 14M46 106c18-20 36-38 60-54M34 66l-6-12M50 46l18-2M66 86l-2-14M80 72l14 0" stroke="#dbe0ab" strokeWidth="3" {...line} />
    </>
  ),
  peppercorn: (
    <>
      {[[34, 40], [62, 28], [86, 46], [48, 66], [76, 74], [28, 84], [58, 94], [92, 92]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="11" fill="#3b2a24" />
          <path d={`M${x - 5} ${y - 3}c2-3 5-4 8-3`} stroke="#947767" strokeWidth="3" {...line} />
        </g>
      ))}
    </>
  ),
  jar: (
    <>
      <rect x="32" y="10" width="56" height="18" rx="4" fill="#96306f" />
      <path d="M34 28h52c10 6 14 12 14 22v48c0 8-5 13-13 13H33c-8 0-13-5-13-13V50c0-10 4-16 14-22z" fill="#c4dcd6" />
      <rect x="20" y="54" width="80" height="36" fill="#fffdf6" />
      <path d="M34 66h52M34 78h32" stroke="#96306f" strokeWidth="4" {...line} />
    </>
  ),
}

export default function Illustration(props) {
  return (
    <svg className="illustration" viewBox="0 0 120 120" aria-hidden="true">
      <g filter="url(#painted)">{drawings[pickDrawing(props.name)]}</g>
    </svg>
  )
}

/** Gives every drawing a slightly rough edge and a dry-brush grain. Rendered once per page. */
export function PaintedFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="painted" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4" result="wobble" />
        <feDisplacementMap in="SourceGraphic" in2="wobble" scale="3.5" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="8" />
        <feColorMatrix values="0 0 0 0 .2  0 0 0 0 .1  0 0 0 0 .05  0 0 0 1.1 -.53" />
        <feComposite in2="shape" operator="in" result="grain" />
        <feMerge>
          <feMergeNode in="shape" />
          <feMergeNode in="grain" />
        </feMerge>
      </filter>
    </svg>
  )
}
