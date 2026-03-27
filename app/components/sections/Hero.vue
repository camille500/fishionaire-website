<script setup lang="ts">
const { t, locale } = useI18n()

const currentWord = ref(0)
const displayText = ref('')
const isDeleting = ref(false)

const words = computed(() => {
  // Access locale to ensure reactivity
  const _l = locale.value
  return [
    t('hero.typewriter.0'),
    t('hero.typewriter.1'),
    t('hero.typewriter.2'),
    t('hero.typewriter.3'),
  ]
})

let typeTimeout: ReturnType<typeof setTimeout>

function typeEffect() {
  const word = words.value[currentWord.value]
  if (!word) return

  if (!isDeleting.value) {
    displayText.value = word.substring(0, displayText.value.length + 1)
    if (displayText.value === word) {
      setTimeout(() => { isDeleting.value = true; typeEffect() }, 2000)
      return
    }
  } else {
    displayText.value = word.substring(0, displayText.value.length - 1)
    if (displayText.value === '') {
      isDeleting.value = false
      currentWord.value = (currentWord.value + 1) % words.value.length
    }
  }

  typeTimeout = setTimeout(typeEffect, isDeleting.value ? 40 : 80)
}

// Reset typewriter on locale change
watch(locale, () => {
  clearTimeout(typeTimeout)
  currentWord.value = 0
  displayText.value = ''
  isDeleting.value = false
  typeEffect()
})

onMounted(() => {
  typeEffect()
})

onUnmounted(() => {
  clearTimeout(typeTimeout)
})
</script>

<template>
  <section class="hero section">
    <div class="container">
      <div class="hero__grid">
        <div class="hero__content">
          <h1 class="hero__title reveal">
            {{ t('hero.title') }}
            <br>
            <span class="gradient-text hero__typewriter">
              {{ displayText }}<span class="hero__cursor">|</span>
            </span>
          </h1>

          <p class="hero__subtitle reveal reveal-delay-1">
            {{ t('hero.subtitle') }}
          </p>

          <div class="hero__actions reveal reveal-delay-2">
            <a href="#contact" class="btn btn-primary btn--lg">
              {{ t('hero.cta') }}
              <span>→</span>
            </a>
            <a href="#diensten" class="btn btn-secondary btn--lg">
              {{ t('hero.cta_secondary') }}
            </a>
          </div>

          <div class="hero__trust reveal reveal-delay-3">
            <div class="hero__trust-item">
              <span class="hero__trust-check">✓</span>
              <span>100% maatwerk</span>
            </div>
            <div class="hero__trust-item">
              <span class="hero__trust-check">✓</span>
              <span>Gratis kennismaking</span>
            </div>
            <div class="hero__trust-item">
              <span class="hero__trust-check">✓</span>
              <span>Geen templates</span>
            </div>
          </div>
        </div>

        <div class="hero__visual hide-mobile">
          <div class="hero__rings">
            <div class="hero__ring hero__ring--1" />
            <div class="hero__ring hero__ring--2" />
            <div class="hero__ring hero__ring--3" />
            <div class="hero__core">
              <span>F</span>
            </div>
          </div>

          <div class="hero__float-card hero__float-card--1">
            <span class="hero__float-icon">🌐</span>
            <span>Websites</span>
          </div>
          <div class="hero__float-card hero__float-card--2">
            <span class="hero__float-icon">🚀</span>
            <span>Platforms</span>
          </div>
          <div class="hero__float-card hero__float-card--3">
            <span class="hero__float-icon">⚙️</span>
            <span>Tools</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 80px 0 64px;
  min-height: 85vh;
  display: flex;
  align-items: center;
}

.hero__grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 48px;
  align-items: center;
}

.hero__title {
  margin-bottom: 24px;
}

.hero__typewriter {
  display: inline;
  min-height: 1.2em;
}

.hero__cursor {
  animation: blink 0.8s infinite;
  font-weight: 300;
  color: var(--accent);
}

.hero__subtitle {
  font-size: clamp(1.05rem, 1.2vw, 1.2rem);
  max-width: 540px;
  margin-bottom: 32px;
}

.hero__actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.btn--lg {
  padding: 16px 32px;
  font-size: 1rem;
}

.hero__trust {
  display: flex;
  gap: 24px;
  margin-top: 40px;
  flex-wrap: wrap;
}

.hero__trust-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.hero__trust-check {
  color: var(--accent);
  font-weight: 700;
}

/* Visual / Animation */
.hero__visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
}

.hero__rings {
  position: relative;
  width: 300px;
  height: 300px;
}

.hero__ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid var(--border-glass);
}

.hero__ring--1 {
  inset: 0;
  animation: ring-rotate 20s linear infinite;
  border-color: var(--accent);
  opacity: 0.2;
}

.hero__ring--2 {
  inset: 30px;
  animation: ring-rotate-reverse 15s linear infinite;
  border-color: var(--accent-violet);
  opacity: 0.25;
}

.hero__ring--3 {
  inset: 60px;
  animation: ring-rotate 12s linear infinite;
  border-color: var(--accent-gold);
  opacity: 0.2;
}

.hero__core {
  position: absolute;
  inset: 90px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--accent-violet));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: 800;
  color: #fff;
  box-shadow: 0 0 60px rgba(0, 184, 148, 0.3);
}

.hero__float-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: var(--bg-glass);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-md);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
  box-shadow: var(--card-shadow);
}

.hero__float-card--1 {
  top: 20px;
  right: 0;
  animation: float 6s ease-in-out infinite;
}

.hero__float-card--2 {
  bottom: 40px;
  left: 0;
  animation: float-slow 10s ease-in-out infinite;
}

.hero__float-card--3 {
  bottom: 20px;
  right: 20px;
  animation: float 8s ease-in-out infinite 1s;
}

.hero__float-icon {
  font-size: 1.1rem;
}

@media (max-width: 900px) {
  .hero__grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__subtitle {
    margin-left: auto;
    margin-right: auto;
  }

  .hero__actions {
    justify-content: center;
  }

  .hero__trust {
    justify-content: center;
  }

  .hero {
    min-height: auto;
    padding: 48px 0;
  }
}
</style>
