<template>
  <div>
    <section class="page-hero container">
      <p class="eyebrow">Tips & news</p>
      <h1>Blog</h1>
      <p class="section-lead">EV tips for Attock riders — savings, battery care, and model guides.</p>
    </section>

    <section class="section">
      <div class="container posts">
        <article v-for="post in blogPosts" :key="post.slug" class="panel">
          <p class="meta">{{ post.date }} · {{ post.readMinutes }} min read</p>
          <h2>
            <NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
          </h2>
          <p>{{ post.excerpt }}</p>
          <div class="tags">
            <span v-for="tag in post.tags" :key="tag">{{ tag }}</span>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { blogPosts } from '~/data/blog'

useSeoMeta({
  title: 'EV Tips & News | E-vibe EV Zone Blog',
  description: 'Electric scooter tips for Attock — savings vs petrol, battery care, and LD buying guides.',
})
</script>

<style scoped>
.posts {
  display: grid;
  gap: 1rem;
  max-width: 760px;
}

.meta {
  color: var(--charcoal-muted);
  font-size: 0.88rem;
  margin-bottom: 0.35rem;
}

h2 {
  font-size: 1.4rem;
}

h2 a:hover {
  color: var(--green-700);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.75rem;
}

.tags span {
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: var(--green-100);
  color: var(--green-800);
}
</style>
