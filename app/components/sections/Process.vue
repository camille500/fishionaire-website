<script setup lang="ts">
const { t } = useI18n()

const stepKeys = ['discover', 'build', 'launch'] as const
const stepColors = ['--green', '--violet', '--gold']

const steps = computed(() =>
  stepKeys.map(key => ({
    key,
    number: t(`process.${key}.number`),
    title: t(`process.${key}.title`),
    description: t(`process.${key}.description`),
  }))
)
</script>

<template>
  <section id="werkwijze" class="section process">
    <div class="container">
      <div class="text-center">
        <span class="section-label reveal">{{ t('process.label') }}</span>
        <h2 class="section-title reveal reveal-delay-1">{{ t('process.title') }}</h2>
      </div>

      <div class="process__steps">
        <article
          v-for="(step, index) in steps"
          :key="step.key"
          class="process__step reveal"
          :class="`reveal-delay-${index + 1}`"
        >
          <div class="process__number" :class="`process__number${stepColors[index]}`">
            {{ step.number }}
          </div>
          <div v-if="index < steps.length - 1" class="process__connector" />
          <h3 class="process__step-title">{{ step.title }}</h3>
          <p class="process__step-desc">{{ step.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.process__steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 48px;
  margin-top: 56px;
  position: relative;
}

.process__step {
  text-align: center;
  position: relative;
}

.process__number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  font-size: 1.2rem;
  font-weight: 800;
  margin-bottom: 24px;
}

.process__number--green {
  background: var(--accent-dim);
  color: var(--accent);
}

.process__number--violet {
  background: var(--accent-violet-dim);
  color: var(--accent-violet);
}

.process__number--gold {
  background: rgba(184, 134, 11, 0.12);
  color: var(--accent-gold);
}

.process__connector {
  position: absolute;
  top: 32px;
  left: calc(50% + 48px);
  width: calc(100% - 48px);
  height: 2px;
  background: linear-gradient(90deg, var(--accent), var(--accent-violet));
  opacity: 0.2;
}

.process__step-title {
  font-size: 1.2rem;
  margin-bottom: 12px;
}

.process__step-desc {
  font-size: 0.95rem;
  max-width: 320px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .process__steps {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .process__connector {
    display: none;
  }
}
</style>
