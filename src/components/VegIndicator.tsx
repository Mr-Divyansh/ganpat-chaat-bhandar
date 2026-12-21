interface VegIndicatorProps {
  isVeg?: boolean;
  label?: boolean;
  inverted?: boolean;
}

export function VegIndicator({
  isVeg = true,
  label = false,
  inverted = false,
}: VegIndicatorProps) {
  const strokeColor = isVeg ? '#24533B' : '#9B2C2C';
  const fillColor = isVeg ? (inverted ? '#4ADE80' : '#24533B') : '#9B2C2C';
  const borderClass = isVeg
    ? inverted
      ? 'border-[#4ADE80]/80'
      : 'border-[#24533B]'
    : 'border-[#9B2C2C]';

  return (
    <span className="inline-flex items-center gap-1.5 shrink-0" title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}>
      <span
        className={`inline-flex items-center justify-center w-3.5 h-3.5 border ${borderClass} bg-transparent`}
        aria-hidden="true"
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: fillColor, color: strokeColor }}
        />
      </span>
      {label && (
        <span className={`text-xs font-medium ${inverted ? 'text-[#FFF8ED]/80' : 'text-[#24533B]'}`}>
          {isVeg ? 'Vegetarian' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}
