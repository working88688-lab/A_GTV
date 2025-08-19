export type Mod = string | { [key: string]: any }
export type Mods = Mod | Mod[]

function genBem(name: string, mods?: Mods): string {
  if (!mods) {
    return ''
  }

  if (typeof mods === 'string') {
    return ` ${name}--${mods}`
  }

  if (Array.isArray(mods)) {
    return (mods as Mod[]).reduce<string>((ret, item) => ret + genBem(name, item), '')
  }

  return Object.keys(mods).reduce((ret, key) => ret + (mods[key] ? genBem(name, key) : ''), '')
}

/**
 * bem helper
 * b() // 'button'
 * b('text') // 'button__text'
 * b({ disabled }) // 'button button--disabled'
 * b('text', { disabled }) // 'button__text button__text--disabled'
 * b(['disabled', 'primary']) // 'button button--disabled button--primary'
 */

export function createBEM(name: string) {
  return (el?: Mods, mods?: Mods): Mods => {
    if (el && typeof el !== 'string') {
      mods = el
      el = ''
    }

    el = el ? `${name}__${el}` : name

    return `${el}${genBem(el, mods)}`
  }
}

export type BEM = ReturnType<typeof createBEM>
/**
 * @description: 组件bem className处理
 * @param {string} name 组件名
 * @return {string} 'dx-className dx-className__append dx-className--modify'
 */
export function createNamespace(name: string) {
  const prefixedName = `dx-${name}`
  return [prefixedName, createBEM(prefixedName)] as const
}

/**
 * @description: 单例工厂
 * @param {Class} className 实例
 * @return {Class} proxy 实例
 */
export function createSingletonProxy<T extends new (...args: any) => any>(className: T) {
  let instance: InstanceType<T> | null = null

  return new Proxy(className, {
    construct(target, args) {
      class ProxyClass {
        constructor() {
          if (instance === null) {
            instance = new target(...args)
            Object.defineProperty(target, '_destory', {
              get() {
                return () => {
                  instance = null
                }
              }
            })
          }
          // @ts-ignore
          return instance
        }
      }

      return new ProxyClass()
    }
  })
}

/**
 * @description:  创建一个轮询任务，直到任务返回的值不等于当前值
 * @param {value} 当前值
 * @param {polling} 轮询的异步任务
 * @param {{ interval, num }} 轮询的间隔，以及最多轮询次数
 * @return {fn}  停止轮询
 */
export function create_polling_task<T>(
  value: T,
  polling: (...args: any[]) => Promise<T>,
  ended: (...args: any[]) => void,
  config: { interval: number; num: number } = { interval: 2000, num: 5 }
) {
  let poll_num = 0
  let timer: any
  const _polling = () => {
    if (poll_num >= config.num) {
      ended()
      return stop_polling()
    }
    timer = setTimeout(async () => {
      try {
        const res = await polling()
        poll_num++
        if (res === value) {
          _polling()
        } else {
          ended()
          stop_polling()
        }
      } catch (error) {
        stop_polling()
      }
    }, config.interval)
  }

  const stop_polling = () => {
    clearTimeout(timer)
    timer = null
  }
  _polling()

  return stop_polling
}
