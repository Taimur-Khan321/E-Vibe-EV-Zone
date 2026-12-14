<template>
  <div v-if="bike">
    <section class="section section--tight">
      <div class="container detail">
        <div class="detail__gallery">
          <button
            v-for="(src, i) in gallery"
            :key="src"
            type="button"
            class="shot"
            :class="{ 'shot--active': i === active }"
            @click="active = i"
          >
            <img
              :src="src"
              :alt="`${bike.name} view ${i + 1} — E-vibe EV Zone`"
              :loading="i === 0 ? 'eager' : 'lazy'"
            />
          </button>
        </div>

        <div class="detail__info fade-up">
          <p class="eyebrow">{{ bike.batteryType }} · {{ bike.type }}</p>
          <h1>{{ bike.name }}</h1>
          <p>{{ bike.shortDescription }}</p>
          <p class="price">{{ formatPrice(bike.price) }}</p>

          <ul class="quick">
            <li>
              <strong>{{ $t('common.motor') }}</strong>
              {{ bike.motorW }}W
            </li>
            <li>
              <strong>{{ $t('common.battery') }}</strong>
              {{ bike.batteryCapacity }}
            </li>
            <li>
              <strong>{{ $t('common.range') }}</strong>
              {{ rangeLabel(bike) }}
            </li>
            <li>
              <strong>{{ $t('common.topSpeed') }}</strong>
              {{ speedLabel(bike) }}
            </li>
          </ul>

          <div class="btn-row">
            <NuxtLink
              class="btn btn--primary"
              :to="`/contact?intent=inquire&model=${bike.slug}`"
            >
              {{ $t('common.inquireNow') }}
            </NuxtLink>
            <NuxtLink
              class="btn btn--ghost"
              :to="`/contact?intent=test-ride&model=${bike.slug}`"
            >
              {{ $t('common.bookTestRide') }}
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container specs panel">
        <h2>Full specifications</h2>
        <dl>
          <div v-for="row in specRows" :key="row.label">
            <dt>{{ row.label }}</dt>
            <dd>{{ row.value }}</dd>
          </div>
        </dl>

        <h3>Key features</h3>
        <ul class="features">
          <li v-for="f in bike.features" :key="f">{{ f }}</li>
        </ul>

        <h3>Available colors</h3>
        <p>{{ bike.colors.join(' · ') }}</p>

        <p class="note">
          *Warranty terms vary — confirm written coverage at purchase. Product photos are cropped
          from the official LD scooty lineup — replace files in
          <code>public/images/ld/</code> with your showroom shots anytime.
        </p>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container">
        <EmiCalculator :default-price="bike.price" />
      </div>
    </section>
  </div>
  <div v-else class="container section">
    <h1>Bike not found</h1>
    <NuxtLink class="btn btn--primary" to="/bikes">Back to bikes</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { getBikeBySlug, getBikeGallery, formatPrice, rangeLabel, speedLabel } = useBikes()

const bike = computed(() => getBikeBySlug(String(route.params.slug)))
const active = ref(0)

const gallery = computed(() => (bike.value ? getBikeGallery(bike.value) : []))

watch(bike, () => {
  active.value = 0
})

const specRows = computed(() => {
  const b = bike.value
  if (!b) return []
  return [
    { label: 'Motor power', value: `${b.motorW} W` },
    { label: 'Battery', value: `${b.batteryCapacity} ${b.batteryType}` },
    { label: 'Range per charge', value: rangeLabel(b) },
    { label: 'Top speed', value: speedLabel(b) },
    { label: 'Charging time', value: b.chargingTime },
    { label: 'Load capacity', value: b.loadCapacity },
    { label: 'Brakes', value: b.brakes },
    { label: 'Suspension', value: b.suspension },
    { label: 'Tires', value: b.tires },
    { label: 'Weight', value: b.weight },
    { label: 'Warranty (bike)', value: b.warranty.bike },
    { label: 'Warranty (battery)', value: b.warranty.battery },
    { label: 'Warranty (motor)', value: b.warranty.motor },
  ]
})

watchEffect(() => {
  if (!bike.value) {
    useSeoMeta({ title: 'Bike not found | E-vibe EV Zone' })
    return
  }
  useSeoMeta({
    title: `${bike.value.name} Price & Specs | E-vibe EV Zone Attock`,
    description: `${bike.value.name}: ${bike.value.shortDescription} ${formatPrice(bike.value.price)}. Official LD dealer on Kamra Road, Attock.`,
  })
})
</script>

<style scoped>
.detail {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 2rem;
  align-items: start;
}

.detail__gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.shot {
  padding: 0;
  border: 0;
  aspect-ratio: 4 / 3;
  border-radius: 18px;
  overflow: hidden;
  cursor: pointer;
  background: #0a0a0c;
  opacity: 0.78;
  transition:
    opacity 0.25s var(--ease),
    transform 0.25s var(--ease);
}

.shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  background: #0a0a0c;
}

.shot--active {
  grid-column: 1 / -1;
  aspect-ratio: 16 / 10;
  opacity: 1;
  box-shadow: var(--shadow);
}

.shot:hover {
  opacity: 1;
}

.price {
  font-family: var(--font-display);
  font-size: 2.1rem;
  color: var(--green-700);
  margin: 0.5rem 0 1rem;
}

.quick {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
  margin-bottom: 1.25rem;
}

.quick li {
  padding: 0.75rem 0.85rem;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
  font-size: 0.92rem;
}

.quick strong {
  display: block;
  font-size: 0.72rem;
  color: var(--charcoal-muted);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.specs h2,
.specs h3 {
  margin-top: 1.25rem;
}

.specs dl {
  display: grid;
  gap: 0.35rem;
  margin: 1rem 0;
}

.specs dl > div {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 1rem;
  padding: 0.55rem 0;
  border-bottom: 1px solid var(--border);
}

.specs dt {
  color: var(--charcoal-muted);
  font-weight: 700;
}

.specs dd {
  margin: 0;
}

.features {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.75rem 0 1rem;
}

.features li {
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  background: var(--green-100);
  color: var(--green-800);
  font-size: 0.88rem;
  font-weight: 700;
}

.note {
  color: var(--charcoal-muted);
  font-size: 0.88rem;
}

.note code {
  font-size: 0.82rem;
  background: var(--green-50);
  padding: 0.1rem 0.35rem;
  border-radius: 6px;
}

@media (max-width: 860px) {
  .detail {
    grid-template-columns: 1fr;
  }

  .quick,
  .specs dl > div {
    grid-template-columns: 1fr;
  }
}
</style>
