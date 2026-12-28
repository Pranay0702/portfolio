import { COLORS, sprites } from "../data/sprites";

export default function Sprite({ name, className }) {
  const rows = sprites[name];
  return (
    <svg
      className={className}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        [...row].map((ch, x) =>
          ch === "." ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" fill={COLORS[ch]} />
          ),
        ),
      )}
    </svg>
  );
}
