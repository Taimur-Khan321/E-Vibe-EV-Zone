<template>
  <a
    class="wa"
    :href="whatsappLink"
    target="_blank"
    rel="noopener"
    :aria-label="$t('common.whatsapp')"
  >
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.1 3C9.4 3 4 8.3 4 14.9c0 2.1.6 4.1 1.6 5.8L4 29l8.5-1.6c1.7.9 3.5 1.4 5.5 1.4 6.7 0 12.1-5.3 12.1-11.9S22.8 3 16.1 3zm0 21.6c-1.8 0-3.4-.5-4.9-1.3l-.3-.2-5 .9.9-4.9-.2-.3c-1-1.6-1.5-3.4-1.5-5.3 0-5.5 4.6-10 10.2-10s10.2 4.5 10.2 10-4.5 10.1-10.1 10.1zm5.6-7.5c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.1c-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5s-.7-1.6-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.6.8 3.5.7.5-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4 0-.1-.2-.2-.5-.4z"
      />
    </svg>
  </a>
</template>

<script setup lang="ts">
const { whatsappLink } = useBusiness()
</script>

<style scoped>
.wa {
  position: fixed;
  right: 1.1rem;
  bottom: 1.1rem;
  z-index: 60;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #25d366;
  color: white;
  box-shadow: 0 12px 30px rgba(37, 211, 102, 0.4);
  animation: pulseGlow 2.4s ease infinite;
}

.wa:hover {
  transform: scale(1.06);
}
</style>
