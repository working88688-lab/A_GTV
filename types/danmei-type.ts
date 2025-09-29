export interface DanMeiCatItem {
  label: string,
  value?: string,
  type: string
}

export interface DanMeiItem {
  id: number,
  uid: number,
  is_top: number | boolean,
  title: string,
  desp?: string,
  image: string,
  video_count: number,
  like_count: number,
  play_count: number,
  status: number,
  year: string,
  area: string,
  type: string,
  tags: string,
  date_at: string,
  is_hide: number | boolean,
  deny_str?: string,
  image_url: string,
  mv_id_ary: number[],
  is_like: number | boolean,
  number: number,
  is_hide_str: string,
  tags_ary: any[],
  tip: string,
  status_str: string,
  user: any | object
  cover_thumb_url: string
  coins: number
}

export interface DanMeiListItem {
  type: string,
  name: string,
  subName?: string,
  icon?: string,
  desc?: string,
  item: DanMeiItem[],
  cover_url?: string
}
