<template>
  <form class="panel form-grid" @submit.prevent="submit">
    <div class="form-grid form-grid--2">
      <div class="field">
        <label for="name">Full name</label>
        <input id="name" v-model="form.name" required autocomplete="name" />
      </div>
      <div class="field">
        <label for="phone">Phone / WhatsApp</label>
        <input id="phone" v-model="form.phone" required autocomplete="tel" />
      </div>
    </div>

    <div class="form-grid form-grid--2">
      <div class="field">
        <label for="email">Email</label>
        <input id="email" v-model="form.email" type="email" autocomplete="email" />
      </div>
      <div class="field">
        <label for="intent">I want to</label>
        <select id="intent" v-model="form.intent">
          <option value="inquire">Inquire about a bike</option>
          <option value="test-ride">Book a test ride</option>
          <option value="service">After-sales / parts</option>
          <option value="finance">Ask about EMI</option>
        </select>
      </div>
    </div>

    <div class="field">
      <label for="model">Model</label>
      <select id="model" v-model="form.model">
        <option value="">Select a model (optional)</option>
        <option v-for="bike in bikes" :key="bike.id" :value="bike.slug">
          {{ bike.name }} — {{ formatPrice(bike.price) }}
        </option>
      </select>
    </div>

    <div class="field">
      <label for="message">Message</label>
      <textarea id="message" v-model="form.message" rows="4" required />
    </div>

    <div class="btn-row">
      <button class="btn btn--primary" type="submit" :disabled="sending">
        {{ sending ? 'Sending…' : $t('common.sendMessage') }}
      </button>
      <a class="btn btn--whatsapp" :href="whatsappLink" target="_blank" rel="noopener">
        {{ $t('common.whatsapp') }}
      </a>
    </div>

    <p v-if="status" class="status" :data-ok="status === 'ok'">{{ statusText }}</p>
  </form>
</template>

<script setup lang="ts">
const props = defineProps<{
  initialIntent?: string
  initialModel?: string
}>()

const { bikes, formatPrice } = useBikes()
const { business, whatsappLink, mailLink } = useBusiness()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  intent: props.initialIntent || 'inquire',
  model: props.initialModel || '',
  message: '',
})

watch(
  () => [props.initialIntent, props.initialModel],
  () => {
    if (props.initialIntent) form.intent = props.initialIntent
    if (props.initialModel) form.model = props.initialModel
  },
)

const sending = ref(false)
const status = ref<'ok' | 'err' | ''>('')

const statusText = computed(() =>
  status.value === 'ok'
    ? 'Thanks! We will contact you shortly.'
    : status.value === 'err'
      ? 'Could not send automatically — opening your email app instead.'
      : '',
)

async function submit() {
  sending.value = true
  status.value = ''

  const payload = {
    ...form,
    shop: business.name,
    source: 'website',
  }

  try {
    if (business.formEndpoint) {
      const res = await fetch(business.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Form endpoint failed')
      status.value = 'ok'
      form.message = ''
    } else {
      const subject = encodeURIComponent(`[${form.intent}] ${form.name} — ${form.model || 'LD bike'}`)
      const body = encodeURIComponent(
        `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nIntent: ${form.intent}\nModel: ${form.model}\n\n${form.message}`,
      )
      window.location.href = `${mailLink.value}?subject=${subject}&body=${body}`
      status.value = 'ok'
    }
  } catch {
    status.value = 'err'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.status {
  margin: 0;
  font-weight: 700;
  color: #b45309;
}

.status[data-ok='true'] {
  color: var(--green-700);
}
</style>
