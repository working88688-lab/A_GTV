import type { UserInfo } from '~/types'

export interface CategoryItem {
  id: number
  child: CategoryItem[]
  name: string
  sort_num: number
  status: number
  _creators: UserInfo[]
}
