export function useImageCrypto() {
  const { $GlobalObject, $fetch_from_worker } = useNuxtApp()
  const isDecrypting = ref(true)
  const cryptoImage = (url: string, responseType = 'url'): Promise<string | Blob> => {
    return new Promise((resolve, reject) => {
      if (url) {
        // 缓存取图
        const CACHE_IMG = $GlobalObject._CACHE_IMAGES_MAPS?.[url]

        if (CACHE_IMG) {
          const { status } = CACHE_IMG
          if (status === 1) {
            // @ts-ignore
            return resolve(responseType === 'url' ? CACHE_IMG.url : CACHE_IMG.file)
          }
          else if (status === 2) {
            return reject(new Error(`图片获取失败:${url}`))
          }
          else {
            CACHE_IMG.pending.push(resolve)
          }
        }
        else {
          // @ts-ignore
          $GlobalObject._CACHE_IMAGES_MAPS[url] = {
            pending: [],
          }
        }

        setTimeout(() => {
          // @ts-ignore
          if ($GlobalObject._CACHE_IMAGES_MAPS[url].status >= 0) {
            return
          }
          $GlobalObject._CACHE_IMAGES_MAPS[url].status = 0

          $fetch_from_worker<{ url: string, file: Blob }>(url, { responseType })
            .then((imageData) => {
              const localImage = imageData.url

              $GlobalObject._CACHE_IMAGES_MAPS[url] = {
                ...$GlobalObject._CACHE_IMAGES_MAPS[url],
                status: 1,
                ...imageData,
              }

              $GlobalObject._CACHE_IMAGES_MAPS[url].pending.forEach((callback) => {
                callback(localImage)
              })
              Reflect.deleteProperty($GlobalObject._CACHE_IMAGES_MAPS[url], 'pending')
              // 图片加载

              resolve(responseType === 'url' ? localImage : imageData.file)
            })

            // 5. 异常处理
            .catch((err) => {
              resolve('')
              $GlobalObject._CACHE_IMAGES_MAPS[url].status = 2
              Reflect.deleteProperty($GlobalObject._CACHE_IMAGES_MAPS[url], 'pending')
              console.warn('图片获取失败:', err)
            })
            .finally(() => {
              isDecrypting.value = false
            })
        }, 0)
      }
      else {
        resolve('')
        isDecrypting.value = false
      }
    })
  }

  return {
    cryptoImage,
    isDecrypting,
  }
}

export function useTextCrypto() {
  const { $GlobalObject, $fetch_from_worker } = useNuxtApp()

  const isDecrypting = ref(true)

  const cryptoText = (url: string): Promise<string> => {
    return new Promise((resolve) => {
      isDecrypting.value = true
      $fetch_from_worker(url, { type: 'text' })
        .then((result) => {
          resolve(result as string)
        })
        .catch((_e) => {
          resolve('')
          Reflect.deleteProperty($GlobalObject._IMAGE_DECRY_SCHEDULER, url)
        })
        .finally(() => {
          isDecrypting.value = false
        })
    })
  }
  return {
    cryptoText,
    isDecrypting,
  }
}
