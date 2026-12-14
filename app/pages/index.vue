<template>
  <div>
    <!-- Full-screen hero: image edge-to-edge, text overlaid on top -->
    <section class="hero">
      <img
        class="hero__img"
        :src="siteImages.hero"
        alt="Electric scooty — E-vibe EV Zone Attock"
        fetchpriority="high"
      />
      <div class="hero__veil" aria-hidden="true" />
      <div class="container hero__content fade-up">
        <p class="hero__brand">{{ business.name }}</p>
        <h1>{{ business.tagline }}</h1>
        <p class="hero__lead">{{ $t('home.heroLead') }}</p>
        <div class="btn-row">
          <NuxtLink class="btn btn--primary" to="/contact?intent=test-ride">
            {{ $t('nav.bookTestRide') }}
          </NuxtLink>
          <NuxtLink class="btn btn--ghost hero__ghost" to="/bikes">
            {{ $t('common.viewAllBikes') }}
          </NuxtLink>
        </div>
        <p class="hero__dealer">{{ business.dealerBadge }} · Kamra Road, Attock</p>
      </div>
    </section>

    <!-- Featured -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <p class="eyebrow">LD lineup</p>
            <h2 class="section-title">{{ $t('home.featuredTitle') }}</h2>
            <p class="section-lead">{{ $t('home.featuredLead') }}</p>
          </div>
          <NuxtLink class="btn btn--ghost desktop-only" to="/bikes">
            {{ $t('common.viewAllBikes') }}
          </NuxtLink>
        </div>
        <div class="grid-bikes" style="margin-top: 2rem">
          <BikeCard v-for="bike in featured" :key="bike.id" :bike="bike" />
        </div>
      </div>
    </section>

    <!-- Atmospheric strip -->
    <section class="strip">
      <img :src="siteImages.street" alt="" aria-hidden="true" />
      <div class="container strip__content">
        <h2>Quiet power. Lower running cost.</h2>
        <p>Official LD (Lal Din) scooters with local test rides and after-sales on Kamra Road.</p>
      </div>
    </section>

    <!-- Why us -->
    <section class="section why">
      <div class="container">
        <p class="eyebrow">Local dealer</p>
        <h2 class="section-title">{{ $t('home.whyTitle') }}</h2>
        <p class="section-lead">{{ $t('home.whyLead') }}</p>
        <ul class="why__grid">
          <li v-for="item in whyItems" :key="item.title">
            <span class="why__icon" aria-hidden="true">{{ item.icon }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Reviews -->
    <section class="section reviews-wrap">
      <div class="container">
        <p class="eyebrow">Testimonials</p>
        <h2 class="section-title">{{ $t('home.reviewsTitle') }}</h2>
        <div class="reviews">
          <blockquote v-for="t in testimonials" :key="t.id" class="review">
            <div class="review__top">
              <span class="review__avatar" aria-hidden="true">{{ t.name.charAt(0) }}</span>
              <div>
                <strong>{{ t.name }}</strong>
                <small>{{ t.city }} · {{ t.model }}</small>
              </div>
              <span class="review__stars" :aria-label="`${t.rating} stars`">
                {{ '★'.repeat(t.rating) }}
              </span>
            </div>
            <p>“{{ t.quote }}”</p>
          </blockquote>
        </div>
      </div>
    </section>

    <!-- Calculators -->
    <section class="section section--tight">
      <div class="container calc-grid">
        <SavingsCalculator />
        <EmiCalculator />
      </div>
    </section>

    <!-- CTA -->
    <section class="section">
      <div class="container cta">
        <img :src="siteImages.delivery" alt="" aria-hidden="true" class="cta__bg" />
        <div class="cta__veil" />
        <div class="cta__copy">
          <h2>{{ $t('home.ctaTitle') }}</h2>
          <p>{{ $t('home.ctaLead') }}</p>
          <div class="btn-row">
            <NuxtLink class="btn btn--primary" to="/contact?intent=test-ride">
              {{ $t('nav.bookTestRide') }}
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
import { testimonials } from '~/data/testimonials'
import { siteImages } from '~/data/images'

const { business, whatsappLink } = useBusiness()
const { getFeaturedBikes } = useBikes()
const featured = getFeaturedBikes()

const whyItems = [
  {
    icon: '01',
    title: 'Official LD dealer',
    text: 'Authorized Lal Din electric scooters with genuine parts and warranty guidance.',
  },
  {
    icon: '02',
    title: 'Test rides on Kamra Road',
    text: 'Feel motor power, brakes, and comfort before you buy — right here in Attock.',
  },
  {
    icon: '03',
    title: 'After-sales & battery support',
    text: 'Service, spare parts, and battery replacement help from a local team.',
  },
  {
    icon: '04',
    title: 'EMI options',
    text: 'Ask about installment plans that fit your budget. Use our calculator for estimates.',
  },
]

useSeoMeta({
  title: 'E-vibe EV Zone | Official LD Electric Bikes — Kamra Road, Attock',
  description:
    'Authorized LD (Lal Din) electric scooter dealer in Attock. Test rides, warranty, spare parts, and EMI on Kamra Road.',
})
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  margin-top: calc(var(--header-h) * -1);
  padding-top: var(--header-h);
  display: grid;
  align-items: end;
  overflow: hidden;
  color: white;
  background: #070709;
}

