import _Store from '@store'

type Store = ReturnType<typeof _Store>
export interface AppStore extends Store {
  $reset: () => void
}

export interface GlobalObject {
  _CACHE_IMAGES_MAPS: Record<
    string,
    {
      url: string
      status: 0 | 1 | 2
      pending: Array<(_url: string) => void>
    }
  >
  _IMAGE_PREVIEW_GROUPS: Map<number | string, Array<string>>
  _IMAGE_DECRY_SCHEDULER: Record<
    string,
    {
      resolve?: (_url: any) => void
      reject?: (e: any) => void
    }
  >
  _BASE_URL: string
}

export interface NuxtApp {
  $GlobalObject: GlobalObject

  $Store: AppStore
}
