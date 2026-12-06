import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { images } from '@/data/images'
import { COPY } from '@/config'

const CONTENTS = [
  { href: '#services', label: 'The appointment menu' },
  { href: '#prepare', label: 'Prepare for your appointment' },
  { href: '#location', label: 'Hours & location' },
  { href: '#book', label: 'Request an appointment' },
]

/**
 * The magazine cover: a tall gown portrait flush left (first on phones, at 4:5) and huge
 * Bodoni lines that cross the photo's edge. Each line sits on its own white strip, so every
 * letter keeps ink-on-white contrast where it overlaps the photograph.
 */
export function Hero() {
  const { setup } = useBusiness()
  const { name } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()

  return (
    <section id="top" aria-labelledby="hero-title" className="relative scroll-mt-28 overflow-hidden border-b border-line">
      <div className="grid grid-cols-1 md:min-h-[600px] md:grid-cols-2 lg:min-h-[max(640px,calc(100svh-108px))] lg:grid-cols-[55fr_45fr]">
        <figure className="relative bg-band">
          <img
            src={images.hero.src}
            srcSet={images.hero.srcSet}
            sizes="(min-width: 1024px) 55vw, (min-width: 768px) 50vw, 100vw"
            alt={images.hero.alt}
            width={1200}
            height={1600}
            fetchPriority="high"
            className="aspect-[4/5] w-full object-cover object-[50%_25%] md:absolute md:inset-0 md:aspect-auto md:h-full"
          />
        </figure>

        <div className="relative flex flex-col justify-between px-5 pb-14 sm:px-8 md:py-14 md:pl-10 md:pr-8 lg:pb-8 lg:pl-14 lg:pr-10 lg:pt-10 xl:pr-16">
          <div>
            <h1
              id="hero-title"
              className="relative -ml-[0.16em] -mt-[0.6em] text-[clamp(50px,15vw,68px)] leading-[0.98] tracking-[-0.025em] md:-ml-[calc(2.5rem+44px)] md:mt-0 md:text-[clamp(56px,7vw,72px)] lg:-ml-[calc(3.5rem+52px)] lg:text-[clamp(62px,5.8vw,100px)]"
            >
              {COPY.heroLines.map((line) => (
                <span key={line} className="block w-fit bg-page pb-[0.06em] pl-[0.16em] pr-[0.18em] last:pb-[0.24em]">
                  {line}
                </span>
              ))}
            </h1>
            <p className="eyebrow mt-8 min-h-[18px] text-ink-muted md:mt-10 lg:mt-6">
              {name ? (
                <>
                  {name} · <span className="whitespace-nowrap">By appointment</span>
                </>
              ) : setup === 'loading' ? (
                ''
              ) : (
                COPY.heroLabel
              )}
            </p>
            <p className="mt-4 max-w-[30rem] text-[18px] leading-relaxed text-ink lg:text-[19px]">{COPY.heroDek}</p>
            <button
              type="button"
              onClick={() => requestBooking({})}
              className="btn-primary mt-8 h-[56px] lg:mt-7 w-full px-8 text-[14px] uppercase tracking-[0.16em] sm:w-auto"
            >
              Book an appointment
            </button>
          </div>

          <div className="mt-12 hidden items-end justify-between gap-8 lg:mt-6 lg:flex">
            <nav aria-label="On this page" className="hidden min-w-0 flex-1 xl:block">
              <p className="eyebrow text-ink-muted">Inside</p>
              <ol className="mt-3 border-t border-ink/80">
                {CONTENTS.map((c, i) => (
                  <li key={c.href} className="border-b border-line">
                    <a href={c.href} className="flex min-h-[44px] items-baseline gap-4 py-2.5 text-[15px] text-ink">
                      <span className="tnum font-display text-[15px] text-primary-dark">{String(i + 1).padStart(2, '0')}</span>
                      <span className="link-under">{c.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <figure className="ml-auto w-[150px] shrink-0 xl:w-[164px]">
              <img
                src={images.lace.src}
                alt={images.lace.alt}
                width={720}
                height={900}
                className="aspect-[4/5] w-full border border-line object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
