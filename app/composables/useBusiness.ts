import { business } from '~/data/business'

export function useBusiness() {
  const whatsappLink = computed(
    () =>
      `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
        'Assalamualaikum! I am interested in LD electric bikes at E-vibe EV Zone.',
      )}`,
  )

  const telLink = computed(() => `tel:${business.phone.replace(/\s/g, '')}`)
  const mailLink = computed(() => `mailto:${business.email}`)

  return {
    business,
    whatsappLink,
    telLink,
    mailLink,
  }
}
