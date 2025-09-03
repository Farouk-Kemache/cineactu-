<template>
  <form @submit.prevent="onSubmit" novalidate aria-describedby="form-help" class="contact-form">
    <p id="form-help" class="sr-only">
      Tous les champs marqués d’un astérisque (*) sont obligatoires.
    </p>

    <div v-if="hasErrors" class="error-summary" role="alert" aria-live="polite" tabindex="-1" ref="summaryRef">
      <p><strong>Veuillez corriger les erreurs ci-dessous :</strong></p>
      <ul>
        <li v-for="(msg, key) in errors" :key="key">
          <a :href="`#${key}`" @click.prevent="focusField(key)">{{ msg }}</a>
        </li>
      </ul>
    </div>

    <fieldset>
      <legend>Vos informations</legend>

      <div class="field">
        <label for="name">Nom <span aria-hidden="true">*</span></label>
        <input id="name" name="name" v-model.trim="form.name" required
               :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'name-error' : null"
               ref="nameRef" />
        <p v-if="errors.name" id="name-error" class="error">{{ errors.name }}</p>
      </div>

      <div class="field">
        <label for="email">Email <span aria-hidden="true">*</span></label>
        <input id="email" name="email" v-model.trim="form.email" type="email" inputmode="email" required
               autocomplete="email" :aria-invalid="!!errors.email"
               :aria-describedby="errors.email ? 'email-error' : 'email-help'"
               ref="emailRef" />
        
        <p v-if="errors.email" id="email-error" class="error">{{ errors.email }}</p>
      </div>
    </fieldset>

    <fieldset>
      <legend>Votre message</legend>

      <div class="field">
        <label for="subject">Sujet <span aria-hidden="true">*</span></label>
        <input id="subject" name="subject" v-model.trim="form.subject" required
               :aria-invalid="!!errors.subject" :aria-describedby="errors.subject ? 'subject-error' : null"
               ref="subjectRef" />
        <p v-if="errors.subject" id="subject-error" class="error">{{ errors.subject }}</p>
      </div>

      <div class="field">
        <label for="message">Message <span aria-hidden="true">*</span></label>
        <textarea id="message" name="message" v-model.trim="form.message" rows="6" required
                  :aria-invalid="!!errors.message"
                  :aria-describedby="errors.message ? 'message-error' : 'message-help'"
                  ref="messageRef"></textarea>
        <p id="message-help" class="help">Expliquez votre demande en quelques phrases.</p>
        <p v-if="errors.message" id="message-error" class="error">{{ errors.message }}</p>
      </div>

      <div class="field checkbox">
        <input id="consent" name="consent" v-model="form.consent" type="checkbox" required
               :aria-invalid="!!errors.consent" :aria-describedby="errors.consent ? 'consent-error' : 'consent-help'"
               ref="consentRef" />
        <label for="consent">J’accepte le traitement de mes informations. <span aria-hidden="true">*</span></label>
        
        <p v-if="errors.consent" id="consent-error" class="error">{{ errors.consent }}</p>
      </div>
    </fieldset>

   </form>
</template>

<script setup>
import { reactive, ref, computed, nextTick } from 'vue'

/** 👉 Remplace cette adresse par la tienne */
const TO_EMAIL = 'contact@exemple.com'

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
  website: '' // honeypot
})

const errors = reactive({})
const status = ref('idle') // 'idle' | 'opened' | 'copied'

const nameRef = ref(null)
const emailRef = ref(null)
const subjectRef = ref(null)
const messageRef = ref(null)
const consentRef = ref(null)
const summaryRef = ref(null)

const hasErrors = computed(() => Object.keys(errors).length > 0)


function validate () {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.name) errors.name = 'Veuillez saisir votre nom.'
  if (!form.email) errors.email = 'Veuillez saisir votre adresse email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Adresse email invalide.'
  if (!form.subject) errors.subject = 'Veuillez saisir un sujet.'
  if (!form.message || form.message.length < 10) errors.message = 'Votre message doit faire au moins 10 caractères.'
  if (!form.consent) errors.consent = 'Vous devez accepter pour continuer.'
  if (form.website) errors.website = 'Spam détecté.'
}

function focusField (key) {
  const map = { name: nameRef, email: emailRef, subject: subjectRef, message: messageRef, consent: consentRef }
  map[key]?.value?.focus()
}

function buildMailBody () {
  return [
    `Nom : ${form.name}`,
    `Email : ${form.email}`,
    `Sujet : ${form.subject}`,
    '',
    form.message
  ].join('\n')
}

async function onSubmit () {
  status.value = 'idle'
  validate()

  if (hasErrors.value) {
    await nextTick()
    summaryRef.value?.focus()
    return
  }

  // Construit le lien mailto:
  const subject = encodeURIComponent(`[Contact] ${form.subject}`)
  const body = encodeURIComponent(buildMailBody())
  const mailto = `mailto:${TO_EMAIL}?subject=${subject}&body=${body}`

  // Tente d'ouvrir le client mail
  window.location.href = mailto
  status.value = 'opened'
}



</script>

<style scoped>
.sr-only {
  position: absolute !important;
  width: 1px; height: 1px;
  margin: -1px; border: 0; padding: 0;
  clip: rect(0 0 0 0); overflow: hidden; white-space: nowrap;
}

.contact-form { max-width: 720px; margin: 0 auto; display: grid; gap: 1rem; }
fieldset { border: 1px solid #e5e7eb; border-radius: 12px; padding: 1rem; }
legend { padding: 0 .5rem; font-weight: 700; }
.field { display: grid; gap: .375rem; margin-block: .5rem; }
.checkbox { grid-template-columns: auto 1fr; align-items: start; gap: .75rem; }

label { font-weight: 600; }

input[type="text"], input[type="email"], textarea {
  font: inherit; padding: .625rem .75rem;
  border: 1px solid #cbd5e1; border-radius: .75rem; outline: none;
}
input:focus, textarea:focus { border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99,102,241,.2); }

.help { font-size: .875rem; color: #64748b; margin: 0; }
.error { color: #b91c1c; font-size: .9rem; }
.error-summary { border: 2px solid #b91c1c; background: #fef2f2; border-radius: .75rem; padding: .75rem 1rem; }

.actions { display: flex; gap: .75rem; align-items: center; flex-wrap: wrap; }
button { cursor: pointer; padding: .6rem 1rem; border: 1px solid #0f172a; border-radius: .75rem; background: #0f172a; color: white; font-weight: 600; }
button.secondary { background: transparent; color: #0f172a; }
button[disabled] { opacity: .6; cursor: not-allowed; }

.success { color: #166534; background: #ecfdf5; border: 1px solid #bbf7d0; padding: .5rem .75rem; border-radius: .5rem; }

/* Honeypot */
.hp { position: absolute; left: -9999px; }
</style>
