// Puff, the Design Planner logo: a fuzzy lavender circle with a diamond sprout

const BUMPS = 22;
const STEP = (2 * Math.PI) / BUMPS;
const RADIUS = 82;

function pt(a: number, r: number) {
  return `${(120 + r * Math.cos(a)).toFixed(2)} ${(140 + r * Math.sin(a)).toFixed(2)}`;
}

// Fuzzy outline: quadratic curves bulging 12 past the radius between points on the circle
let body = "M " + pt(0, RADIUS);
for (let k = 0; k < BUMPS; k++) {
  body += " Q " + pt(k * STEP + STEP / 2, RADIUS + 12) + " " + pt((k + 1) * STEP, RADIUS);
}
body += " Z";

type Props = {
  size: number;
  // Leave out when Puff sits next to the text "Design Planner"
  label?: string;
};

export default function Puff({ size, label }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      stroke="var(--color-puff-line)"
      strokeWidth={5}
      strokeLinejoin="round"
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      style={{ flexShrink: 0 }}
    >
      <polygon points="120,18 137,41 120,64 103,41" fill="var(--color-puff-sprout)" />
      <path d={body} fill="var(--color-puff-body)" />
      <g stroke="none">
        <ellipse cx="94" cy="130" rx="11" ry="14" fill="var(--color-puff-line)" />
        <ellipse cx="146" cy="130" rx="11" ry="14" fill="var(--color-puff-line)" />
        <circle cx="97.5" cy="124.5" r="4" fill="var(--color-puff-highlight)" />
        <circle cx="149.5" cy="124.5" r="4" fill="var(--color-puff-highlight)" />
        <ellipse cx="74" cy="156" rx="13" ry="8" fill="var(--color-puff-cheek)" />
        <ellipse cx="166" cy="156" rx="13" ry="8" fill="var(--color-puff-cheek)" />
      </g>
      <path d="M107 154 Q120 168 133 154" fill="none" strokeLinecap="round" />
    </svg>
  );
}
