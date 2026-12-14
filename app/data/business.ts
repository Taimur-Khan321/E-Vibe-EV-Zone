/**
 * ============================================================
 * E-vibe EV Zone — BUSINESS CONFIG
 * Edit this file to update contact info, hours, and social links.
 * ============================================================
 */
export const business = {
  name: 'E-vibe EV Zone',
  tagline: 'Ride Electric. Ride Smart.',
  dealerBadge: 'Official Authorized LD (Lal Din) Dealer',
  brandFull: 'LD (Lal Din)',

  /** Replace these with your real details */
  address: 'Kamra Road, Attock, Punjab, Pakistan',
  phone: '+92 3XX XXXXXXX',
  /** Digits only with country code, no + or spaces */
  whatsapp: '923XXXXXXXXX',
  email: 'info@evibeevzone.pk',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Kamra+Road+Attock+Pakistan&output=embed',

  hours: {
    weekdays: 'Mon – Sat: 9:00 AM – 7:00 PM',
    sunday: 'Sunday: 10:00 AM – 5:00 PM',
  },

  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    tiktok: 'https://tiktok.com/',
  },

  /**
   * Formspree endpoint for inquiry / booking forms.
   * Create a form at https://formspree.io and paste the URL here.
   * Leave empty to fall back to mailto:.
   */
  formEndpoint: '',

  /** Savings calculator defaults (PKR) */
  petrolPricePerLitre: 280,
  petrolKmPerLitre: 40,
  electricityRatePerKwh: 45,
  avgKwhPer100km: 3.5,
} as const

export type BusinessConfig = typeof business
