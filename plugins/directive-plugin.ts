import type { DirectiveBinding } from 'vue'

import loadingPng from '@images/logoBg.png'
/**
 * desc: 指令函数配置
 * date: 2024.04.24
 */
// import loading from '@images/logoBg.png'
import { showImagePreview } from 'vant'

export default defineNuxtPlugin(() => {
  const nuxtApp = useNuxtApp()
  const { vueApp, $GlobalObject, $fetch_from_worker } = nuxtApp

  const errorHandler = (el: HTMLImageElement, imglink: string) => {
    el.classList.remove('loading')
    el.classList.add('is-error')
    el.setAttribute('src', loadingPng)

    $GlobalObject._CACHE_IMAGES_MAPS[imglink].status = 2 // 加载失败
  }
  // 处理预览
  const previewHandler = (el: HTMLImageElement, _img: string, preview: boolean, group?: number | string) => {
    // 图片浏览
    preview
    && el.addEventListener('click', (e) => {
      const images = group ? $GlobalObject._IMAGE_PREVIEW_GROUPS.get(group) || [] : [_img]
      const startPosition = group ? images.indexOf(_img) : 0
      showImagePreview({
        images,
        closeable: true,
        showIndex: !!group,
        loop: false,
        startPosition,
      })
    })
  }

  const groupHandler = (el: HTMLImageElement, _img: string, group?: number | string) => {
    if (group) {
      const index = Number(el.dataset.index)
      const cacheGroup = $GlobalObject._IMAGE_PREVIEW_GROUPS.get(group)
      if (!cacheGroup) {
        const groups = []
        groups[index] = _img
        $GlobalObject._IMAGE_PREVIEW_GROUPS.set(group, groups)
      }
      else {
        cacheGroup[index] = _img
      }
    }
  }
  const decrypted_handler = (el: HTMLImageElement) => {
    el.classList.remove('loading')
    el.dispatchEvent(
      new CustomEvent('decrypted', {
        bubbles: false, // 事件是否应该冒泡
        cancelable: true, // 事件是否可以被取消
      }),
    )
  }
  const cacheHandler = (el: HTMLImageElement, _url: string, preview: boolean, group?: number | string) => {
    el.setAttribute('src', _url)
    el.onload = () => {
      decrypted_handler(el)
    }
    // 分组预览
    groupHandler(el, _url, group)
    // 图片浏览
    previewHandler(el, _url, preview, group)
  }

  const lazyLoad = (el: HTMLImageElement, binding: DirectiveBinding) => {
    if (!binding.value)
      return false

    // 初始参数
    const imglink = binding.value
    const preview = !!el.getAttribute('data-image-preview')
    const noloads = !!el.getAttribute('data-no-loading')
    // 初始加载
    if (!noloads) {
      // el.setAttribute('src', loading)
      el.classList.add('loading')
    }

    // 添加分组
    const group = binding.arg

    // 缓存取图
    const CACHE_IMG = $GlobalObject._CACHE_IMAGES_MAPS?.[imglink]

    if (CACHE_IMG) {
      // status 为1  说明已经解密完成
      const { status } = CACHE_IMG
      if (status === 1) {
        // @ts-ignore
        cacheHandler(el, CACHE_IMG.url, preview, group)
        return false
      }
      else if (status === 2) {
        // 加载失败
        !noloads && errorHandler(el, imglink)
        return false
      }
      else {
        CACHE_IMG.pending.push((url) => {
          cacheHandler(el, url, preview, group)
        })
      }
    }
    else {
      // @ts-ignore
      $GlobalObject._CACHE_IMAGES_MAPS[imglink] = {
        pending: [],
      }
    }

    // 交叉巡查
    new IntersectionObserver((e, o) => {
      if (e.pop()?.isIntersecting) {
        const CACHE = $GlobalObject._CACHE_IMAGES_MAPS?.[imglink]
        // @ts-ignore
        if (CACHE && CACHE.status >= 0) {
          const { status } = CACHE
          if (status === 1) {
            cacheHandler(el, CACHE.url, preview, group)
            el && o.unobserve(el)
            o.disconnect()
            return false
          }
          else if (status === 0) {
            CACHE.pending.push((url) => {
              cacheHandler(el, url, preview, group)
            })
            return false
          }
          else {
            el && o.unobserve(el)
            o.disconnect()
            !noloads && errorHandler(el, imglink)
            return false
          }
        }
        $GlobalObject._CACHE_IMAGES_MAPS[imglink].status = 0

        $fetch_from_worker<{ url: string, file?: Blob }>(imglink)
          // 4. 监听事件
          .then((imageData) => {
            const localImage = imageData.url
            // 分组预览
            groupHandler(el, localImage, group)
            // 图片浏览
            previewHandler(el, localImage, preview, group)

            // 异常处理
            el.addEventListener('error', (e) => {
              !noloads && errorHandler(el, imglink)
            })

            // 添加缓存
            $GlobalObject._CACHE_IMAGES_MAPS[imglink] = {
              ...$GlobalObject._CACHE_IMAGES_MAPS[imglink],
              status: 1,
              url: localImage,
            }

            $GlobalObject._CACHE_IMAGES_MAPS[imglink].pending.forEach((callback) => {
              callback(localImage)
            })
            Reflect.deleteProperty($GlobalObject._CACHE_IMAGES_MAPS[imglink], 'pending')

            el.setAttribute('src', localImage)
            el.onload = () => {
              decrypted_handler(el)
            }
          })

          // 5. 异常处理
          .catch((err) => {
            !noloads && errorHandler(el, imglink)

            console.warn('图片获取失败:', err)
          })
          .finally(() => {
            // 停止触发
            el && o.unobserve(el)
            o.disconnect()
          })
      }
    }).observe(el)
  }

  /**
   * 图片加载(赖加载)
   */
  vueApp.directive('lazyLoad', {
    beforeMount(el, binding) {
      lazyLoad(el, binding)
    },
    updated(el, binding) {
      lazyLoad(el, binding)
    },
    beforeUnmount(el, binding) {
      const group = binding.arg
      if (group) {
        $GlobalObject._IMAGE_PREVIEW_GROUPS.delete(group)
      }
    },
  })

  // txt 文本内容加载
  // vueApp.directive('textLoad', {
  //   mounted(el, binding) {
  //     if (!binding.value) return false
  //     const url = binding.value

  //     $fetch_from_worker<string>(url, { type: 'text' }).then(result => {
  //       el.innerHTML = result
  //     })
  //   }
  // })

  const focus = (el: HTMLInputElement, binding: DirectiveBinding) => {
    nextTick(() => {
      const target = binding.value
      if (target) {
        const inputEl = el.querySelector(target)
        inputEl?.focus()
      }
      else {
        el.focus()
      }
    })
  }
  vueApp.directive('focus', {
    mounted(el, binding) {
      focus(el, binding)
    },
  })
  //
  /**
   * 页面跳转
   */
  const LINK_BIND_HANDLER = Symbol('link__bind__handler')
  const linkBind = (el: any, binding: DirectiveBinding) => {
    const _this = nuxtApp

    if (!binding.value) {
      return
    }
    const handler = (e: Event) => {
      e.stopPropagation()
      _this.$NavigateTo(binding.value)
    }
    el[LINK_BIND_HANDLER] = handler
    el.addEventListener('click', handler)
  }

  vueApp.directive('link', {
    beforeMount(el, binding) {
      linkBind(el, binding)
    },
    updated(el, binding) {
      linkBind(el, binding)
    },
    beforeUnmount(el, binding) {
      el.removeEventListener('click', el[LINK_BIND_HANDLER])
      el.__link__bind = null
    },
  })

  /**
   * 页面跳转
   */
  const AUTH__LINK_BIND_HANDLER = Symbol('auth__link__bind__handler')
  const authLinkBind = (el: any, binding: DirectiveBinding) => {
    const _this = nuxtApp
    if (!binding.value) {
      return
    }
    const handler = (e: Event) => {
      e.stopPropagation()
      const userStore = useUserStore()
      if (!userStore.u.phone) {
        // 未登录
        return _this.$NavigateTo(`/login?redirect=${binding.value}`)
      }
      _this.$NavigateTo(binding.value)
    }
    el[AUTH__LINK_BIND_HANDLER] = handler
    el.addEventListener('click', handler)
  }
  /**
   * 页面跳转、目标页面是否需要登录、未登录跳转登录页面，登录后重定向会目标页面
   */
  vueApp.directive('auth-link', {
    beforeMount(el, binding) {
      authLinkBind(el, binding)
    },
    updated(el, binding) {
      authLinkBind(el, binding)
    },
    beforeUnmount(el) {
      el.removeEventListener('click', el[AUTH__LINK_BIND_HANDLER])
      el.__link__bind = null
    },
  })
})
