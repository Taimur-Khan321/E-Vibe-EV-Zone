<template>
  <div class="news">
    <h3>{{ $t('common.newsletterTitle') }}</h3>
    <p>{{ $t('common.newsletterLead') }}</p>
    <form class="news__form" @submit.prevent="submit">
      <label class="sr-only" for="newsletter-email">{{ $t('common.emailPlaceholder') }}</label>
      <input
        id="newsletter-email"
        v-model="email"
        type="email"
        required
        :placeholder="$t('common.emailPlaceholder')"
      />
      <button class="btn btn--primary" type="submit">{{ $t('common.subscribe') }}</button>
    </form>
    <p v-if="done" class="news__ok">Thanks — we will be in touch.</p>
  </div>
</template>

<script setup lang="ts">
const email = ref('')
const done = ref(false)

function submit() {
  // Hook up to Formspree / Mailchimp later
  done.value = true
  email.value = ''
}
</script>

<style scoped>
.news h3 {
  font-size: 1rem;
}

.news p {
  color: var(--charcoal-muted);
  font-size: 0.92rem;
}

.news__form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.news__form input {
  flex: 1 1 160px;
  padding: 0.7rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--ink);
  border: 1px solid var(--border);
}

.news__ok {
  color: var(--green-700);
  font-weight: 700;
  margin: 0.6rem 0 0;
}
</style>
