<script setup lang="ts">
const { t, locale } = useI18n()

// Page-specific SEO
useSeoMeta({
  title: () => locale.value === 'nl'
    ? 'Fishionaire — Websites, Platforms & Tools voor het MKB'
    : 'Fishionaire — Websites, Platforms & Tools for SMBs',
  ogTitle: () => locale.value === 'nl'
    ? 'Fishionaire — Websites, Platforms & Tools voor het MKB'
    : 'Fishionaire — Websites, Platforms & Tools for SMBs',
  description: () => t('hero.subtitle'),
  ogDescription: () => t('hero.subtitle'),
})

// FAQ Schema.org structured data
useSchemaOrg([
  defineWebPage({
    name: 'Fishionaire — Webdesign & Platforms voor het MKB',
  }),
  {
    '@type': 'ProfessionalService',
    'name': 'Fishionaire',
    'url': 'https://fishionaire.nl',
    'description': 'Professionele websites, platforms en custom tools voor het MKB.',
    'areaServed': {
      '@type': 'Country',
      'name': 'Netherlands',
    },
    'serviceType': [
      'Web Design',
      'Web Development',
      'Platform Development',
      'Custom Tool Development',
      'SEO Optimization',
      'Branding & Design',
    ],
    'knowsLanguage': ['nl', 'en'],
  } as any,
])
</script>

<template>
  <div>
    <SectionsHero />
    <UiGlowSeparator />
    <SectionsServices />
    <UiGlowSeparator />
    <SectionsImpact />
    <UiGlowSeparator />
    <SectionsBranches />
    <UiGlowSeparator />
    <SectionsProcess />
    <UiGlowSeparator />
    <SectionsContact />
  </div>
</template>
