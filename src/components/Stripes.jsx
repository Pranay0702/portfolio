const BANDS = ["#ffeccb", "#f7bd33", "#f5832f", "#e8452f"];

// The painted wall stripes: they run in from the right and turn down into the carpet.
export default function Stripes({ colors = BANDS }) {
  return (
    <svg className="stripes" viewBox="0 0 1000 600" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
      {colors.map((color, i) => {
        const y = 40 + i * 44;
        const r = 330 - i * 44;
        return (
          <path
            key={color}
            d={`M4000 ${y}H400a${r} ${r} 0 0 0 ${-r} ${r}V2000`}
            fill="none"
            stroke={color}
            strokeWidth="44.5"
          />
        );
      })}
    </svg>
  );
}
