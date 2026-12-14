<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Our story</p>
      <h1>About E-vibe EV Zone</h1>
      <p class="section-lead">
        Attock’s place for LD (Lal Din) electric scooters — honest advice, real test rides, and
        local after-sales care on Kamra Road.
      </p>
    </section>

    <section class="section">
      <div class="container about">
        <div class="panel story">
          <h2>Why we exist</h2>
          <p>
            Petrol costs and city noise pushed us to bring practical electric mobility to Attock.
            E-vibe EV Zone was built so riders can compare LD models face-to-face, understand
            battery options, and leave with clear warranty and service expectations.
          </p>
          <p>
            We are an official authorized seller of LD electric bikes — helping customers choose
            between graphene, sodium, and lithium configurations for daily Kamra, Hazro, and city
            routes.
          </p>
        </div>

        <div class="panel badge-panel">
          <p class="badge">{{ business.dealerBadge }}</p>
          <h2>Mission</h2>
          <p>
            Make electric commuting simple, affordable, and trustworthy in Attock — with showroom
            guidance, spare parts, and support after the sale.
          </p>
          <ul>
            <li>Transparent pricing & specs</li>
            <li>Test rides before purchase</li>
            <li>Local service & parts</li>
            <li>EMI guidance when available</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section section--tight">
      <div class="container panel visit">
        <div>
          <h2>Visit the showroom</h2>
          <p>{{ business.address }}</p>
          <p>{{ business.hours.weekdays }}</p>
          <p>{{ business.hours.sunday }}</p>
        </div>
        <div class="btn-row">
          <NuxtLink class="btn btn--primary" to="/contact">{{ $t('nav.contact') }}</NuxtLink>
          <a class="btn btn--ghost" :href="telLink">{{ $t('common.callNow') }}</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { business, telLink } = useBusiness()

useSeoMeta({
  title: 'About E-vibe EV Zone | Official LD Dealer Attock',
  description:
    'Learn about E-vibe EV Zone on Kamra Road, Attock — official authorized LD (Lal Din) electric scooter dealer.',
})
</script>

<style scoped>
.about {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 1.25rem;
}

.badge-panel ul {
  display: grid;
  gap: 0.45rem;
  margin-top: 1rem;
}

.badge-panel li {
  padding-inline-start: 1rem;
  position: relative;
}

.badge-panel li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55rem;
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 50%;
  background: var(--green-600);
}

.visit {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
}

.visit p {
  margin: 0.2rem 0;
  color: var(--charcoal-muted);
}

@media (max-width: 800px) {
  .about {
    grid-template-columns: 1fr;
  }
}
</style>
