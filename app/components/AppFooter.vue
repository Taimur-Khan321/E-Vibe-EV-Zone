<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <AppLogo />
        <p class="footer__tagline">{{ $t('footer.tagline') }}</p>
        <p class="badge">{{ $t('common.officialDealer') }}</p>
      </div>

      <div>
        <h3>{{ $t('footer.quickLinks') }}</h3>
        <ul>
          <li><NuxtLink to="/bikes">{{ $t('nav.bikes') }}</NuxtLink></li>
          <li><NuxtLink to="/compare">{{ $t('nav.compare') }}</NuxtLink></li>
          <li><NuxtLink to="/services">{{ $t('nav.services') }}</NuxtLink></li>
          <li><NuxtLink to="/faq">{{ $t('nav.faq') }}</NuxtLink></li>
          <li><NuxtLink to="/contact">{{ $t('nav.contact') }}</NuxtLink></li>
        </ul>
      </div>

      <div>
        <h3>{{ $t('footer.visit') }}</h3>
        <ul class="footer__contact">
          <li>{{ business.address }}</li>
          <li>
            <a :href="telLink">{{ business.phone }}</a>
          </li>
          <li>
            <a :href="mailLink">{{ business.email }}</a>
          </li>
          <li>{{ business.hours.weekdays }}</li>
          <li>{{ business.hours.sunday }}</li>
        </ul>
        <div class="footer__social">
          <a :href="business.social.facebook" target="_blank" rel="noopener">Facebook</a>
          <a :href="business.social.instagram" target="_blank" rel="noopener">Instagram</a>
          <a :href="business.social.tiktok" target="_blank" rel="noopener">TikTok</a>
        </div>
      </div>

      <NewsletterSignup />
    </div>

    <div class="container footer__bottom">
      <p>© {{ year }} {{ business.name }}. {{ $t('footer.rights') }}</p>
      <p>LD is Lal Din — electric scooters for Pakistan.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { business, telLink, mailLink } = useBusiness()
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: 3rem;
  padding: 3.5rem 0 1.5rem;
  background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.03));
  border-top: 1px solid var(--border);
}

.footer__grid {
  display: grid;
  gap: 2rem;
  grid-template-columns: 1.2fr 0.8fr 1fr 1.1fr;
}

.footer__tagline {
  margin: 0.9rem 0 1rem;
  color: var(--charcoal-muted);
}

.footer h3 {
  font-size: 1rem;
  margin-bottom: 0.85rem;
}

.footer ul {
  display: grid;
  gap: 0.45rem;
}

.footer a:hover {
  color: var(--green-700);
}

.footer__contact {
  color: var(--charcoal-muted);
  font-size: 0.95rem;
}

.footer__social {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.9rem;
  font-weight: 700;
  font-size: 0.88rem;
}

.footer__bottom {
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
  color: var(--charcoal-muted);
  font-size: 0.88rem;
}

.footer__bottom p {
  margin: 0;
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
