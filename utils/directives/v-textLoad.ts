import type { DirectiveBinding } from 'vue'

export const vTextLoad = {
  beforeMount(el: HTMLElement, binding: DirectiveBinding) {
    if (!binding.value)
      return false
    const url = binding.value

    const { $GlobalObject, $Worker } = useNuxtApp()

    const fetch_resouce_from_worker = (src: string, { type = 'image', responseType = 'text' }) => {
      return new Promise((resolve, reject) => {
        $GlobalObject._IMAGE_DECRY_SCHEDULER[src] = {}
        $GlobalObject._IMAGE_DECRY_SCHEDULER[src].resolve = resolve
        $GlobalObject._IMAGE_DECRY_SCHEDULER[src].reject = reject
        $Worker.postMessage({
          type,
          data: src,
          key: src,
          responseType,
        })
      })
    }

    fetch_resouce_from_worker(url, { type: 'text' })
      .then((result) => {
        el.innerHTML = result as string
      })
      .catch((e) => {
        Reflect.deleteProperty($GlobalObject._IMAGE_DECRY_SCHEDULER, url)
      })
  },

  unmounted(el: HTMLElement) {
    el._vDirectListener?.()
  },
}
