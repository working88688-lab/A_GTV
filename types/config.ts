import type { DFetchListOption } from '@types'

export interface PageModuleConfig {
  config: (_params?: any) => DFetchListOption
  key?: () => string
  className: string
  component: Component
  props?: Record<string, any>
  sortKey?: string
  follow_api?: string
}
