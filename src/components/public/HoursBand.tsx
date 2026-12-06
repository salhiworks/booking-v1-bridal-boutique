import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { businessToday } from '@/lib/businessTime'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'
import { images } from '@/data/images'

/** Hours and location, centred in a blush band between thin double rules. All from the database. */
export function HoursBand() {
  const { setup, hours, timeZone } = useBusiness()
  const { address, phone, email } = useBusinessIdentity()
  const todayDow = timeZone ? businessToday(timeZone).getDay() : -1
  const loading = setup === 'loading'

  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-28">
      <img
        src={images.rack.src}
        srcSet={images.rack.srcSet}
        sizes="100vw"
        alt={images.rack.alt}
        width={1400}
        height={560}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover sm:aspect-[5/2]"
      />
      <div className="bg-band">
        <div className="wrap py-14 sm:py-20">
          <div className="double-rule mx-auto max-w-3xl" aria-hidden="true" />
          <div className="mx-auto max-w-xl py-12 text-center sm:py-14">
            <p className="eyebrow">Hours &amp; location</p>
            <h2 id="location-title" className="mt-4 text-[40px] leading-[1.05] sm:text-[52px]">
              Visit the boutique
            </h2>

            {loading ? (
              <div className="mx-auto mt-10 max-w-sm space-y-3" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} className="skeleton h-5 w-full" />
                ))}
              </div>
            ) : hours.length === 0 ? (
              <p className="mt-8 text-ink-muted">Opening hours will be published soon.</p>
            ) : (
              <table className="mx-auto mt-10 w-full max-w-sm text-[16px]">
                <caption className="sr-only">Opening hours, Monday to Sunday</caption>
                <tbody>
                  {WEEK_ORDER.map((dow) => {
                    const h = hours.find((x) => x.weekday === dow)
                    const open = h?.is_open && h.start_time && h.end_time
                    const today = dow === todayDow
                    return (
                      <tr key={dow} className={`border-b border-[#E2CFC9] last:border-0 ${today ? 'font-semibold' : ''}`}>
                        <th scope="row" className="py-2.5 pr-4 text-left font-[inherit]">
                          {WEEKDAYS[dow]}
                          {today && <span className="ml-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-dark">Today</span>}
                        </th>
                        <td className={`tnum whitespace-nowrap py-2.5 text-right ${open ? 'text-ink' : 'text-ink-muted'}`}>
                          {open ? `${formatDbTime(h!.start_time)} – ${formatDbTime(h!.end_time)}` : 'Closed'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}

            {!loading && (address || phone || email) && (
              <address className="mt-10 not-italic">
                {address && <p className="font-display text-[22px] leading-snug text-ink">{address}</p>}
                <ul className="mt-3 flex flex-col items-center gap-x-6 sm:flex-row sm:flex-wrap sm:justify-center">
                  {address && (
                    <li>
                      <a
                        href={mapsHref(address)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center font-semibold text-primary-dark underline decoration-primary/40 underline-offset-4 hover:decoration-primary-dark"
                      >
                        Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                      </a>
                    </li>
                  )}
                  {phone && (
                    <li>
                      <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                        {phone}
                      </a>
                    </li>
                  )}
                  {email && (
                    <li className="max-w-full">
                      <a href={`mailto:${email}`} className="inline-flex min-h-[44px] max-w-full items-center text-ink [overflow-wrap:anywhere] underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                        {email}
                      </a>
                    </li>
                  )}
                </ul>
              </address>
            )}
          </div>
          <div className="double-rule mx-auto max-w-3xl" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
