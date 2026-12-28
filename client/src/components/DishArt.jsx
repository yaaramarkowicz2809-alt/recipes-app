// Flat top-down illustrations, one per category, so every recipe has a picture without uploads.

const Plate = ({ color = '#fffaf0', rim = '#efe4cf' }) => (
  <>
    <circle cx="104" cy="106" r="80" fill="#000" opacity="0.12" />
    <circle cx="100" cy="100" r="80" fill={color} />
    <circle cx="100" cy="100" r="62" fill="none" stroke={rim} strokeWidth="3" />
  </>
);

const Leaf = ({ x, y, turn = 0, size = 1, color = '#3f8f4f' }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size})`}>
    <path d="M0-16C11-9 11 8 0 16C-11 8-11-9 0-16Z" fill={color} />
    <path d="M0-12V13" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" />
  </g>
);

const Tomato = ({ x, y, r = 12 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#d8392b" />
    <circle r={r * 0.74} fill="#ee6a50" />
    {[0, 120, 240].map((turn) => (
      <ellipse key={turn} cx="0" cy={-r * 0.38} rx={r * 0.2} ry={r * 0.27} fill="#f9d28a" transform={`rotate(${turn})`} />
    ))}
  </g>
);

const Cucumber = ({ x, y, r = 12 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#3b7f3f" />
    <circle r={r * 0.82} fill="#d6ecb0" />
    {[0, 60, 120, 180, 240, 300].map((turn) => (
      <ellipse key={turn} cy={-r * 0.42} rx={r * 0.08} ry={r * 0.17} fill="#93bf68" transform={`rotate(${turn})`} />
    ))}
  </g>
);

const Egg = ({ x, y, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <path d="M-19-4C-20-18-5-22 5-18C18-19 23-5 18 5C17 18 3 21-6 17C-18 17-21 6-19-4Z" fill="#fffdf6" />
    <circle r="8.5" fill="#f7a823" />
    <circle cx="-2.5" cy="-3" r="2.4" fill="#ffd784" />
  </g>
);

const Lemon = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#f3b61f" />
    <circle r={r * 0.86} fill="#fff6d2" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
      <path key={turn} d={`M0 ${-r * 0.1}L${r * 0.27} ${-r * 0.7}Q0 ${-r * 0.88} ${-r * 0.27} ${-r * 0.7}Z`} fill="#fbd34f" transform={`rotate(${turn})`} />
    ))}
  </g>
);

const Toast = ({ x, y, turn }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <rect x="-17" y="-29" width="34" height="58" rx="16" fill="#b9722f" />
    <rect x="-13.5" y="-25.5" width="27" height="51" rx="13" fill="#f0c98a" />
    <Tomato x={0} y={-12} r={9} />
    <Tomato x={1} y={8} r={9} />
    <Leaf x={3} y={-2} turn={60} size={0.55} />
  </g>
);

const scatter = (points, draw) => points.map(([x, y, turn = 0], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`}>{draw}</g>);

