<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Side by side</p>
      <h1>Compare bikes</h1>
      <p class="section-lead">Pick up to three LD models and compare key specs before a test ride.</p>
    </section>

    <section class="section section--tight">
      <div class="container picks">
        <div v-for="(slot, i) in slots" :key="i" class="field">
          <label :for="`cmp-${i}`">Model {{ i + 1 }}</label>
          <select :id="`cmp-${i}`" v-model="slots[i]">
            <option value="">Select…</option>
            <option v-for="bike in bikes" :key="bike.id" :value="bike.slug">
              {{ bike.name }}
            </option>
          </select>
        </div>
      </div>

      <div class="container" style="margin-top: 1.5rem; overflow-x: auto">
        <table v-if="selected.length" class="table">
          <thead>
            <tr>
              <th>Spec</th>
              <th v-for="bike in selected" :key="bike.id">{{ bike.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.label">
              <th>{{ row.label }}</th>
              <td v-for="(val, idx) in row.values" :key="idx">{{ val }}</td>
            </tr>
          </tbody>
        </table>
        <p v-else class="panel">Select at least one model to compare.</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { bikes, getBikeBySlug, formatPrice, rangeLabel, speedLabel } = useBikes()

const slots = ref<[string, string, string]>(['ld-m3', 'ld-f71', 'ld-f71l'])

const selected = computed(() =>
  slots.value.map((s) => getBikeBySlug(s)).filter(Boolean) as NonNullable<
    ReturnType<typeof getBikeBySlug>
  >[],
)

const rows = computed(() => {
  const list = selected.value
  if (!list.length) return []
  return [
    { label: 'Price', values: list.map((b) => formatPrice(b.price)) },
    { label: 'Motor', values: list.map((b) => `${b.motorW}W`) },
    { label: 'Battery', values: list.map((b) => `${b.batteryCapacity} ${b.batteryType}`) },
    { label: 'Range', values: list.map((b) => rangeLabel(b)) },
    { label: 'Top speed', values: list.map((b) => speedLabel(b)) },
    { label: 'Charging', values: list.map((b) => b.chargingTime) },
    { label: 'Brakes', values: list.map((b) => b.brakes) },
    { label: 'Tires', values: list.map((b) => b.tires) },
    { label: 'Weight', values: list.map((b) => b.weight) },
    { label: 'Type', values: list.map((b) => b.type) },
  ]
})

useSeoMeta({
  title: 'Compare LD Electric Scooters | E-vibe EV Zone',
  description: 'Compare LD M2, M3, F53, F71 series and F56L side by side — price, range, battery and more.',
})
</script>

<style scoped>
.picks {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: var(--surface);
  border-radius: var(--radius-lg);
  overflow: hidden;
  min-width: 640px;
}

.table th,
.table td {
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--border);
  text-align: start;
  vertical-align: top;
}

.table thead th {
  background: #1a1a22;
  color: var(--ink);
  font-family: var(--font-display);
}

.table tbody th {
  width: 8rem;
  color: var(--charcoal-muted);
  font-weight: 650;
}

@media (max-width: 700px) {
  .picks {
    grid-template-columns: 1fr;
  }
}
</style>
