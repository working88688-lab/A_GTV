/**
 * desc: 本地缓存工具类
 * date: 2024.04.30
 */

class LocalStorage {
  // 初始化
  constructor() {}

  set(key: string, value: any) {
    window.localStorage.setItem(key, JSON.stringify(value))
  }

  get(key: string, defaultValue = null) {
    const json = window.localStorage.getItem(key)
    if (!json) {
      return defaultValue
    }

    try {
      return JSON.parse(json)
    } catch (e) {
      return defaultValue
    }
  }

  getMap(key: string, defaultValue = new Map()) {
    const json = window.localStorage.getItem(key)
    if (!json) {
      return defaultValue
    }

    try {
      return new Map(JSON.parse(json).map(([mk, mo]: [key: string, value: unknown]) => [mk, mo]))
    } catch (e) {
      return defaultValue
    }
  }

  match(prefix = '') {
    const data = Object.keys(localStorage).reduce(
      (e, key) => {
        if (key.startsWith(prefix)) {
          const u = key.replace(prefix, '')
          if ('' == u) {
            return Object.fromEntries(this.get(key))
          } else {
            e[u] = Object.fromEntries(this.get(key))
          }
        }
        return e
      },
      {} as unknown as Record<string, unknown>
    )
    return data
  }

  del(key: string) {
    window.localStorage.removeItem(key)
  }

  clear(prefix = '') {
    const data = Object.keys(localStorage).reduce((e, key) => {
      if (key && prefix && key.startsWith(prefix)) {
        this.del(key)
      }
      return e
    }, {})
    return data
  }
}

export default defineNuxtPlugin(() => {
  const localStorage = new LocalStorage()

  return {
    provide: {
      LocalStorage: localStorage
    }
  }
})
