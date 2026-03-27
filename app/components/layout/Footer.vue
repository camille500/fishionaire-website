<script setup lang="ts">
const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <span class="footer__logo">Fish<span class="gradient-text">ionaire</span></span>
          <p class="footer__tagline">{{ t('footer.tagline') }}</p>
        </div>

        <div class="footer__nav">
          <a href="#diensten">{{ t('nav.services') }}</a>
          <a href="#werkwijze">{{ t('nav.process') }}</a>
          <a href="#branches">{{ t('nav.cases') }}</a>
          <a href="#faq">{{ t('nav.faq') }}</a>
          <a href="#contact">{{ t('nav.contact') }}</a>
        </div>
      </div>

      <div class="footer__divider" />

      <div class="footer__bottom">
        <p class="footer__copyright">{{ t('footer.copyright', { year }) }}</p>
        <div class="footer__legal">
          <a href="/privacy">{{ t('footer.links.privacy') }}</a>
          <a href="/terms">{{ t('footer.links.terms') }}</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--bg-elevated);
  border-top: 1px solid var(--border-glass);
  padding: 48px 0 24px;
}

.footer__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
  margin-bottom: 32px;
}

.footer__logo {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.footer__tagline {
  margin-top: 8px;
  font-size: 0.9rem;
  color: var(--text-muted);
  max-width: 320px;
}

.footer__nav {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.footer__nav a {
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__nav a:hover {
  color: var(--accent);
}

.footer__divider {
  height: 1px;
  background: var(--border-glass);
  margin-bottom: 20px;
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer__copyright {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.footer__legal {
  display: flex;
  gap: 16px;
}

.footer__legal a {
  font-size: 0.8rem;
  color: var(--text-muted);
  text-decoration: none;
}

.footer__legal a:hover {
  color: var(--accent);
}

@media (max-width: 600px) {
  .footer__top {
    flex-direction: column;
    gap: 24px;
  }

  .footer__bottom {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
}
</style>
