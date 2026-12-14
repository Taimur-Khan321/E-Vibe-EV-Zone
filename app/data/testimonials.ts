export interface Testimonial {
  id: string
  name: string
  city: string
  model: string
  quote: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed R.',
    city: 'Attock',
    model: 'LD M3',
    quote:
      'Switched from petrol for my office commute on Kamra Road. Charging overnight is easy and the running cost is unbelievably low.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Sana K.',
    city: 'Kamra',
    model: 'LD F53',
    quote:
      'Staff helped me compare range and brakes. Dual discs feel confident in traffic. Happy I chose E-vibe EV Zone.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Bilal H.',
    city: 'Hazro',
    model: 'LD F71S',
    quote:
      'Booked a test ride, bought the same day. After-sales response for a spare part was quick. Recommended.',
    rating: 4,
  },
]
