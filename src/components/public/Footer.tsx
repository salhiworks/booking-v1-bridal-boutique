import { Link } from 'react-router-dom'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

/** Groups days with the same hours: "Tuesday – Friday 11:00 AM – 7:00 PM". */
function hourGroups(hours: ReturnType<typeof useBusiness>['hours']) {
  const rows = WEEK_ORDER.map((d) => {
    const h = hours.find((x) => x.weekday === d)
    const label = h?.is_open && h.start_time && h.end_time ? `${formatDbTime(h.start_time)} – ${formatDbTime(h.end_time)}` : null
    return { d, label }
  })
  const groups: { from: number; to: number; label: string | null }[] = []
  for (const r of rows) {
    const last = groups[groups.length - 1]
    if (last && last.label === r.label) last.to = r.d
    else groups.push({ from: r.d, to: r.d, label: r.label })
  }
  return groups.filter((g) => g.label)
}

const footLink =
  'inline-flex min-h-[44px] max-w-full items-center text-ink underline decoration-ink/25 underline-offset-4 transition-colors duration-200 hover:decoration-ink'

/** The back cover: the boutique's name set large, contact details and hours from the database. */
export function Footer() {
  const { hours } = useBusiness()
  const { name, phone, email, address } = useBusinessIdentity()
  const groups = hourGroups(hours)
  const year = new Date().getFullYear()
  const shown = name || SITE.fallbackName

  return (
    <footer className="border-t border-line bg-page">
      <div className="wrap pb-8 pt-14 sm:pt-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 items-center gap-4 sm:gap-5">
            <BrandMark name={shown} className="h-14 w-10 sm:h-[72px] sm:w-[52px]" />
            <p className="min-w-0 break-words font-display text-[clamp(34px,8vw,84px)] leading-[0.98] tracking-[-0.02em] text-ink">{shown}</p>
          </div>
          <a href="#book" className="btn-primary h-[52px] shrink-0 self-start px-7 text-[13px] uppercase tracking-[0.16em] lg:self-auto">
            Book an appointment
          </a>
        </div>

        <div className="double-rule mt-12" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-ink-muted">Visit</h2>
            {address && (
              <p className="mt-3 text-[16px] leading-relaxed text-ink">
                {address}
                <br />
                <a href={mapsHref(address)} target="_blank" rel="noreferrer" className={`${footLink} font-semibold text-primary-dark`}>
                  Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </p>
            )}
          </div>
          <div className="min-w-0 lg:col-span-4">
            <h2 className="eyebrow text-ink-muted">Contact</h2>
            <ul className="mt-2 text-[16px]">
              {phone && (
                <li>
                  <a href={telHref(phone)} className={`${footLink} tnum`}>
                    {phone}
                  </a>
                </li>
              )}
              {email && (
                <li>
                  <a href={`mailto:${email}`} className={`${footLink} [overflow-wrap:anywhere]`}>
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="sm:col-span-2 lg:col-span-5">
            <h2 className="eyebrow text-ink-muted">Opening hours</h2>
            {groups.length ? (
              <ul className="mt-3 space-y-1.5 text-[16px]">
                {groups.map((g) => (
                  <li key={g.from} className="flex flex-wrap justify-between gap-x-6 border-b border-line pb-1.5 last:border-0">
                    <span>{g.from === g.to ? WEEKDAYS[g.from] : `${WEEKDAYS[g.from]} – ${WEEKDAYS[g.to]}`}</span>
                    <span className="tnum text-ink">{g.label}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[16px] text-ink-muted">See the opening hours above.</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-5 text-[14px] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {shown}. Every request stays pending until the boutique confirms it.
          </p>
          <Link to="/admin" className="inline-flex min-h-[44px] items-center text-ink-muted underline-offset-4 hover:text-ink hover:underline">
            Boutique team sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
