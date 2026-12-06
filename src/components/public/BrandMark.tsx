/**
 * The boutique's mark: a single Bodoni initial inside a thin oval, taken from the
 * boutique's own name (so it follows the name in Settings). Decorative.
 */
export function BrandMark({ name, className = 'h-11 w-8', onDark = false }: { name: string; className?: string; onDark?: boolean }) {
  const initial = (name.trim().match(/\p{L}/u)?.[0] ?? '').toUpperCase()
  const stroke = onDark ? '#FFFFFF' : '#141012'
  return (
    <svg viewBox="0 0 32 44" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      <ellipse cx="16" cy="22" rx="15" ry="21" fill="none" stroke={stroke} strokeWidth="1" />
      {initial ? (
        <text
          x="16"
          y="29.5"
          textAnchor="middle"
          fontFamily="'Bodoni Moda', Didot, 'Bodoni 72', Georgia, serif"
          fontSize="21"
          fill={onDark ? '#FFFFFF' : '#A9505F'}
        >
          {initial}
        </text>
      ) : (
        <path d="M14.5 13h3v18h-3z" fill={onDark ? '#FFFFFF' : '#A9505F'} />
      )}
    </svg>
  )
}
