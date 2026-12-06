import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatDuration, formatFee } from '@/lib/time'
import { COPY } from '@/config'

/**
 * "The appointment menu": the boutique's appointments as a numbered editorial list, read
 * down the first column and then the second on desktop. Names, descriptions, lengths and
 * fees all come from the services table.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { requestBooking } = useBookingIntent()
  const rows = Math.max(1, Math.ceil(services.length / 2))

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-28">
      <div className="wrap py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">Appointments</p>
            <h2 id="services-title" className="mt-4 text-[44px] leading-[1.02] sm:text-[60px] lg:text-[72px]">
              The appointment menu
            </h2>
          </div>
          <p className="max-w-md text-[17px] text-ink-muted lg:col-span-5 lg:pb-3">{COPY.menuIntro}</p>
        </div>

        {setup === 'loading' ? (
          <ul className="mt-12 grid grid-cols-1 gap-x-20 lg:mt-16 lg:grid-cols-2" aria-label="Loading appointments">
            {Array.from({ length: 6 }, (_, i) => (
              <li key={i} className="border-t border-line py-8">
                <div className="skeleton h-4 w-10" />
                <div className="skeleton mt-4 h-8 w-2/3" />
                <div className="skeleton mt-3 h-4 w-full" />
                <div className="skeleton mt-4 h-4 w-1/3" />
              </li>
            ))}
          </ul>
        ) : setup !== 'ready' && !services.length ? (
          <p className="mt-12 border border-line bg-band px-6 py-5 text-ink-muted">
            The appointment menu will appear here soon. In the meantime, please call the boutique to book.
          </p>
        ) : services.length === 0 ? (
          <p className="mt-12 border border-line bg-band px-6 py-5 text-ink-muted">
            No appointments are open for online requests right now. Please call the boutique and they’ll help you find a time.
          </p>
        ) : (
          <ol
            className="mt-12 grid grid-cols-1 border-b border-line lg:mt-16 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-[repeat(var(--rows),auto)] lg:gap-x-20"
            style={{ '--rows': rows } as CSSProperties}
          >
            {services.map((s, i) => {
              const fee = formatFee(s.price)
              return (
                <li key={s.id} className="flex gap-5 border-t border-line py-8 sm:gap-8 lg:py-10">
                  <span className="tnum w-10 shrink-0 pt-1 font-display text-[28px] leading-none text-primary-dark sm:w-14 sm:text-[36px]" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[26px] leading-[1.1] sm:text-[30px] lg:text-[32px]">{s.name}</h3>
                    {s.description && <p className="mt-2.5 max-w-[34rem] text-[16px] leading-relaxed text-ink-muted">{s.description}</p>}
                    <p className="tnum mt-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink">
                      {formatDuration(s.duration_minutes)}
                      {fee && (
                        <>
                          <span className="mx-2.5 text-ink-muted" aria-hidden="true">
                            ·
                          </span>
                          {fee}
                        </>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => requestBooking({ serviceId: s.id })}
                      className="link-grow mt-3 text-left text-[15px]"
                      aria-label={`Book ${s.name}`}
                    >
                      <span className="grow-line">Book {s.name}</span>
                      <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
                    </button>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </section>
  )
}
