/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-08-26 21:04:19
 * @Description: 解密worker
 */
import { createDecryWorker } from '@utils/helper'

export default defineNuxtPlugin(() => {
  const { $GlobalObject } = useNuxtApp()
  const worker = createDecryWorker()

  const fetch_from_worker = <T>(src: string, options?: { type?: string, responseType?: string }): Promise<T> => {
    return new Promise((resolve, reject) => {
      $GlobalObject._IMAGE_DECRY_SCHEDULER[src] = {
        resolve,
        reject,
      }
      worker.postMessage({
        data: src,
        key: src,
        type: 'image',
        responseType: 'url',
        ...(options || {}),
      })
    })
  }
  worker.addEventListener('message', (e) => {
    const { result, key, error } = e.data

    const { resolve, reject } = $GlobalObject._IMAGE_DECRY_SCHEDULER[key]
    if (resolve) {
      if (error) {
        reject?.(error)
      }
      else {
        resolve(result)
      }
      Reflect.deleteProperty($GlobalObject._IMAGE_DECRY_SCHEDULER, key)
    }
  })
  return {
    provide: {
      Worker: worker,
      fetch_from_worker,
    },
  }
})
