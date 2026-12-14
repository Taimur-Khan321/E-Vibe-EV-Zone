/**
 * ============================================================
 * LD (Lal Din) Electric Scooter Catalog
 * Update prices, specs, or add new models here.
 * All product pages read from this single source.
 * Prices are approximate Pakistan launch figures — confirm locally.
 * ============================================================
 */

export type BikeType = 'commuter' | 'sport' | 'premium'

export interface Bike {
  id: string
  name: string
  slug: string
  type: BikeType
  price: number
  motorW: number
  batteryType: string
  batteryCapacity: string
  rangeMin: number
  rangeMax: number
  topSpeedMin: number
  topSpeedMax: number
  chargingTime: string
  loadCapacity: string
  brakes: string
  suspension: string
  tires: string
  weight: string
  colors: string[]
  warranty: {
    bike: string
    battery: string
    motor: string
  }
  features: string[]
  shortDescription: string
  featured?: boolean
  /** CSS gradient accents used as image placeholders until real photos are added */
  accentFrom: string
  accentTo: string
}

export const bikes: Bike[] = [
  {
    id: 'm2',
    name: 'LD M2',
    slug: 'ld-m2',
    type: 'commuter',
    price: 152000,
    motorW: 800,
    batteryType: 'Graphene',
    batteryCapacity: '60V 26Ah',
    rangeMin: 65,
    rangeMax: 75,
    topSpeedMin: 35,
    topSpeedMax: 55,
    chargingTime: '6–8 hours',
    loadCapacity: '150 kg',
    brakes: 'Front disc, rear drum',
    suspension: 'Front hydraulic, rear dual shock',
    tires: '10-inch tubeless',
    weight: '~85 kg',
    colors: ['White', 'Black', 'Red'],
    warranty: { bike: '1 year', battery: '1 year', motor: '1 year' },
    features: ['LED lights', 'Digital display', 'USB charging', 'Key start'],
    shortDescription: 'Affordable daily commuter with graphene battery and solid city range.',
    featured: true,
    accentFrom: '#5b86f7',
    accentTo: '#1f3888',
  },
  {
    id: 'm3',
    name: 'LD M3',
    slug: 'ld-m3',
    type: 'commuter',
    price: 165000,
    motorW: 1000,
    batteryType: 'Graphene',
    batteryCapacity: '72V 26Ah',
    rangeMin: 75,
    rangeMax: 85,
    topSpeedMin: 35,
    topSpeedMax: 55,
    chargingTime: '6–8 hours',
    loadCapacity: '150 kg',
    brakes: 'Front disc, rear drum',
    suspension: 'Front hydraulic, rear dual shock',
    tires: '10-inch tubeless',
    weight: '~88 kg',
    colors: ['White', 'Blue', 'Grey'],
    warranty: { bike: '1 year', battery: '1 year', motor: '1 year' },
    features: ['LED lights', 'Digital display', 'USB charging', 'Eco mode'],
    shortDescription: 'Step-up 1000W motor and longer eco-mode range for Attock city rides.',
    featured: true,
    accentFrom: '#3b66e8',
    accentTo: '#1a2c5c',
  },
  {
    id: 'f53',
    name: 'LD F53',
    slug: 'ld-f53',
    type: 'commuter',
    price: 174000,
    motorW: 1000,
    batteryType: 'Graphene',
    batteryCapacity: '72V 26Ah',
    rangeMin: 80,
    rangeMax: 90,
    topSpeedMin: 40,
    topSpeedMax: 55,
    chargingTime: '6–8 hours',
    loadCapacity: '150 kg',
    brakes: 'Front & rear disc',
    suspension: 'Front hydraulic, rear dual shock',
    tires: '10-inch tubeless',
    weight: '~90 kg',
    colors: ['Black', 'Silver', 'Green'],
    warranty: { bike: '1 year', battery: '1 year', motor: '1 year' },
    features: ['Dual disc brakes', 'LED lights', 'Digital display', 'USB charging'],
    shortDescription: 'Same power as M3 with dual disc brakes and a bit more claimed range.',
    featured: true,
    accentFrom: '#8aabff',
    accentTo: '#2341ab',
  },
  {
    id: 'f71',
    name: 'LD F71',
    slug: 'ld-f71',
    type: 'sport',
    price: 209000,
    motorW: 1500,
    batteryType: 'Graphene',
    batteryCapacity: '72V 26Ah',
    rangeMin: 75,
    rangeMax: 80,
    topSpeedMin: 45,
    topSpeedMax: 60,
    chargingTime: '6–8 hours',
    loadCapacity: '160 kg',
    brakes: 'Front & rear disc',
    suspension: 'Front telescopic, rear adjustable',
    tires: '12-inch tubeless',
    weight: '~95 kg',
    colors: ['Black', 'White', 'Orange'],
    warranty: { bike: '1 year', battery: '1 year', motor: '1 year' },
    features: ['1500W motor', '12-inch wheels', 'Dual disc', 'Digital display', 'USB'],
    shortDescription: 'Performance-oriented 1500W scooter with larger 12-inch wheels.',
    featured: true,
    accentFrom: '#5b86f7',
    accentTo: '#2341ab',
  },
  {
    id: 'f71s',
    name: 'LD F71S',
    slug: 'ld-f71s',
    type: 'sport',
    price: 233000,
    motorW: 1500,
    batteryType: 'Sodium',
    batteryCapacity: '72V 24Ah',
    rangeMin: 85,
    rangeMax: 95,
    topSpeedMin: 45,
    topSpeedMax: 60,
    chargingTime: '5–7 hours',
    loadCapacity: '160 kg',
    brakes: 'Front & rear disc',
    suspension: 'Front telescopic, rear adjustable',
    tires: '12-inch tubeless',
    weight: '~94 kg',
    colors: ['Black', 'Blue', 'Red'],
    warranty: { bike: '1 year', battery: '1–2 years*', motor: '1 year' },
    features: ['Sodium battery', '1500W motor', '12-inch wheels', 'Dual disc', 'USB'],
    shortDescription: 'F71 platform with sodium battery for improved range and efficiency.',
    accentFrom: '#3b66e8',
    accentTo: '#1f3888',
  },
  {
    id: 'f71l',
    name: 'LD F71L',
    slug: 'ld-f71l',
    type: 'premium',
    price: 259000,
    motorW: 1500,
    batteryType: 'Lithium',
    batteryCapacity: '72V 30Ah',
    rangeMin: 90,
    rangeMax: 100,
    topSpeedMin: 45,
    topSpeedMax: 60,
    chargingTime: '5–7 hours',
    loadCapacity: '160 kg',
    brakes: 'Front & rear disc',
    suspension: 'Front telescopic, rear adjustable',
    tires: '12-inch tubeless',
    weight: '~96 kg',
    colors: ['White', 'Black', 'Teal'],
    warranty: { bike: '1 year', battery: '2 years*', motor: '1 year' },
    features: ['Lithium battery', 'Longest F71 range', '12-inch wheels', 'Dual disc', 'USB'],
    shortDescription: 'Top F71 variant with lithium pack — best range in the F71 family.',
    featured: true,
    accentFrom: '#8aabff',
    accentTo: '#1a2c5c',
  },
  {
    id: 'f56l',
    name: 'LD F56L',
    slug: 'ld-f56l',
    type: 'premium',
    price: 249000,
    motorW: 1500,
    batteryType: 'Lithium',
    batteryCapacity: '72V 30Ah',
    rangeMin: 90,
    rangeMax: 100,
    topSpeedMin: 45,
    topSpeedMax: 60,
    chargingTime: '5–7 hours',
    loadCapacity: '155 kg',
    brakes: 'Front & rear disc',
    suspension: 'Front hydraulic, rear dual shock',
    tires: '10-inch tubeless',
    weight: '~92 kg',
    colors: ['Grey', 'Black', 'Green'],
    warranty: { bike: '1 year', battery: '2 years*', motor: '1 year' },
    features: ['Lithium battery', '1500W motor', 'Dual disc', 'Digital display', 'USB'],
    shortDescription: 'Lithium performance with 10-inch wheels — strong range at a lower price than F71L.',
    accentFrom: '#5b86f7',
    accentTo: '#12151c',
  },
]

export function getBikeBySlug(slug: string): Bike | undefined {
  return bikes.find((b) => b.slug === slug)
}

export function getFeaturedBikes(): Bike[] {
  return bikes.filter((b) => b.featured)
}

export function formatPrice(pkr: number): string {
  return `Rs. ${pkr.toLocaleString('en-PK')}`
}

export function rangeLabel(bike: Bike): string {
  return `${bike.rangeMin}–${bike.rangeMax} km`
}

export function speedLabel(bike: Bike): string {
  return `${bike.topSpeedMin}–${bike.topSpeedMax} km/h`
}
