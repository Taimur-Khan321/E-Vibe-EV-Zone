<template>
  <article v-if="post" class="section">
    <div class="container article">
      <p class="eyebrow">{{ post.tags.join(' · ') }}</p>
      <h1>{{ post.title }}</h1>
      <p class="meta">{{ post.date }} · {{ post.readMinutes }} min read</p>
      <p v-for="(para, i) in post.body" :key="i">{{ para }}</p>
      <div class="btn-row" style="margin-top: 1.5rem">
        <NuxtLink class="btn btn--ghost" to="/blog">All posts</NuxtLink>
        <NuxtLink class="btn btn--primary" to="/contact?intent=test-ride">
          {{ $t('nav.bookTestRide') }}
        </NuxtLink>
      </div>
    </div>
  </article>
  <div v-else class="container section">
    <h1>Post not found</h1>
    <NuxtLink class="btn btn--primary" to="/blog">Back to blog</NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { getPostBySlug } from '~/data/blog'

const route = useRoute()
const post = computed(() => getPostBySlug(String(route.params.slug)))

watchEffect(() => {
  if (!post.value) {
    useSeoMeta({ title: 'Post not found | E-vibe EV Zone' })
    return
  }
  useSeoMeta({
    title: `${post.value.title} | E-vibe EV Zone`,
    description: post.value.excerpt,
  })
})
</script>

<style scoped>
.article {
  max-width: 680px;
}

.article h1 {
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  max-width: 20ch;
}

.meta {
  color: var(--charcoal-muted);
  margin-bottom: 1.5rem;
}

.article p {
  font-size: 1.05rem;
  color: var(--charcoal-soft);
}
</style>
