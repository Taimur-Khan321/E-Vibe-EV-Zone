<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Support</p>
      <h1>Services</h1>
      <p class="section-lead">
        From first test ride to battery care — we support LD riders after the handshake.
      </p>
    </section>

    <section class="section">
      <div class="container services">
        <article v-for="s in services" :key="s.title" class="panel">
          <h2>{{ s.title }}</h2>
          <p>{{ s.text }}</p>
        </article>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container calc-grid">
        <EmiCalculator />
        <div class="panel">
          <h2>Need service or parts?</h2>
          <p>Tell us your model and issue — we will guide spare parts, warranty checks, or a visit.</p>
          <div class="btn-row">
            <NuxtLink class="btn btn--primary" to="/contact?intent=service">
              Request service
            </NuxtLink>
            <a class="btn btn--whatsapp" :href="whatsappLink" target="_blank" rel="noopener">
              {{ $t('common.whatsapp') }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { whatsappLink } = useBusiness()

const services = [
  {
    title: 'Test rides',
    text: 'Book a free test ride on Kamra Road. Compare acceleration, brakes, and seating before you decide.',
  },
  {
    title: 'After-sales service',
    text: 'Routine checks, diagnostics, and guidance so your LD scooter stays ready for daily use.',
  },
  {
    title: 'Spare parts',
    text: 'Accessories and common wear parts — lights, mirrors, tires, chargers, and more when available.',
  },
  {
    title: 'Battery replacement',
    text: 'Advice on battery health and replacement options for graphene, sodium, and lithium packs.',
  },
  {
    title: 'Warranty support',
    text: 'Help understanding coverage and processing claims with proper documentation.',
  },
  {
    title: 'Finance / installments',
    text: 'Explore EMI options with our team. Use the calculator for estimates, then confirm partner terms.',
  },
]

useSeoMeta({
  title: 'EV Services & EMI | E-vibe EV Zone Attock',
  description:
    'Test rides, after-sales service, spare parts, battery replacement, warranty support and installment options for LD scooters in Attock.',
})
</script>

<style scoped>
.services {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.services h2 {
  font-size: 1.25rem;
}

.services p {
  color: var(--charcoal-muted);
  margin: 0;
}

.calc-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

@media (max-width: 860px) {
  .services,
  .calc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
