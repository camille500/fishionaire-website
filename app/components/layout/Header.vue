<script setup lang="ts">
const { t, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const { isDark, toggleTheme } = useTheme()
const { scrollTo } = useSmoothScroll()

const isMenuOpen = ref(false)
const isScrolled = ref(false)

const navItems = computed(() => [
  { label: t('nav.services'), href: '#diensten' },
  { label: t('nav.process'), href: '#werkwijze' },
  { label: t('nav.cases'), href: '#branches' },
  { label: t('nav.faq'), href: '#faq' },
  { label: t('nav.contact'), href: '#contact' },
])

function handleNavClick(href: string) {
  isMenuOpen.value = false
  scrollTo(href)
}

const switchLocaleLink = computed(() => {
  const target = locale.value === 'nl' ? 'en' : 'nl'
  return switchLocalePath(target)
})

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 40
  })
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <div class="container flex-between">
      <NuxtLink to="/" class="header__logo" aria-label="Fishionaire Home">
        <span class="header__logo-text">Fish<span class="gradient-text">ionaire</span></span>
      </NuxtLink>

      <nav class="header__nav hide-mobile">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="header__link"
          @click.prevent="handleNavClick(item.href)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="header__actions flex gap-sm">
        <button class="header__icon-btn" :aria-label="isDark ? 'Light mode' : 'Dark mode'" @click="toggleTheme">
          <span v-if="isDark">☀️</span>
          <span v-else>🌙</span>
        </button>

        <NuxtLink :to="switchLocaleLink" class="header__icon-btn" aria-label="Switch language">
          {{ locale === 'nl' ? 'EN' : 'NL' }}
        </NuxtLink>

        <a
          href="#contact"
          class="btn btn-primary header__cta hide-mobile"
          @click.prevent="handleNavClick('#contact')"
        >
          {{ t('hero.cta') }}
        </a>

        <button class="header__hamburger hide-desktop" aria-label="Menu" @click="isMenuOpen = !isMenuOpen">
          <span :class="{ open: isMenuOpen }" />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition name="slide-down">
      <div v-if="isMenuOpen" class="header__mobile-menu">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="header__mobile-link"
          @click.prevent="handleNavClick(item.href)"
        >
          {{ item.label }}
        </a>
        <a
          href="#contact"
          class="btn btn-primary"
          style="margin-top: 16px; width: 100%;"
          @click.prevent="handleNavClick('#contact')"
        >
          {{ t('hero.cta') }}
        </a>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 16px 0;
  transition: all 0.3s ease;
}

.header--scrolled {
  background: var(--bg-glass);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-glass);
  padding: 10px 0;
}

.header__logo-text {
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 32px;
}

.header__link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s ease;
  text-decoration: none;
}

.header__link:hover {
  color: var(--accent);
}

.header__actions {
  display: flex;
  align-items: center;
}

.header__icon-btn {
  background: none;
  border: 1px solid var(--border-glass);
  border-radius: var(--radius-sm);
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
  transition: all 0.2s ease;
}

.header__icon-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.header__cta {
  padding: 10px 20px;
  font-size: 0.85rem;
}

.header__hamburger {
  background: none;
  border: none;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
}

.header__hamburger span,
.header__hamburger span::before,
.header__hamburger span::after {
  display: block;
  width: 20px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 1px;
  transition: all 0.3s ease;
}

.header__hamburger span::before,
.header__hamburger span::after {
  content: '';
  position: absolute;
}

.header__hamburger span::before { transform: translateY(-6px); }
.header__hamburger span::after { transform: translateY(6px); }

.header__hamburger span.open { background: transparent; }
.header__hamburger span.open::before { transform: rotate(45deg); }
.header__hamburger span.open::after { transform: rotate(-45deg); }

.header__mobile-menu {
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-glass);
  padding: 16px 24px 24px;
  display: flex;
  flex-direction: column;
}

.header__mobile-link {
  padding: 12px 0;
  font-size: 1rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border-glass);
  text-decoration: none;
}

.header__mobile-link:hover {
  color: var(--accent);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
