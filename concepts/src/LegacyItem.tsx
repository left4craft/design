const items = [
  [
    '....aa.....',
    '...abba....',
    '..abbcba...',
    '.abbcccca..',
    '..acbcca...',
    '.abbbccca..',
    'abcbcccdca.',
    '.addccdda..',
    '....ef.....',
    '....ef.....',
    '...eeff....',
  ],
  [
    '...ggggg...',
    '..ghhhihg..',
    '.ghhiiijjg.',
    'ghhiikijjjg',
    'ghikiiijjjg',
    '.giikijjjg.',
    '..giijjjg..',
    '...gijjg...',
    '....gjg....',
    '.....g.....',
  ],
  [
    '...lll.....',
    '..lmmml....',
    '...lnl.....',
    '..lnnol....',
    '.lnnnool...',
    'lmmmmmmml..',
    'lmmlomlmml.',
    'lllooollll.',
    '...lhol....',
    '...lool....',
    '....ll.....',
  ],
]
const palette: Record<string, string> = {
  a: '#0d261c',
  b: '#bded5a',
  c: '#65b941',
  d: '#338954',
  e: '#e49a4e',
  f: '#965636',
  g: '#123647',
  h: '#d4faff',
  i: '#51ebe4',
  j: '#1a97bf',
  k: '#ffffff',
  l: '#49282a',
  m: '#ff5534',
  n: '#ff9c42',
  o: '#ffd787',
}
export function Item({ index }: { index: number }) {
  return (
    <svg className="item" viewBox="0 0 11 11" shapeRendering="crispEdges" aria-hidden="true">
      {items[index].map((line, y) =>
        [...line].map(
          (k, x) => k !== '.' && <rect key={y * 11 + x} x={x} y={y} width={1} height={1} fill={palette[k]} />,
        ),
      )}
    </svg>
  )
}
