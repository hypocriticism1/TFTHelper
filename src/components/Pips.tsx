export function Pips({ stars }: { stars: number }) {
  return (
    <span className="pips" aria-hidden="true">
      {Array.from({ length: stars }, (_, index) => (
        <i key={index} className="pip" />
      ))}
    </span>
  );
}
