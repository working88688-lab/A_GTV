import { NAVIGATION_MAP } from '~/utils/constants/constans'

/**
 * @description: 解密进程
 * @return {Worker}
 */
export function createDecryWorker() {
  const worker = new Worker(new URL('@utils/cropto-worker', import.meta.url), {
    type: 'module',
  })

  return worker
}

/**
 * @description: 判断对象是否纯碎object
 * @param {unknown} obj
 * @return {boolean} Boolean
 */
export function isPlainObject(obj: unknown) {
  return Object.prototype.toString.call(obj) === '[object Object]'
}

export function _sleep(time = 0) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true)
    }, time)
  })
}

export function group_list_by_count(items: any[], group_count: number) {
  const result = []
  const len = items.length
  for (let i = 0; i < len; i += group_count) {
    result.push(items.slice(i, i + group_count))
  }
  return result
}

export function format_url_params(_params?: Record<string, string>) {
  if (_params) {
    const url_params = new URLSearchParams()

    Object.keys(_params).forEach((key) => {
      url_params.append(key, _params[key])
    })

    return url_params.toString()
  }

  return ''
}

function gcd(a: number, b: number) {
  while (b !== 0) {
    const temp = b
    b = a % b
    a = temp
  }
  return a
}

export const is_support_aspect_radio = (function () {
  if (typeof CSS !== 'undefined' && CSS.supports) {
    return CSS.supports('aspect-ratio', '16 / 9')
  }
  return false
})()

export function get_aspect_radio(aspect_string = '16X9') {
  try {
    const aspect_radio = aspect_string.split('X')
    const [width, height] = aspect_radio.map(item => Number(item))

    if (width && height) {
      const _gcd = gcd(width, height)
      return `${width / _gcd} / ${height / _gcd}`
    }
    return '16 / 9'
  }
  catch (error) {
    return '16 / 9'
  }
}

export function timeToDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60

  const formattedMinutes = minutes.toString().padStart(2, '0')
  const formattedSeconds = secs.toString().padStart(2, '0')

  return hours > 0 ? `${hours}:${formattedMinutes}:${formattedSeconds}` : `${formattedMinutes}:${formattedSeconds}`
}

export const extend = Object.assign

export function get_display_style(show_style: number, default_style = '') {
  let style_class = default_style
  switch (show_style) {
    case 0:
      style_class = 'dx-grid-1'
      break
    case 1:
      style_class = 'dx-grid-2'
      break
    case 2:
      style_class = 'dx-grid-3'
      break

    default:
      break
  }

  return style_class
}

export function navigate(index: keyof typeof NAVIGATION_MAP, fallback?: string) {
  return NAVIGATION_MAP[index] || fallback
}

export function isPWA() {
  return (window.navigator as any).standalone || window.matchMedia('(display-mode: standalone)').matches
}

export function getUrlParams(key: string) {
  const currentUrl = window.location.href
  const url = new URL(currentUrl)
  const search_string = url.search || currentUrl.split('?')[1]
  const searchParams = new URLSearchParams(search_string)
  const _p = searchParams.get(key)
  return _p
}
