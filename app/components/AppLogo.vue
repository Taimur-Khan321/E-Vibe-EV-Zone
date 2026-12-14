<template>
  <NuxtLink to="/" class="logo" :aria-label="business.name">
    <span class="logo__mark" aria-hidden="true">
      <span class="logo__bolt" />
      EV
    </span>
    <span class="logo__text">
      <strong>E-vibe</strong>
      <small>EV Zone</small>
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
const { business } = useBusiness()
</script>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.logo__mark {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.82rem;
  color: white;
  background: linear-gradient(145deg, #8fa3f0, #5569c7 55%, #1a1a22);
  box-shadow:
    0 10px 24px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  overflow: hidden;
}

.logo__bolt {
  position: absolute;
  inset: -30% auto auto -20%;
  width: 40px;
  height: 40px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.35), transparent 65%);
  pointer-events: none;
}

.logo__text {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.logo__text strong {
  font-family: var(--font-display);
  font-size: 1.08rem;
  letter-spacing: -0.02em;
}

.logo__text small {
  font-size: 0.72rem;
  color: var(--charcoal-muted);
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
</style>
