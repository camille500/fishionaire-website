<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()

// SEO Meta
useSeoMeta({
  title: 'Fishionaire — Websites, Platforms & Tools voor het MKB',
  ogTitle: 'Fishionaire — Websites, Platforms & Tools voor het MKB',
  description: () => t('hero.subtitle'),
  ogDescription: () => t('hero.subtitle'),
  ogUrl: () => `https://fishionaire.nl${route.path}`,
  ogLocale: () => locale.value === 'nl' ? 'nl_NL' : 'en_US',
  author: 'Fishionaire',
})

// Alternate language links
useHead({
  link: [
    { rel: 'canonical', href: `https://fishionaire.nl${route.path}` },
    { rel: 'alternate', hreflang: 'nl', href: `https://fishionaire.nl${route.path}` },
    { rel: 'alternate', hreflang: 'en', href: `https://fishionaire.nl/en${route.path}` },
    { rel: 'alternate', hreflang: 'x-default', href: `https://fishionaire.nl${route.path}` },
  ],
  meta: [
    { name: 'geo.region', content: 'NL' },
    { name: 'geo.placename', content: 'Nederland' },
    { name: 'keywords', content: 'webdesign, website laten maken, webdesign bureau, website MKB, website bakkerij, website garage, website financieel adviseur, platform laten bouwen, custom tools, SEO, webshop, online marketing, Fishionaire' },
  ],
})

// Schema.org structured data
useSchemaOrg([
  definePerson({
    name: 'Fishionaire',
    url: 'https://fishionaire.nl',
  }),
  defineWebSite({
    name: 'Fishionaire',
    url: 'https://fishionaire.nl',
    inLanguage: ['nl-NL', 'en-US'],
  }),
  defineWebPage(),
])

useScrollReveal()
</script>

<template>
  <div class="app-layout">
    <ClientOnly>
      <UiAurora />
    </ClientOnly>
    <LayoutHeader />
    <main class="main-content">
      <slot />
    </main>
    <LayoutFooter />
  </div>
</template>

<style scoped>
.app-layout {
  position: relative;
  min-height: 100vh;
}

.main-content {
  position: relative;
  z-index: 1;
  padding-top: 72px;
}
</style>
