<script setup lang="ts">
const { t } = useI18n()

const impactKeys = ['fast', 'seo', 'support', 'custom', 'response'] as const

const items = computed(() =>
  impactKeys.map(key => ({
    key,
    value: t(`impact.${key}.value`),
    label: t(`impact.${key}.label`),
  }))
)
</script>

<template>
  <section class="section impact">
    <div class="container">
      <div class="text-center">
        <span class="section-label reveal">{{ t('impact.label') }}</span>
        <h2 class="section-title reveal reveal-delay-1">{{ t('impact.title') }}</h2>
      </div>

      <div class="impact__strip reveal reveal-delay-2">
        <div v-for="item in items" :key="item.key" class="impact__item">
          <span class="impact__value gradient-text">{{ item.value }}</span>
          <span class="impact__label">{{ item.label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.impact__strip {
  display: flex;
  justify-content: center;
  gap: 0;
  margin-top: 48px;
  background: var(--bg-card);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-xl);
  padding: 32px 16px;
  box-shadow: var(--card-shadow);
  overflow: hidden;
}

.impact__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex: 1;
  padding: 0 16px;
  border-right: 1px solid var(--border-glass);
}

.impact__item:last-child {
  border-right: none;
}

.impact__value {
  font-size: clamp(1.8rem, 3vw, 2.4rem);
  font-weight: 800;
  letter-spacing: -0.03em;
}

.impact__label {
  font-size: 0.8rem;
  color: var(--text-muted);
  text-align: center;
  font-weight: 500;
}

@media (max-width: 768px) {
  .impact__strip {
    flex-wrap: wrap;
    gap: 24px;
    padding: 24px;
  }

  .impact__item {
    flex: 0 0 45%;
    border-right: none;
    padding: 8px 0;
  }
}

@media (max-width: 480px) {
  .impact__item {
    flex: 0 0 100%;
  }
}
</style>
