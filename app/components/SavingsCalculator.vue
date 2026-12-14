<template>
  <div class="panel calc">
    <h3>Electric vs petrol savings</h3>
    <p class="lead">Compare monthly running cost for your daily commute.</p>

    <div class="form-grid form-grid--2">
      <div class="field">
        <label for="km-day">Km per day</label>
        <input id="km-day" v-model.number="kmPerDay" type="number" min="1" />
      </div>
      <div class="field">
        <label for="days">Riding days / month</label>
        <input id="days" v-model.number="days" type="number" min="1" max="31" />
      </div>
    </div>

    <div class="calc__result">
      <div>
        <span>Petrol / month</span>
        <strong>{{ formatPkr(petrolCost) }}</strong>
      </div>
      <div>
        <span>Electric / month</span>
        <strong>{{ formatPkr(electricCost) }}</strong>
      </div>
      <div class="calc__save">
        <span>You could save</span>
        <strong>{{ formatPkr(Math.max(petrolCost - electricCost, 0)) }} / month</strong>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { business } = useBusiness()

const kmPerDay = ref(40)
const days = ref(26)

const monthlyKm = computed(() => kmPerDay.value * days.value)

const petrolCost = computed(() => {
  const litres = monthlyKm.value / business.petrolKmPerLitre
  return litres * business.petrolPricePerLitre
})

const electricCost = computed(() => {
  const kwh = (monthlyKm.value / 100) * business.avgKwhPer100km
  return kwh * business.electricityRatePerKwh
})

function formatPkr(n: number) {
  return `Rs. ${Math.round(n).toLocaleString('en-PK')}`
}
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
  gap: 0.85rem;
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
  font-size: 1.25rem;
}

.calc__save strong {
  color: var(--green-700);
  font-size: 1.45rem;
}
</style>
