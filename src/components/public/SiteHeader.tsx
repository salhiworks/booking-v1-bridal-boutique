import { useEffect, useId, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { todayStatus } from '@/lib/openStatus'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Appointments' },
  { href: '#prepare', label: 'Prepare' },
  { href: '#location', label: 'Hours & location' },
]

export function SiteHeader() {
  const { setup, hours, blocked, timeZone } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const status = setup === 'ready' ? todayStatus(hours, blocked, timeZone) : null
  const shown = name || (setup === 'loading' ? '' : SITE.fallbackName)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page">
      {/* The dateline: today's hours and the phone number, the two things clients look for first. */}
      <div className="border-b border-line">
        <div className="wrap flex min-h-[34px] items-center justify-between gap-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
          <p className="tnum min-w-0 py-1 leading-snug">
            {(() => {
              // Below 380 px the "Closed now ·" prefix gives way, so the opening time always shows.
              const [lead, rest] = (status ?? ' ').split(' · ')
              return rest ? (
                <>
                  <span className="hidden min-[380px]:inline">{lead} · </span>
                  {rest}
                </>
              ) : (
                lead
              )
            })()}
          </p>
          {phone && (
            <a href={telHref(phone)} className="tnum -my-[5px] hidden min-h-[44px] shrink-0 items-center text-ink hover:text-primary-dark sm:inline-flex">
              {phone}
            </a>
          )}
        </div>
      </div>

      <div className="wrap flex min-h-[72px] items-center justify-between gap-3 py-2">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <BrandMark name={shown} />
          <span className="min-w-0 break-words font-display text-[19px] leading-[1.1] text-ink sm:text-[22px]">{shown}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-under flex min-h-[44px] items-center text-[13px] font-semibold uppercase tracking-[0.14em] text-ink"
              style={{ backgroundPosition: '0 calc(50% + 0.95em)' }}
            >
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-primary ml-2 h-[48px] px-6 text-[13px] uppercase tracking-[0.14em]">
            Book an appointment
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          {phone && (
            <a href={telHref(phone)} className="btn-quiet h-11 w-11 px-0 sm:hidden" aria-label={`Call ${phone}`}>
              <Phone size={19} aria-hidden="true" />
            </a>
          )}
          <a href="#book" className="btn-primary hidden px-5 text-[13px] uppercase tracking-[0.14em] sm:inline-flex">
            Book
          </a>
          <button
            type="button"
            className="btn-quiet h-11 w-11 px-0 text-ink"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[52px] items-center border-b border-line font-display text-[22px] text-ink hover:text-primary-dark"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary mt-4 h-[52px] w-full text-[13px] uppercase tracking-[0.14em]">
            Book an appointment
          </a>
        </nav>
      </div>
    </header>
  )
}
