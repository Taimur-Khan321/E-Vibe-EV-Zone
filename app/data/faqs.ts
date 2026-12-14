export interface FaqItem {
  id: string
  question: string
  answer: string
  category: 'battery' | 'charging' | 'maintenance' | 'warranty' | 'license' | 'general'
}

export const faqs: FaqItem[] = [
  {
    id: 'battery-life',
    question: 'How long does the battery last?',
    answer:
      'Battery lifespan depends on chemistry and usage. Graphene and sodium packs typically last several hundred charge cycles; lithium packs often last longer. Follow charging guidelines and avoid deep discharges for best results. Confirm written warranty terms at the showroom.',
    category: 'battery',
  },
  {
    id: 'charging-time',
    question: 'How long does a full charge take?',
    answer:
      'Most LD models take about 5–8 hours for a full charge from a standard household outlet. Exact time varies by battery capacity and charger. Partial top-ups for daily commuting are common and recommended.',
    category: 'charging',
  },
  {
    id: 'range-real',
    question: 'Is the claimed range realistic?',
    answer:
      'Manufacturer ranges are best-case eco-mode figures. Real-world range depends on rider weight, terrain, speed, temperature, and tire pressure. Expect lower range in hills, heat, or with a passenger. Book a test ride on Kamra Road to feel real performance.',
    category: 'battery',
  },
  {
    id: 'maintenance',
    question: 'What maintenance does an electric scooter need?',
    answer:
      'EVs need less mechanical service than petrol bikes — no oil changes or spark plugs. Keep tires inflated, check brakes, clean connectors, and charge correctly. We stock spare parts and offer after-sales service at E-vibe EV Zone.',
    category: 'maintenance',
  },
  {
    id: 'warranty',
    question: 'What warranty do I get?',
    answer:
      'Typical coverage is about 1 year on the bike and motor, with battery cover varying by chemistry (often 1–2 years). Exact terms are confirmed in writing at purchase. Bring your invoice for warranty support.',
    category: 'warranty',
  },
  {
    id: 'license',
    question: 'Do I need a driving license?',
    answer:
      'In Pakistan, powered two-wheelers generally require a valid motorcycle license and registration as per local motor vehicle rules. Requirements can vary by speed/power class — ask us for current Attock registration guidance when you visit.',
    category: 'license',
  },
  {
    id: 'rain',
    question: 'Can I ride in the rain?',
    answer:
      'LD scooters are built for normal weather commuting. Avoid deep water, high-pressure washing of electrical parts, and charging when wet. Wipe down after rainy rides and keep the battery compartment dry.',
    category: 'general',
  },
  {
    id: 'installments',
    question: 'Do you offer installments / EMI?',
    answer:
      'Yes — ask about finance and installment options at the showroom. Use our online EMI calculator for an estimate, then confirm final monthly plans with our team (bank/partner terms apply).',
    category: 'general',
  },
]