.hero__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.hero__veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(7, 7, 9, 0.35) 0%, rgba(7, 7, 9, 0.15) 35%, rgba(7, 7, 9, 0.75) 100%);
  pointer-events: none;
}

.hero__content {
  position: relative;
  z-index: 1;
  padding: 3.5rem 0 4rem;
  max-width: 640px;
}

.hero__brand {
  font-family: var(--font-display);
  font-size: clamp(2.6rem, 7vw, 4.8rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: 0.95;
  margin: 0 0 0.85rem;
  color: #fff;
  text-shadow: 0 8px 32px rgba(0, 0, 0, 0.55);
}

.hero h1 {
  font-size: clamp(1.3rem, 3vw, 1.95rem);
  font-weight: 700;
  color: #c5cff0;
  max-width: 16ch;
  margin-bottom: 0.85rem;
}

.hero__lead {
  max-width: 36ch;
  color: rgba(255, 255, 255, 0.88);
  font-size: 1.05rem;
  margin-bottom: 1.35rem;
}

.hero__ghost {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.4);
  color: white;
}

.hero__ghost:hover {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-color: white;
}

.hero__dealer {
  margin: 1.25rem 0 0;
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 1rem;
}

.strip {
  position: relative;
  min-height: 280px;
  display: grid;
  align-items: center;
  overflow: hidden;
  color: white;
}

.strip img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.35);
}

.strip__content {
  position: relative;
  z-index: 1;
  padding: 3rem 0;
}

.strip h2 {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  max-width: 14ch;
}

.strip p {
  max-width: 40ch;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
}

.why__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.1rem;
  margin-top: 2rem;
}

.why__grid li {
  padding: 1.35rem 1.2rem;
  border-radius: 20px;
  background: var(--surface);
  border: 1px solid var(--border);
  transition: transform 0.3s var(--ease);
}

.why__grid li:hover {
  transform: translateY(-4px);
}

.why__icon {
  display: inline-grid;
  place-items: center;
  width: 2.4rem;
  height: 2.4rem;
  border-radius: 10px;
  background: var(--green-100);
  color: var(--green-800);
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 800;
  margin-bottom: 0.75rem;
}

.why__grid h3 {
  font-size: 1.12rem;
}

.why__grid p {
  color: var(--charcoal-muted);
  margin: 0;
  font-size: 0.94rem;
}

.reviews-wrap {
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.03), transparent);
}

.reviews {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 1.75rem;
}

.review {
  margin: 0;
  padding: 1.35rem;
  border-radius: 22px;
  background: var(--surface);
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
}

.review__top {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 0.85rem;
}

.review__avatar {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(145deg, var(--green-400), var(--green-800));
  color: white;
  font-weight: 800;
}

.review__top small {
  display: block;
  color: var(--charcoal-muted);
  font-size: 0.8rem;
}

.review__stars {
  margin-inline-start: auto;
  color: var(--green-600);
  letter-spacing: 0.05em;
}

.review p {
  margin: 0;
  font-size: 1.02rem;
  color: var(--charcoal-soft);
}

.calc-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.cta {
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  min-height: 280px;
  display: grid;
  align-items: center;
  color: white;
}

.cta__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cta__veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, rgba(7, 7, 9, 0.92), rgba(24, 24, 32, 0.82));
}

.cta__copy {
  position: relative;
  z-index: 1;
  padding: 2.5rem;
}

.cta h2 {
  font-size: clamp(1.7rem, 3.5vw, 2.5rem);
  max-width: 14ch;
}

.cta p {
  max-width: 38ch;
  color: rgba(255, 255, 255, 0.85);
}

.desktop-only {
  display: none;
}

@media (min-width: 800px) {
  .desktop-only {
    display: inline-flex;
  }
}

@media (max-width: 960px) {
  .hero {
    min-height: 100svh;
  }

  .hero__content {
    padding: 2.5rem 0 3rem;
  }

  .why__grid,
  .reviews,
  .calc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