const DISHES = {
  'מנה ראשונה': {
    background: '#ffd3b0',
    art: (
      <>
        <Plate />
        <Toast x={62} y={104} turn={-14} />
        <Toast x={101} y={98} turn={4} />
        <Toast x={139} y={104} turn={18} />
      </>
    ),
  },
  'מנה עיקרית': {
    background: '#ffd1da',
    art: (
      <>
        <circle cx="105" cy="107" r="78" fill="#000" opacity="0.14" />
        <rect x="88" y="160" width="24" height="70" rx="11" fill="#23282b" />
        <circle cx="100" cy="100" r="78" fill="#2f3538" />
        <circle cx="100" cy="100" r="68" fill="#b92d1f" />
        <circle cx="100" cy="100" r="63" fill="#d9452c" />
        {scatter([[56, 88, 20], [146, 118, 70], [98, 152, 10], [104, 52, 95], [66, 138, 50]], <rect x="-10" y="-3" width="20" height="6" rx="3" fill="#f0752f" />)}
        <Egg x={78} y={76} />
        <Egg x={128} y={82} turn={70} />
        <Egg x={104} y={124} turn={150} />
        <Leaf x={101} y={92} turn={35} size={0.6} />
        <Leaf x={62} y={112} turn={-50} size={0.6} />
        <Leaf x={142} y={138} turn={110} size={0.55} />
      </>
    ),
  },
  'תוספת': {
    background: '#ffe0bd',
    art: (
      <>
        <Plate color="#a65a70" rim="#bb7689" />
        <circle cx="100" cy="100" r="58" fill="#fff4d9" />
        {scatter([[70, 84, 20], [92, 66, 80], [120, 72, 140], [134, 98, 40], [122, 126, 100], [94, 136, 10], [68, 116, 60], [100, 98, 120], [84, 104, 0], [114, 106, 70], [104, 82, 30], [78, 132, 90]], <rect x="-6" y="-2" width="12" height="4" rx="2" fill="#e8d3a2" />)}
        {scatter([[82, 76], [130, 84], [110, 118], [72, 100], [96, 120], [118, 94], [104, 58], [136, 114]], <circle r="6" fill="#5da24c" />)}
        {scatter([[96, 86, 10], [122, 110, 35], [80, 122, 60], [112, 72, 20], [64, 90, 45], [104, 140, 15]], <rect x="-5" y="-5" width="10" height="10" rx="2" fill="#f07f2b" />)}
      </>
    ),
  },
  'סלט': {
    background: '#ffd9df',
    art: (
      <>
        <Plate color="#f7efe0" rim="#e2d3b7" />
        <circle cx="100" cy="100" r="60" fill="#5fa552" />
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((turn, i) => (
          <g key={turn} transform={`rotate(${turn} 100 100)`}>
            <Leaf x={100} y={54} turn={15} size={1.25} color={i % 2 ? '#3f8f4f' : '#79b95a'} />
          </g>
        ))}
        <Cucumber x={78} y={82} r={15} />
        <Cucumber x={122} y={118} r={15} />
        <Tomato x={118} y={80} r={16} />
        <Tomato x={80} y={120} r={16} />
        <Cucumber x={100} y={100} r={13} />
      </>
    ),
  },
  'מרק': {
    background: '#ffe3cc',
    art: (
      <>
        <Plate color="#f4ead8" rim="#dccdb0" />
        <circle cx="100" cy="100" r="58" fill="#d96b1f" />
        <circle cx="100" cy="100" r="54" fill="#f0892f" />
        <path d="M100 100m-34 4c4-32 58-40 66-6c5 26-38 38-48 14c-6-17 22-26 28-10" fill="none" stroke="#fff3da" strokeWidth="6" strokeLinecap="round" />
        <Leaf x={84} y={78} turn={-40} size={0.7} />
        <Leaf x={126} y={130} turn={60} size={0.7} />
        {scatter([[70, 126], [112, 66], [140, 84], [92, 142], [64, 88]], <circle r="2.6" fill="#7a2f10" />)}
      </>
    ),
  },
  'מאפה': {
    background: '#fbc9d2',
    art: (
      <>
        <Plate color="#fdf1dc" rim="#ecd8b4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
          <g key={turn} transform={`rotate(${turn} 100 100)`}>
            <path d="M78 66C82 40 116 38 124 62C118 76 92 82 78 66Z" fill="#a85c1f" />
            <path d="M82 63C87 45 112 43 119 60C113 70 94 74 82 63Z" fill="#d98f3d" />
            <ellipse cx="96" cy="56" rx="2" ry="3.4" fill="#fff0cb" transform="rotate(30 96 56)" />
            <ellipse cx="107" cy="60" rx="2" ry="3.4" fill="#fff0cb" transform="rotate(-20 107 60)" />
          </g>
        ))}
        <circle cx="100" cy="100" r="17" fill="#fdf1dc" />
      </>
    ),
  },
  'קינוח': {
    background: '#ffd9b8',
    art: (
      <>
        <Plate />
        <circle cx="100" cy="100" r="56" fill="#4a2417" />
        <circle cx="100" cy="100" r="49" fill="#6b3723" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
          <g key={turn} transform={`rotate(${turn} 100 100)`}>
            <circle cx="100" cy="60" r="9" fill="#fff3ea" />
            <circle cx="100" cy="60" r="5.5" fill="#d42f45" />
          </g>
        ))}
        <path d="M100 100L88 160L124 156Z" fill="#fffaf0" />
        <path d="M100 100L88 160M100 100L124 156" stroke="#35170d" strokeWidth="3" />
        {scatter([[84, 92, 20], [112, 88, 80], [98, 80, 140], [82, 110, 60], [120, 106, 10]], <rect x="-5" y="-1.5" width="10" height="3" rx="1.5" fill="#f3b61f" />)}
      </>
    ),
  },
  'משקה': {
    background: '#fdd3d8',
    art: (
      <>
        <circle cx="106" cy="108" r="66" fill="#000" opacity="0.12" />
        <circle cx="100" cy="100" r="66" fill="#f4fbf9" />
        <circle cx="100" cy="100" r="57" fill="#fbe27a" />
        <rect x="66" y="70" width="28" height="28" rx="6" fill="#fff" opacity="0.7" transform="rotate(-18 80 84)" />
        <rect x="80" y="112" width="26" height="26" rx="6" fill="#fff" opacity="0.6" transform="rotate(24 93 125)" />
        <Lemon x={118} y={92} r={29} />
        <Leaf x={78} y={112} turn={-60} size={0.95} />
        <Leaf x={92} y={106} turn={10} size={0.85} color="#57a65c" />
        <rect x="126" y="112" width="62" height="11" rx="5.5" fill="#e4572e" transform="rotate(38 126 112)" />
      </>
    ),
  },
};

