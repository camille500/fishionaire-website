<script setup lang="ts">
const { t } = useI18n()

const serviceKeys = ['websites', 'platforms', 'tools', 'seo', 'design'] as const
const colorMap: Record<string, string> = {
  websites: '--green',
  platforms: '--violet',
  tools: '--gold',
  seo: '--green',
  design: '--violet',
}

const services = computed(() =>
  serviceKeys.map(key => ({
    key,
    title: t(`services.${key}.title`),
    description: t(`services.${key}.description`),
    icon: t(`services.${key}.icon`),
    colorClass: colorMap[key],
  }))
)
</script>

<template>
  <section id="diensten" class="section services">
    <div class="container">
      <div class="text-center">
        <span class="section-label reveal">{{ t('services.label') }}</span>
        <h2 class="section-title reveal reveal-delay-1">{{ t('services.title') }}</h2>
        <p class="section-description reveal reveal-delay-2" style="margin-left: auto; margin-right: auto;">
          {{ t('services.description') }}
        </p>
      </div>

      <div class="services__grid">
        <article
          v-for="(service, index) in services"
          :key="service.key"
          class="card services__card reveal"
          :class="`reveal-delay-${Math.min(index + 1, 3)}`"
        >
          <div class="icon-bg" :class="`icon-bg${service.colorClass}`">
            {{ service.icon }}
          </div>
          <h3 class="services__card-title">{{ service.title }}</h3>
          <p class="services__card-desc">{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.services__card {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.services__card-title {
  font-size: 1.2rem;
  font-weight: 700;
}

.services__card-desc {
  font-size: 0.95rem;
  line-height: 1.6;
}

@media (max-width: 900px) {
  .services__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .services__grid {
    grid-template-columns: 1fr;
  }
}
</style>
