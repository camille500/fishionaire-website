<script setup lang="ts">
const { t } = useI18n()

const branchKeys = ['bakery', 'garage', 'finance', 'retail', 'health', 'consultancy', 'construction', 'beauty'] as const

const branchIcons: Record<string, string> = {
  bakery: '🍰',
  garage: '🔧',
  finance: '💼',
  retail: '🛍️',
  health: '🏥',
  consultancy: '💡',
  construction: '🏗️',
  beauty: '💇',
}

const branches = computed(() =>
  branchKeys.map(key => ({
    key,
    title: t(`branches.${key}.title`),
    description: t(`branches.${key}.description`),
    icon: branchIcons[key],
  }))
)
</script>

<template>
  <section id="branches" class="section branches">
    <div class="container">
      <div class="text-center">
        <span class="section-label reveal">{{ t('branches.label') }}</span>
        <h2 class="section-title reveal reveal-delay-1">{{ t('branches.title') }}</h2>
        <p class="section-description reveal reveal-delay-2" style="margin-left: auto; margin-right: auto;">
          {{ t('branches.description') }}
        </p>
      </div>

      <div class="branches__grid">
        <article
          v-for="(branch, index) in branches"
          :key="branch.key"
          class="card branches__card reveal"
          :class="`reveal-delay-${(index % 3) + 1}`"
        >
          <span class="branches__icon">{{ branch.icon }}</span>
          <h3 class="branches__card-title">{{ branch.title }}</h3>
          <p class="branches__card-desc">{{ branch.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.branches__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.branches__card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.branches__icon {
  font-size: 2rem;
}

.branches__card-title {
  font-size: 1.1rem;
  font-weight: 700;
}

.branches__card-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

@media (max-width: 1024px) {
  .branches__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .branches__grid {
    grid-template-columns: 1fr;
  }
}
</style>
