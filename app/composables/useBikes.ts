import {
  bikes,
  formatPrice,
  getBikeBySlug,
  getFeaturedBikes,
  rangeLabel,
  speedLabel,
  type Bike,
  type BikeType,
} from '~/data/bikes'
import { bikeImages, siteImages } from '~/data/images'

export function useBikes() {
  function getBikeCover(bike: Bike) {
    return bikeImages[bike.id]?.cover || siteImages.hero
  }

  function getBikeGallery(bike: Bike) {
    return bikeImages[bike.id]?.gallery || [getBikeCover(bike)]
  }

  return {
    bikes,
    getBikeBySlug,
    getFeaturedBikes,
    getBikeCover,
    getBikeGallery,
    formatPrice,
    rangeLabel,
    speedLabel,
  }
}

export type BikeFilters = {
  type: BikeType | 'all'
  priceMax: number
  rangeMin: number
  speedMin: number
}

export function filterBikes(list: Bike[], filters: BikeFilters): Bike[] {
  return list.filter((bike) => {
    if (filters.type !== 'all' && bike.type !== filters.type) return false
    if (bike.price > filters.priceMax) return false
    if (bike.rangeMax < filters.rangeMin) return false
    if (bike.topSpeedMax < filters.speedMin) return false
    return true
  })
}
