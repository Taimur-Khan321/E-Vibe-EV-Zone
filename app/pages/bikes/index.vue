<template>
  <div>
    <section class="banner">
      <img :src="siteImages.hero" alt="LD electric scooters at E-vibe EV Zone" />
      <div class="banner__veil" />
      <div class="container banner__copy fade-up">
        <p class="eyebrow">LD catalog</p>
        <h1>Electric scooters</h1>
        <p>
          Filter by price, range, speed, and type. Prices are approximate Pakistan figures —
          confirm at Kamra Road, Attock.
        </p>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container filters panel">
        <h2 class="sr-only">{{ $t('common.filters') }}</h2>
        <div class="form-grid form-grid--2 filters__grid">
          <div class="field">
            <label for="type">Type</label>
            <select id="type" v-model="filters.type">
              <option value="all">All</option>
              <option value="commuter">Commuter</option>
              <option value="sport">Sport</option>
              <option value="premium">Premium</option>
            </select>
          </div>
          <div class="field">
            <label for="price">Max price: {{ formatPrice(filters.priceMax) }}</label>
            <input
              id="price"
              v-model.number="filters.priceMax"
              type="range"
              min="150000"
              max="260000"
              step="1000"
            />
          </div>
          <div class="field">
            <label for="range">Min range (km): {{ filters.rangeMin }}</label>
            <input
              id="range"
              v-model.number="filters.rangeMin"
              type="range"
              min="0"
              max="100"
              step="5"
            />
          </div>
          <div class="field">
            <label for="speed">Min top speed (km/h): {{ filters.speedMin }}</label>
            <input
              id="speed"
              v-model.number="filters.speedMin"
              type="range"
              min="0"
              max="60"
              step="5"
            />
          </div>
        </div>
        <button class="btn btn--ghost" type="button" @click="reset">{{ $t('common.reset') }}</button>
      </div>

      <div class="container" style="margin-top: 1.5rem">
        <p class="count">{{ filtered.length }} model(s)</p>
        <div v-if="filtered.length" class="grid-bikes">
          <BikeCard v-for="bike in filtered" :key="bike.id" :bike="bike" />
        </div>
        <p v-else>{{ $t('common.noResults') }}</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { filterBikes, type BikeFilters } from '~/composables/useBikes'
import { siteImages } from '~/data/images'

const { bikes, formatPrice } = useBikes()

const filters = reactive<BikeFilters>({
  type: 'all',
  priceMax: 260000,
  rangeMin: 0,
  speedMin: 0,
})

const filtered = computed(() => filterBikes(bikes, filters))

function reset() {
  filters.type = 'all'
  filters.priceMax = 260000
  filters.rangeMin = 0
  filters.speedMin = 0
}

useSeoMeta({
  title: 'LD Electric Bikes & Scooters | E-vibe EV Zone Attock',
  description:
    'Browse LD M2, M3, F53, F71, F71S, F71L and F56L electric scooters. Filter by price, range and speed. Official dealer in Attock.',
})
</script>

<style scoped>
.banner {
  position: relative;
  min-height: 280px;
  display: grid;
  align-items: end;
  overflow: hidden;
  color: white;
  border-radius: 0 0 28px 28px;
}

.banner img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner__veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, rgba(7, 7, 9, 0.88), rgba(20, 20, 28, 0.45));
}

.banner__copy {
  position: relative;
  z-index: 1;
  padding: 3rem 0 2.25rem;
}

.banner .eyebrow {
  color: #b8ccff;
}

.banner .eyebrow::before {
  background: #8aabff;
}

.banner h1 {
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  max-width: 12ch;
}

.banner p {
  max-width: 42ch;
  color: rgba(255, 255, 255, 0.82);
  margin: 0;
}

.filters {
  display: grid;
  gap: 1rem;
}

.filters__grid {
  align-items: end;
}

.count {
  color: var(--charcoal-muted);
  margin-bottom: 1rem;
}
</style>
