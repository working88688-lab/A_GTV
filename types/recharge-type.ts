export interface PayWay {
  gift: number
  icon: string
  name: string
  old_way: string
  tip: string
  way: string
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
  }>
  ways: Array<PayWay>
  img: string
  need_coins: number
}

export interface RechargeItem {
  order_id: string
  payway_text: string
  status_text: string
  pay_amount: string
  amount: number
  created_at: string
  descp: string
}

export interface Consumption {
  id: number
  memo: string
  created_at: string
  coins: number
}
