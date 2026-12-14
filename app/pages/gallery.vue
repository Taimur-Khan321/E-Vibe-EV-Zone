<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Showroom</p>
      <h1>Gallery</h1>
      <p class="section-lead">
        Atmosphere from the road and floor — replace these stock shots with your Kamra Road
        showroom and delivery photos anytime in
        <code>app/data/images.ts</code>.
      </p>
    </section>

    <section class="section">
      <div class="container gallery">
        <figure v-for="item in galleryShots" :key="item.title" class="shot">
          <img :src="item.src" :alt="`${item.title} — ${item.caption}`" loading="lazy" />
          <figcaption>
            <strong>{{ item.title }}</strong>
            <span>{{ item.caption }}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { galleryShots } from '~/data/images'

useSeoMeta({
  title: 'Gallery | E-vibe EV Zone Showroom Attock',
  description: 'Photos of E-vibe EV Zone showroom and LD electric scooter deliveries in Attock.',
})
</script>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.shot {
  margin: 0;
  aspect-ratio: 4 / 3;
  border-radius: 22px;
  position: relative;
  overflow: hidden;
  background: #0a0a0c;
  animation: fadeUp 0.7s var(--ease) both;
  box-shadow: var(--shadow);
}

.shot:nth-child(1) {
  grid-column: span 2;
  aspect-ratio: 16 / 9;
}

.shot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  background: #0a0a0c;
  transition: transform 0.7s var(--ease);
}

.shot:hover img {
  transform: scale(1.06);
}

.shot figcaption {
  position: absolute;
  inset: auto 0 0;
  padding: 1.1rem 1.15rem;
  background: linear-gradient(transparent, rgba(8, 18, 14, 0.82));
  color: white;
  display: grid;
  gap: 0.15rem;
}

.shot span {
  font-size: 0.88rem;
  opacity: 0.9;
}

code {
  font-size: 0.85rem;
  background: var(--green-50);
  padding: 0.1rem 0.35rem;
  border-radius: 6px;
}

@media (max-width: 800px) {
  .gallery {
    grid-template-columns: 1fr 1fr;
  }

  .shot:nth-child(1) {
    grid-column: span 2;
  }
}

@media (max-width: 520px) {
  .gallery {
    grid-template-columns: 1fr;
  }

  .shot:nth-child(1) {
    grid-column: auto;
    aspect-ratio: 4 / 3;
  }
}
</style>
