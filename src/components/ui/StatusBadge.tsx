import type { AppointmentStatus } from '@/types/database'

const STYLE: Record<AppointmentStatus, { label: string; cls: string; dot: string }> = {
  pending: { label: 'Pending', cls: 'bg-warn-soft text-warn', dot: 'bg-warn' },
  confirmed: { label: 'Confirmed', cls: 'bg-primary-tint text-primary-dark', dot: 'bg-primary' },
  completed: { label: 'Completed', cls: 'bg-accent-soft text-accent-ink', dot: 'bg-accent-ink' },
  cancelled: { label: 'Cancelled', cls: 'bg-[#F1ECEA] text-ink-muted', dot: 'bg-ink-soft' },
}

export const STATUS_LABEL = (s: AppointmentStatus) => STYLE[s]?.label ?? s

/** Status in words as well as colour. */
export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const s = STYLE[status] ?? STYLE.pending
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-none px-2.5 py-1 text-[12px] font-bold uppercase tracking-[0.08em] ${s.cls}`}>
      <span className={`h-1.5 w-1.5 ${s.dot}`} aria-hidden="true" />
      {s.label}
    </span>
  )
}
