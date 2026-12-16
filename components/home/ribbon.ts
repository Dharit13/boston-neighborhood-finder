// A closed spline of cross sections. The last two values describe the half-width
// projected towards the lower edge of the print as the ribbon turns in space.
const sections = [
  [500,303,30,38], [586,220,30,48], [668,145,22,55], [756,84,10,55],
  [839,61,-8,42], [910,84,-36,17], [949,147,-45,-15], [958,229,-39,-29],
  [936,312,-22,-26], [892,377,-7,-15], [829,417,2,-9], [750,419,13,-26],
  [667,385,21,-41], [582,330,28,-43],
  [500,270,31,-40], [418,210,28,-43], [333,155,21,-41], [250,121,13,-26],
  [171,123,2,-9], [108,163,-7,-15], [64,228,-22,-26], [42,311,-39,-29],
  [51,393,-45,-15], [90,456,-36,17], [161,479,-8,42], [244,456,10,55],
  [332,414,22,55], [414,364,30,48],
];

export const frameCount = sections.length;
const wrap = (i: number) => ((i % frameCount) + frameCount) % frameCount;

function edge(phase: number) {
  const base = Math.floor(phase);
  const t = phase - base;
  const a = sections[wrap(base - 1)], b = sections[wrap(base)];
  const c = sections[wrap(base + 1)], d = sections[wrap(base + 2)];
  const [x, y, dx, dy] = b.map((value, j) => value + .5 * t * (
    c[j] - a[j] + t * (2*a[j] - 5*value + 4*c[j] - d[j] + t * (3*(value-c[j]) + d[j]-a[j]))
  ));
  return [{ x: x-dx, y: y-dy }, { x: x+dx, y: y+dy }];
}

// Map a 100 x 120 photo onto four points with perspective. Neighboring photos
// share the same edge curve, leaving a slim paper gutter all around the loop.
export function ribbonFrame(phase: number) {
  const [a, d] = edge(phase + .025);
  const [b, c] = edge(phase + .975);
  const u = b.x - c.x, v = d.x - c.x, w = a.x - b.x + c.x - d.x;
  const i = b.y - c.y, j = d.y - c.y, k = a.y - b.y + c.y - d.y;
  const det = u*j - v*i;
  const g = (w*j - v*k)/det, h = (u*k - w*i)/det;
  const matrix = [
    (b.x*(1+g)-a.x)/100, (b.y*(1+g)-a.y)/100, 0, g/100,
    (d.x*(1+h)-a.x)/120, (d.y*(1+h)-a.y)/120, 0, h/120,
    0, 0, 1, 0, a.x, a.y, 0, 1,
  ];
  const depth = Math.cos((phase+.5) * 2 * Math.PI / frameCount);
  return {
    transform: 'matrix3d(' + matrix.map(n => +n.toFixed(7)).join(',') + ')',
    zIndex: depth > 0 ? 3 : 1,
    opacity: Math.min(1, .92 + .16 * depth),
  };
}
