<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Help</p>
      <h1>FAQ</h1>
      <p class="section-lead">
        Battery life, charging, maintenance, warranty, and license questions for LD riders in
        Pakistan.
      </p>
    </section>

    <section class="section">
      <div class="container faq">
        <details v-for="item in faqs" :key="item.id" class="panel">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { faqs } from '~/data/faqs'

useSeoMeta({
  title: 'FAQ — Battery, Charging, Warranty | E-vibe EV Zone',
  description:
    'Answers about LD electric scooter battery life, charging time, maintenance, warranty and license requirements in Attock, Pakistan.',
})
</script>

<style scoped>
.faq {
  display: grid;
  gap: 0.75rem;
  max-width: 760px;
}

details summary {
  cursor: pointer;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.05rem;
  list-style: none;
}

details summary::-webkit-details-marker {
  display: none;
}

details p {
  margin: 0.85rem 0 0;
  color: var(--charcoal-muted);
}

details[open] {
  border-color: rgba(5, 150, 105, 0.35);
}
</style>
