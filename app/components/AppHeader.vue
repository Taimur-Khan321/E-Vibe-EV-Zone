<template>
  <header class="header" :class="{ 'header--open': open, 'header--solid': solid }">
    <div class="container header__inner">
      <AppLogo />

      <button
        class="header__toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        <span class="sr-only">Menu</span>
        <span /><span /><span />
      </button>

      <nav id="site-nav" class="header__nav" :aria-hidden="!open && isMobile">
        <NuxtLink v-for="item in links" :key="item.to" :to="item.to" @click="open = false">
          {{ $t(item.label) }}
        </NuxtLink>
        <div class="header__actions">
          <select
            class="lang"
            :aria-label="$t('common.language')"
            :value="locale"
            @change="onLocale"
          >
            <option value="en">EN</option>
            <option value="ur">اردو</option>
          </select>
          <NuxtLink class="btn btn--primary" to="/contact?intent=test-ride" @click="open = false">
            {{ $t('nav.bookTestRide') }}
          </NuxtLink>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const { locale, setLocale } = useI18n()
const open = ref(false)
const isMobile = ref(false)
const solid = ref(true)

const links = [
  { to: '/', label: 'nav.home' },
  { to: '/bikes', label: 'nav.bikes' },
  { to: '/compare', label: 'nav.compare' },
  { to: '/services', label: 'nav.services' },
  { to: '/gallery', label: 'nav.gallery' },
  { to: '/about', label: 'nav.about' },
  { to: '/faq', label: 'nav.faq' },
  { to: '/blog', label: 'nav.blog' },
  { to: '/contact', label: 'nav.contact' },
]

function onLocale(e: Event) {
  const value = (e.target as HTMLSelectElement).value as 'en' | 'ur'
  setLocale(value)
  if (import.meta.client) {
    document.documentElement.lang = value
    document.documentElement.dir = value === 'ur' ? 'rtl' : 'ltr'
  }
}

function checkMobile() {
  isMobile.value = window.matchMedia('(max-width: 960px)').matches
}

function onScroll() {
  solid.value = window.scrollY > 12 || open.value
}

watch(open, onScroll)
watch(
  () => route.path,
  () => {
    open.value = false
    nextTick(onScroll)
  },
)

onMounted(() => {
  checkMobile()
  onScroll()
  window.addEventListener('resize', checkMobile)
  window.addEventListener('scroll', onScroll, { passive: true })
  document.documentElement.lang = locale.value
  document.documentElement.dir = locale.value === 'ur' ? 'rtl' : 'ltr'
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkMobile)
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  height: var(--header-h);
  background: rgba(10, 10, 13, 0.86);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
  transition: box-shadow 0.3s var(--ease);
}

.header--solid {
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
}

.header__inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 0.15rem 0.95rem;
}

.header__nav > a {
  font-size: 0.88rem;
  font-weight: 650;
  color: var(--muted);
  padding: 0.35rem 0.15rem;
  transition: color 0.2s ease;
}

.header__nav > a:hover,
.header__nav > a.router-link-active {
  color: var(--ink);
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-inline-start: 0.5rem;
}

.lang {
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.45rem 0.7rem;
  background: var(--surface-2);
  color: var(--ink);
}

.header__toggle {
  display: none;
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
}

.header__toggle span {
  display: block;
  height: 2px;
  width: 22px;
  background: var(--ink);
  transition: 0.25s var(--ease);
}

@media (max-width: 960px) {
  .header__toggle {
    display: flex;
  }

  .header__nav {
    position: fixed;
    inset: var(--header-h) 0 auto;
    background: rgba(10, 10, 13, 0.98);
    border-bottom: 1px solid var(--border);
    flex-direction: column;
    align-items: stretch;
    padding: 1rem 1.25rem 1.4rem;
    gap: 0.35rem;
    transform: translateY(-120%);
    opacity: 0;
    pointer-events: none;
    transition:
      transform 0.35s var(--ease),
      opacity 0.35s var(--ease);
  }

  .header--open .header__nav {
    transform: none;
    opacity: 1;
    pointer-events: auto;
  }

  .header__actions {
    margin: 0.75rem 0 0;
    flex-wrap: wrap;
  }

  .header--open .header__toggle span:nth-child(2) {
    transform: translateY(7px) rotate(45deg);
  }
  .header--open .header__toggle span:nth-child(3) {
    opacity: 0;
  }
  .header--open .header__toggle span:nth-child(4) {
    transform: translateY(-7px) rotate(-45deg);
  }
}
</style>
