<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Kamra Road</p>
      <h1>Contact</h1>
      <p class="section-lead">
        Inquire about a model, book a test ride, or ask about EMI — we reply on phone, WhatsApp, or
        email.
      </p>
    </section>

    <section class="section section--tight">
      <div class="container contact">
        <InquiryForm :initial-intent="intent" :initial-model="model" />

        <aside class="side">
          <div class="panel">
            <h2>Visit us</h2>
            <p>{{ business.address }}</p>
            <p>
              <a :href="telLink">{{ business.phone }}</a>
            </p>
            <p>
              <a :href="mailLink">{{ business.email }}</a>
            </p>
            <p>{{ business.hours.weekdays }}</p>
            <p>{{ business.hours.sunday }}</p>
            <div class="btn-row" style="margin-top: 1rem">
              <a class="btn btn--whatsapp" :href="whatsappLink" target="_blank" rel="noopener">
                {{ $t('common.whatsapp') }}
              </a>
              <a class="btn btn--ghost" :href="telLink">{{ $t('common.callNow') }}</a>
            </div>
          </div>

          <div class="map panel">
            <iframe
              title="E-vibe EV Zone map — Kamra Road Attock"
              :src="business.mapEmbedUrl"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            />
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { business, whatsappLink, telLink, mailLink } = useBusiness()

const intent = computed(() => String(route.query.intent || 'inquire'))
const model = computed(() => String(route.query.model || ''))

useSeoMeta({
  title: 'Contact E-vibe EV Zone | Kamra Road, Attock',
  description:
    'Contact E-vibe EV Zone on Kamra Road, Attock. Book LD electric scooter test rides via WhatsApp, phone or email.',
})
</script>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 1.25rem;
  align-items: start;
}

.side {
  display: grid;
  gap: 1rem;
}

.side p {
  margin: 0.25rem 0;
  color: var(--charcoal-muted);
}

.map {
  padding: 0;
  overflow: hidden;
}

.map iframe {
  width: 100%;
  min-height: 280px;
  border: 0;
  display: block;
}

@media (max-width: 900px) {
  .contact {
    grid-template-columns: 1fr;
  }
}
</style>
