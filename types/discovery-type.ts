import type { VideoItem } from '~/types'

export interface DiscoveryItem {
  id: number
  title: string
  type: number
  type_str: string
  values: VideoItem[]
  content_type: number
  content_type_str: string
  refreshing: boolean
}
