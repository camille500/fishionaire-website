<script setup lang="ts">
const { t } = useI18n()

const name = ref('')
const email = ref('')
const company = ref('')
const message = ref('')
const isSubmitting = ref(false)
const isSuccess = ref(false)
const isError = ref(false)
const loadedAt = ref(0)

const quickOptionCount = 6
const quickOptions = computed(() =>
  Array.from({ length: quickOptionCount }, (_, i) => t(`contact.quickOptions.${i}`))
)

onMounted(() => {
  loadedAt.value = Date.now()
})

function prefillMessage(option: string) {
  message.value = option
}

async function handleSubmit() {
  // Rate limiting: block if less than 3s since page load
  if (Date.now() - loadedAt.value < 3000) return

  isSubmitting.value = true
  isError.value = false

  const data = new FormData()
  data.append('name', name.value)
  data.append('email', email.value)
  data.append('company', company.value)
  data.append('message', message.value)
  data.append('_subject', 'Nieuw bericht via fishionaire.nl')
  // Honeypot for spam prevention
  data.append('_gotcha', '')

  try {
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      body: data,
      headers: { Accept: 'application/json' },
    })

    if (response.ok) {
      isSuccess.value = true
      name.value = ''
      email.value = ''
      company.value = ''
      message.value = ''
    } else {
      isError.value = true
    }
  } catch {
    isError.value = true
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container">
      <div class="contact__grid">
        <div class="contact__info">
          <span class="section-label reveal">{{ t('contact.label') }}</span>
          <h2 class="section-title reveal reveal-delay-1">{{ t('contact.title') }}</h2>
          <p class="reveal reveal-delay-2">{{ t('contact.description') }}</p>

          <div class="contact__quick reveal reveal-delay-3">
            <p class="contact__quick-label">Quick select:</p>
            <div class="contact__quick-options">
              <button
                v-for="(option, index) in quickOptions"
                :key="index"
                class="contact__quick-btn"
                :class="{ active: message === option }"
                @click="prefillMessage(option)"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </div>

        <div class="contact__form-wrap reveal reveal-delay-2">
          <form v-if="!isSuccess" class="contact__form glass" @submit.prevent="handleSubmit">
            <div class="contact__field">
              <label for="name">{{ t('contact.form.name') }}</label>
              <input
                id="name"
                v-model="name"
                type="text"
                required
                autocomplete="name"
                :placeholder="t('contact.form.name')"
              >
            </div>

            <div class="contact__field">
              <label for="email">{{ t('contact.form.email') }}</label>
              <input
                id="email"
                v-model="email"
                type="email"
                required
                autocomplete="email"
                :placeholder="t('contact.form.email')"
              >
            </div>

            <div class="contact__field">
              <label for="company">{{ t('contact.form.company') }}</label>
              <input
                id="company"
                v-model="company"
                type="text"
                autocomplete="organization"
                :placeholder="t('contact.form.company')"
              >
            </div>

            <div class="contact__field">
              <label for="message">{{ t('contact.form.message') }}</label>
              <textarea
                id="message"
                v-model="message"
                required
                rows="4"
                :placeholder="t('contact.form.message')"
              />
            </div>

            <!-- Honeypot -->
            <input type="text" name="_gotcha" style="display: none;" tabindex="-1" autocomplete="off">

            <button type="submit" class="btn btn-primary contact__submit" :disabled="isSubmitting">
              <span v-if="isSubmitting">Verzenden...</span>
              <span v-else>{{ t('contact.form.submit') }} →</span>
            </button>

            <p v-if="isError" class="contact__error">{{ t('contact.form.error') }}</p>
          </form>

          <div v-else class="contact__success glass">
            <span class="contact__success-icon">✓</span>
            <p>{{ t('contact.form.success') }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: start;
}

.contact__quick {
  margin-top: 32px;
}

.contact__quick-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 12px;
}

.contact__quick-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.contact__quick-btn {
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-glass);
  background: var(--bg-card);
  color: var(--text-secondary);
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.contact__quick-btn:hover,
.contact__quick-btn.active {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-dim);
}

.contact__form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: var(--radius-lg);
}

.contact__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.contact__field label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.contact__field input,
.contact__field textarea {
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-glass);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.95rem;
  transition: border-color 0.2s ease;
  outline: none;
}

.contact__field input:focus,
.contact__field textarea:focus {
  border-color: var(--accent);
}

.contact__field textarea {
  resize: vertical;
  min-height: 100px;
}

.contact__submit {
  width: 100%;
  padding: 16px;
  font-size: 1rem;
}

.contact__submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.contact__error {
  color: #e74c3c;
  font-size: 0.9rem;
  text-align: center;
}

.contact__success {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 48px 32px;
  border-radius: var(--radius-lg);
  text-align: center;
}

.contact__success-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--accent-dim);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
}

@media (max-width: 768px) {
  .contact__grid {
    grid-template-columns: 1fr;
  }
}
</style>
