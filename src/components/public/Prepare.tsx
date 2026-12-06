import { images } from '@/data/images'
import { COPY } from '@/config'

/** "Prepare for your appointment": three short editorial notes, edited in src/config.ts. */
export function Prepare() {
  return (
    <section id="prepare" aria-labelledby="prepare-title" className="scroll-mt-28 border-t border-line">
      <div className="wrap grid grid-cols-1 gap-10 py-16 sm:py-20 md:grid-cols-12 md:gap-10 lg:gap-16 lg:py-28">
        <figure className="md:col-span-5 lg:col-span-5">
          <img
            src={images.atelier.src}
            alt={images.atelier.alt}
            width={1000}
            height={1250}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover"
          />
        </figure>

        <div className="md:col-span-7 lg:col-span-6 lg:col-start-7 lg:pt-6">
          <p className="eyebrow">Before you come</p>
          <h2 id="prepare-title" className="mt-4 text-[40px] leading-[1.04] sm:text-[52px] lg:text-[60px]">
            Prepare for your appointment
          </h2>
          <ol className="mt-10 border-t border-ink/80">
            {COPY.prepare.map((note, i) => (
              <li key={note.title} className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-line py-7 sm:grid-cols-[3.5rem_1fr]">
                <span className="font-display text-[22px] leading-none text-primary-dark" aria-hidden="true">
                  {['i', 'ii', 'iii', 'iv', 'v'][i] ?? i + 1}.
                </span>
                <div>
                  <h3 className="text-[24px] leading-[1.15] sm:text-[26px]">{note.title}</h3>
                  <p className="mt-2 max-w-[32rem] text-[16px] leading-relaxed text-ink-muted">{note.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
