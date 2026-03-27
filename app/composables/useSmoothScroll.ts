export function useSmoothScroll() {
  function scrollTo(target: string | HTMLElement) {
    const nuxtApp = useNuxtApp()
    const lenis = nuxtApp.$lenis as any
    if (lenis) {
      lenis.scrollTo(target)
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return { scrollTo }
}
