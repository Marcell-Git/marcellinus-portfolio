// Block letters drawn as constant-width strokes, so a letter can be made as tall
// or as narrow as needed without its strokes getting thicker or thinner.
// Each function takes width, height and stroke thickness and returns the
// centre-line path (`stroke`) and/or a filled shape (`fill`).
const poly = (points) => `M${points.map((p) => p.join(' ')).join('L')}Z`;

// Vertical thickness of a diagonal so it looks about as heavy as the stems
const diagonal = (slope, t) => t * 0.92 * Math.hypot(1, slope);

const box = (w, h, t) => {
  const r = Math.min((w - t) / 2, t * 0.8, (h - t) / 4);
  return { l: t / 2, r: w - t / 2, t: t / 2, b: h - t / 2, c: r };
};

export const letters = {
  M: (w, h, t) => {
    const run = Math.max(w / 2 - t, 1);
    const dip = Math.min(h * 0.28, w * 1.1);
    const v = Math.min(diagonal(dip / run, t), h * 0.8 - dip);
    return {
      stroke: `M${t / 2} ${h}V0M${w - t / 2} ${h}V0`,
      fill: poly([[t, 0], [w / 2, dip], [w - t, 0], [w - t, v], [w / 2, dip + v], [t, v]]),
    };
  },
  A: (w, h, t) => {
    const b = box(w, h, t);
    return {
      stroke: `M${b.l} ${h}V${b.t + b.c}Q${b.l} ${b.t} ${b.l + b.c} ${b.t}H${b.r - b.c}Q${b.r} ${b.t} ${b.r} ${b.t + b.c}V${h}M${b.l} ${h * 0.6}H${b.r}`,
    };
  },
  R: (w, h, t) => {
    const b = box(w, h, t);
    const m = h * 0.5;
    return {
      stroke: `M${b.l} ${h}V${b.t}H${b.r - b.c}Q${b.r} ${b.t} ${b.r} ${b.t + b.c}V${m - b.c}Q${b.r} ${m} ${b.r - b.c} ${m}H${b.l}M${b.r - b.c} ${m}Q${b.r} ${m} ${b.r} ${m + b.c}V${h}`,
    };
  },
  C: (w, h, t) => {
    const b = box(w, h, t);
    return {
      stroke: `M${b.r} ${h * 0.34}V${b.t + b.c}Q${b.r} ${b.t} ${b.r - b.c} ${b.t}H${b.l + b.c}Q${b.l} ${b.t} ${b.l} ${b.t + b.c}V${b.b - b.c}Q${b.l} ${b.b} ${b.l + b.c} ${b.b}H${b.r - b.c}Q${b.r} ${b.b} ${b.r} ${b.b - b.c}V${h * 0.66}`,
    };
  },
  E: (w, h, t) => {
    const b = box(w, h, t);
    return { stroke: `M${w} ${b.t}H${b.l}V${b.b}H${w}M${b.l} ${h / 2}H${w * 0.9}` };
  },
  L: (w, h, t) => ({ stroke: `M${t / 2} 0V${h - t / 2}H${w}` }),
  I: (w, h, t) => ({ stroke: `M${t / 2} 0V${h}` }),
  N: (w, h, t) => {
    const run = Math.max(w - 2 * t, 1);
    // The diagonal's slope depends on its own thickness, so home in on it
    let low = 0;
    let high = h * 0.75;
    for (let i = 0; i < 14; i += 1) {
      const v = (low + high) / 2;
      if (v < diagonal((h - v) / run, t)) low = v;
      else high = v;
    }
    return {
      stroke: `M${t / 2} ${h}V0M${w - t / 2} ${h}V0`,
      fill: poly([[t, 0], [w - t, h - high], [w - t, h], [t, high]]),
    };
  },
  U: (w, h, t) => {
    const b = box(w, h, t);
    return {
      stroke: `M${b.l} 0V${b.b - b.c}Q${b.l} ${b.b} ${b.l + b.c} ${b.b}H${b.r - b.c}Q${b.r} ${b.b} ${b.r} ${b.b - b.c}V0`,
    };
  },
  S: (w, h, t) => {
    const b = box(w, h, t);
    const m = h / 2;
    return {
      stroke: `M${b.r} ${h * 0.32}V${b.t + b.c}Q${b.r} ${b.t} ${b.r - b.c} ${b.t}H${b.l + b.c}Q${b.l} ${b.t} ${b.l} ${b.t + b.c}V${m - b.c}Q${b.l} ${m} ${b.l + b.c} ${m}H${b.r - b.c}Q${b.r} ${m} ${b.r} ${m + b.c}V${b.b - b.c}Q${b.r} ${b.b} ${b.r - b.c} ${b.b}H${b.l + b.c}Q${b.l} ${b.b} ${b.l} ${b.b - b.c}V${h * 0.68}`,
    };
  },
  D: (w, h, t) => {
    const b = box(w, h, t);
    return { stroke: `M${b.l} ${b.t}H${b.r - b.c}Q${b.r} ${b.t} ${b.r} ${b.t + b.c}V${b.b - b.c}Q${b.r} ${b.b} ${b.r - b.c} ${b.b}H${b.l}Z` };
  },
  O: (w, h, t) => {
    const b = box(w, h, t);
    return {
      stroke: `M${b.l + b.c} ${b.t}H${b.r - b.c}Q${b.r} ${b.t} ${b.r} ${b.t + b.c}V${b.b - b.c}Q${b.r} ${b.b} ${b.r - b.c} ${b.b}H${b.l + b.c}Q${b.l} ${b.b} ${b.l} ${b.b - b.c}V${b.t + b.c}Q${b.l} ${b.t} ${b.l + b.c} ${b.t}Z`,
    };
  },
  T: (w, h, t) => ({ stroke: `M0 ${t / 2}H${w}M${w / 2} 0V${h}` }),
  Y: (w, h, t) => {
    const b = box(w, h, t);
    const m = h * 0.52;
    return {
      stroke: `M${b.l} 0V${m - b.c}Q${b.l} ${m} ${b.l + b.c} ${m}H${b.r - b.c}Q${b.r} ${m} ${b.r} ${m - b.c}V0M${w / 2} ${m}V${h}`,
    };
  },
};
