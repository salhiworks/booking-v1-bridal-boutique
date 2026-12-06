/**
 * Site-wide display settings that are not stored in the database.
 * Everything about the boutique itself (name, contact details, services, prices,
 * hours) comes from Supabase and is edited in the dashboard.
 */
export const SITE = {
  /** Used to format prices and dates. */
  locale: 'en-US',
  /** ISO currency code for service prices. */
  currency: 'USD',
  /** Shown while the boutique settings load, and if none exist yet. */
  fallbackName: 'Bridal Boutique',
  /** How many open days the booking calendar offers. */
  bookableDays: 21,
}

/**
 * Lines with no database field: short, generic and kept here so the owner can edit
 * them in one place. They state no facts about the boutique (no designers, sizes,
 * guest limits, fees or policies) — add your own when you are ready.
 */
export const COPY = {
  heroLabel: 'Bridal boutique · By appointment',
  /** The cover headline, one entry per line (two or three words each). */
  heroLines: ['Time set', 'aside for', 'your gown.'],
  heroDek: 'Private gown appointments for you and your guests. Choose an appointment and a time online; the boutique confirms every request.',
  menuIntro:
    'Every appointment is private. Each one shows its length and fee before you request it, so you know what to expect.',
  prepare: [
    {
      title: 'Bring the people whose opinion you value',
      body: 'The time is set aside for you and your guests, so there is room to talk it through together.',
    },
    {
      title: 'Save a few inspiration photos',
      body: 'Screenshots of necklines, silhouettes or details you love help the appointment start in the right place.',
    },
    {
      title: 'Bring the shoes you plan to wear',
      body: 'Or a similar heel height, so you can see how a gown falls and moves.',
    },
  ],
}