// Main dishes vary the most, so they also depend on the cuisine.
const PASTA = {
  background: '#ffd9b8',
  art: (
    <>
      <Plate />
      <circle cx="100" cy="100" r="54" fill="#eebb55" />
      {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((turn) => (
        <g key={turn} transform={`rotate(${turn} 100 100)`} fill="none" strokeLinecap="round" strokeWidth="5">
          <path d="M58 122C50 82 84 46 124 56" stroke="#f9d987" />
          <path d="M72 118C66 90 88 66 116 72" stroke="#f5cb6a" />
        </g>
      ))}
      <Tomato x={82} y={80} r={13} />
      <Tomato x={126} y={96} r={13} />
      <Tomato x={92} y={126} r={13} />
      <Leaf x={106} y={86} turn={40} size={0.95} />
      <Leaf x={112} y={118} turn={-60} size={0.95} />
      <Leaf x={74} y={104} turn={100} size={0.8} />
    </>
  ),
};

const FISH = {
  background: '#ffe0bd',
  art: (
    <>
      <Plate />
      <g transform="rotate(-24 100 100)">
        <rect x="52" y="70" width="96" height="42" rx="20" fill="#d9683f" />
        <rect x="55" y="70" width="90" height="35" rx="17" fill="#f6936a" />
        {[72, 90, 108, 126].map((x) => (
          <path key={x} d={`M${x} 73Q${x + 9} 87 ${x} 102`} fill="none" stroke="#ffd2b8" strokeWidth="3.5" strokeLinecap="round" />
        ))}
      </g>
      <Lemon x={132} y={128} r={18} />
      {scatter([[78, 138], [92, 146], [90, 130], [104, 138], [66, 128], [80, 124]], <circle r="6.5" fill="#5da24c" />)}
      <Leaf x={92} y={82} turn={50} size={0.7} />
      <Leaf x={112} y={82} turn={110} size={0.6} />
    </>
  ),
};

const SHAKSHUKA = DISHES['מנה עיקרית'];
const MAIN_BY_CUISINE = { ישראלי: SHAKSHUKA, 'מזרח תיכוני': SHAKSHUKA, איטלקי: PASTA };

function chooseDish(category, cuisine) {
  if (category === 'מנה עיקרית' && cuisine) return MAIN_BY_CUISINE[cuisine] ?? FISH;
  return DISHES[category] ?? FISH;
}

export default function DishArt({ category, cuisine, className = '' }) {
  const { background, art } = chooseDish(category, cuisine);
  return (
    <span className={`dish ${className}`} style={{ '--dish-color': background }}>
      <svg viewBox="0 0 200 200" aria-hidden="true">{art}</svg>
    </span>
  );
}
