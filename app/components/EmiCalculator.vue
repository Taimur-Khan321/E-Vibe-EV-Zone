<template>
  <div class="panel calc">
    <h3>EMI / Installment calculator</h3>
    <p class="lead">Estimate monthly payments. Final plans confirmed at the showroom.</p>

    <div class="form-grid">
      <div class="field">
        <label for="emi-price">Bike price (PKR)</label>
        <input id="emi-price" v-model.number="price" type="number" min="0" step="1000" />
      </div>
      <div class="field">
        <label for="emi-down">Down payment (PKR)</label>
        <input id="emi-down" v-model.number="down" type="number" min="0" step="1000" />
      </div>
      <div class="field">
        <label for="emi-months">Tenure (months)</label>
        <input id="emi-months" v-model.number="months" type="number" min="1" max="48" />
      </div>
      <div class="field">
        <label for="emi-rate">Annual interest % (optional)</label>
        <input id="emi-rate" v-model.number="rate" type="number" min="0" max="40" step="0.1" />
      </div>
    </div>

    <div class="calc__result">
      <div>
        <span>Financed amount</span>
        <strong>{{ formatPrice(Math.max(principal, 0)) }}</strong>
      </div>
      <div>
        <span>Est. monthly</span>
        <strong>{{ formatPrice(Math.round(monthly)) }}</strong>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ defaultPrice?: number }>()
const { formatPrice } = useBikes()

const price = ref(props.defaultPrice ?? 209000)
const down = ref(50000)
const months = ref(12)
const rate = ref(0)

const principal = computed(() => price.value - down.value)

const monthly = computed(() => {
  const p = principal.value
  const n = months.value
  if (p <= 0 || n <= 0) return 0
  const r = rate.value / 100 / 12
  if (r === 0) return p / n
  return (p * r * (1 + r) ** n) / ((1 + r) ** n - 1)
})
</script>

<style scoped>
.calc h3 {
  font-size: 1.25rem;
}

.lead {
  color: var(--charcoal-muted);
  margin-top: 0;
}

.calc__result {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1.2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
}

.calc__result span {
  display: block;
  color: var(--charcoal-muted);
  font-size: 0.85rem;
}

.calc__result strong {
  font-family: var(--font-display);
  font-size: 1.35rem;
  color: var(--green-700);
}
</style>
