export interface PayWay {
  gift: number
  icon: string
  name: string
  old_way: string
  tip: string
  way: string
  type: string
}

export interface VipItem {
  id: number
  coins: number
  pname: string
  promo_price: number
  price: number
  description: string
  corner_tip: string
  sname: string
  free_coins: number
  right: Array<{
    id: number
    desc: string
    img: string
    name: string
    img_url: string
  }>
  ways: Array<PayWay>
  img: string
  need_coins: number
  p: number
  op: number
  pw_new: Array<PayWay>
  pt: string
  valid_date: string
}

export interface RechargeItem {
  amount: number
  description: string
  id: number
  pname: string
  pw: string
  pw_text: string
  status: string
  updated_at: string
  // TODO 旧类型
  status_text: string
  order_id: string
  pay_amount: string
  created_at: string
  descp: string
}

export interface Consumption {
  id: number
  memo: string
  created_at: string
  coins: number
}
