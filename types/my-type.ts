export interface PromotionIncomeItem {
  nickname: string
  create_str: string
  amount: string
}

export interface IncomeType {
  can_withdraw: string
  is_fee: number
  rate: number
  rule: string
  today_tui_coins: number
  total_tui_coins: string
  tui_coins: string
}

export interface NoticeItem {
  content: string
  count: number
  date: string
  icon: string
  title: string
  type: number
}

export interface TicketItem {
  name: string
  expired_str: string
  status: number
  status_str: string
}
export interface FeedbackTypeRes {
  last_ix: string
  list: FeedbackType[]
}

export interface FeedbackType {
  id: number
  name: string
}

export interface CreatorPreCheckItem {
  icon: string
  reached: number
  reached_str: string
  sub_title: string
  title: string
}

export interface CreatorConfig {
  has_reached: number
  rules: CreatorPreCheckItem[]
}
