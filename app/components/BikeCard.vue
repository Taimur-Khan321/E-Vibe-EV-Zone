<template>
  <article class="card">
    <NuxtLink :to="`/bikes/${bike.slug}`" class="card__media">
      <img
        :src="getBikeCover(bike)"
        :alt="`${bike.name} electric scooty — E-vibe EV Zone Attock`"
        loading="lazy"
        decoding="async"
      />
      <span class="card__type">{{ bike.type }}</span>
      <span class="card__price-pill">{{ formatPrice(bike.price) }}</span>
    </NuxtLink>
    <div class="card__body">
      <h3>{{ bike.name }}</h3>
      <p>{{ bike.shortDescription }}</p>
      <ul class="card__specs">
        <li>
          <small>Range</small>
          <strong>{{ rangeLabel(bike) }}</strong>
        </li>
        <li>
          <small>Motor</small>
          <strong>{{ bike.motorW }}W</strong>
        </li>
        <li>
          <small>Battery</small>
          <strong>{{ bike.batteryType }}</strong>
        </li>
      </ul>
      <div class="btn-row">
        <NuxtLink class="btn btn--primary" :to="`/bikes/${bike.slug}`">
          {{ $t('common.viewDetails') }}
        </NuxtLink>
        <NuxtLink class="btn btn--ghost" :to="`/contact?intent=inquire&model=${bike.slug}`">
          {{ $t('common.inquireNow') }}
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Bike } from '~/data/bikes'

defineProps<{ bike: Bike }>()
const { formatPrice, rangeLabel, getBikeCover } = useBikes()
</script>

<style scoped>
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 22px;
  overflow: hidden;
  transition:
    transform 0.4s var(--ease),
    box-shadow 0.4s var(--ease),
    border-color 0.4s var(--ease);
}

.card:hover {
  transform: translateY(-8px);
  border-color: rgba(123, 145, 232, 0.35);
  box-shadow: var(--shadow);
}

.card__media {
  position: relative;
  display: block;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  background: #0a0a0c;
}

.card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.7s var(--ease);
}

.card:hover .card__media img {
  transform: scale(1.07);
}

.card__type {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: rgba(10, 10, 12, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #c5cff0;
}

.card__price-pill {
  position: absolute;
  right: 0.85rem;
  bottom: 0.85rem;
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  background: rgba(10, 10, 12, 0.88);
  border: 1px solid rgba(123, 145, 232, 0.45);
  color: #e8ebf4;
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
}

.card__body {
  padding: 1.15rem 1.2rem 1.35rem;
}

h3 {
  font-size: 1.28rem;
  margin-bottom: 0.35rem;
}

p {
  color: var(--muted);
  font-size: 0.92rem;
  margin-bottom: 0.85rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card__specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.card__specs li {
  padding: 0.55rem 0.45rem;
  border-radius: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  text-align: center;
}

.card__specs small {
  display: block;
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--muted);
  font-weight: 700;
}

.card__specs strong {
  font-size: 0.82rem;
  color: var(--ink);
}
</style>
