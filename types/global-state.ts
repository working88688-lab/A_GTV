import type { AdItem, ResourceVipTips } from '~/types'

export interface SortType {
  name: string
  sort: string
}
export interface STabItem {
  name: string
  value: string
  default?: boolean
}

export interface SortTab {
  name?: string
  title?: string
  default?: boolean
  sort?: string
}

export interface ExternalApp {
  id: number
  img_url: string
  link_url: string
  title: string
}

export interface labelItem {
  id: number
  title: string
}

export interface GlobalState {
  configOld?: {
    apps: ExternalApp[]

    notice?: {
      content: string
      img_url: string
      title: string
    }
    config: {
      official_group: Array<any>
      agent_url: string
    }
    activity_thumb?: string
    activity_url?: string
    uid?: number
    share_url?: string
    isBindMobile?: string
    index_ads_thumb?: string
    index_ads_url?: string
    tg?: string
    pop_ads?: Array<AdItem>
    ads: {
      img_url: string
      img_url_full: string
      url: string
      id: number
    }
    pop_conf: ResourceVipTips
    tag_list_filter_conf: Array<{
      name: string
      filed: string
      conf: Array<{
        name: string
        value: string
      }>
    }>

    com_sort_tab: SortType[]

    porn_sort_tab: SortType[]

    cartoon_tab: SortType[]

    picture_sort_tab: SortType[]

    post_sort_tab: SortType[]
    aw_sort_tab: SortType[]

    vlog_nav: STabItem[]

    vlog_nav_find_tag: STabItem[]

    plaza: Array<{
      name: string
      type: string
      p_type: number
    }>

    gf_email: string

    gf_email_tips: string

    official_url: string

    chat_contact: Array<{
      name: string
      des: string
      url: string
      icon: string
    }>

    rule: string

    upload_protocol: string

    versionMsg: {
      apk: string
    }
    r2Key: string
    r2URL: string
    r2CompleteURL: string
    seo_desc: string
    seo_key: string
    pwa_download_url: string
    ad_version: '0' | '1'
  }
  affCode: string
  hasShowHomeNotice: boolean
  navbarTitle?: string

  rootFontSize: number

  config: {
    maintain_tips?: string
    activity_thumb?: string
    activity_url?: string
    uid?: number
    share_url?: string
    isBindMobile?: string
    index_ads_thumb?: string
    index_ads_url?: string
    tg?: string
    can_aw?: 0 | 1
    can_aw_tips?: string
    pop_ads_v2?: Array<AdItem>

    mv_find_tab: SortType[]
    mv_nag_tab: SortType[]
    mv_original_tab: SortType[]
    post_tab: SortType[]
    cartoon_tab: SortType[]
    github_url: string
    ai_tab: any[]

    rank_by_conf: any[]
    rank_time_conf: any[]
    seed_tab: SortType[]
    mv_vip_tab: SortType[]
    r2Key: string
    r2URL: string
    r2CompleteURL: string
    seo_description: string
    seo_title: string
    seo_keywords: string
    pwa_download_url: string
    pwa_apk: string
    pop_ads: AdItem[]
    vip_level: VipLevelItem[]
    img_app_cn: string
    maintain_switch: string
    apps?: any[]
    click_app_id?: string
    click_transit_path: string
    bury_point?: any
  }
}

export interface VipLevelItem {
  level: number
  title: string
}
