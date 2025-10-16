<script lang="tsx">
import type { PropType } from 'vue'
import type { SeedItem } from '~/types'
import DxImage from '@components/display/dx-image.vue'
import XgPlayer from '@components/media/xg-player.vue'
import startPlay from '~/assets/images/startPlay.png'

export default defineComponent({
  props: {
    images: {
      type: Array as PropType<SeedItem[]>,
      default: () => [],
    },
    videos: {
      type: Array as PropType<SeedItem[]>,
      default: () => [],
    },
    num: {
      type: Number,
      default: 0,
    },
    showMask: {
      type: Boolean,
      default: false,
    },
    inDetail: {
      type: Boolean,
      default: false
    },
    maskType: {
      type: Number,
      default: 1,
    },
  },
  emits: ['preview'],
  setup(props, { slots, emit }) {
    const render_content = () => {
      return (
        <div class="grid grid-cols-1 gap-1">
          {/* 图片 */}
          {props.images.map((item, index) => {
            // @ts-ignore
            return <DxImage onClick={() => emit('preview', index)} src={item.media_url_full}></DxImage>
          })}
          {/* 视频 */}
          {props.videos.map((item) => {
            return <XgPlayer class="auto-size" src={item.media_url_full} autoplay={false} poster={item?.cover_url_full || item.cover}></XgPlayer>
          })}
        </div>
      )
    }
    const extraNum = props.num - 2
    const medias = props.images.length + props.videos.length

    const render_extra = (extra_num = 0) => {
      return extra_num
        ? (
            <div class="flex-center translate-50 absolute left-1/2 top-1/2 z-10 text-xl">
              +
              {extra_num}
            </div>
          )
        : null
    }

    const renderMain = () => {
      if (medias === 0) {
        return null
      }
      if (medias === 1) {
        if (props.images.length) {
          return (
            <div class="relative w-full">
              <DxImage class="rounded-sm" src={props.images?.[0]?.media_url_full}></DxImage>
              {slots.cover?.()}
            </div>
          )
        }
        return (
          <div class="relative w-full">
            <DxImage class="rounded-sm" src={props.videos[0]?.cover_url_full || props.videos[0].cover}></DxImage>
            <img class="translate-50 absolute left-1/2 top-1/2 z-10 !h-4.5 !w-4.5" src={startPlay} alt="" />
            {slots.cover?.()}
          </div>
        )
      }

      if (medias === 2) {
        return (
          <div class="relative mr-[6px] flex-1">
            <DxImage class="rounded-sm" src={props.images?.[0]?.media_url_full}></DxImage>
            {slots.cover?.()}
          </div>
        )
      }

      return (
        <div class="relative mr-[6px] w-[253px]">
          <DxImage class="rounded-sm" src={props.images?.[0]?.media_url_full}></DxImage>
          {slots.cover?.()}
        </div>
      )
    }

    const renderRight = () => {
      if (medias === 0 || medias === 1) {
        return null
      }
      if (medias === 2) {
        if (props.videos.length) {
          return (
            <div class="dx-mask flex-1 rounded-sm">
              <DxImage class="rounded-sm" src={props.videos[0]?.cover_url_full || props.videos[0].cover}></DxImage>
              <img class="translate-50 absolute left-1/2 top-1/2 z-10 !h-4.5 !w-4.5" src={startPlay} alt="" />
            </div>
          )
        }
        return (
          <div class="relative flex-1">
            <DxImage class="rounded-sm" src={props.images?.[1]?.media_url_full}></DxImage>
          </div>
        )
      }

      if (props.videos.length) {
        return (
          <div class="w-[90px] flex-shrink-0">
            <div class={{
              'mb-[6px] h-[90px]': true,
              'dx-mask': extraNum,
            }}
            >
              <DxImage class="rounded-sm" src={props.images[1].media_url_full}></DxImage>
              {render_extra(extraNum)}
            </div>
            <div class="dx-mask h-[90px] rounded-sm">
              <DxImage class="rounded-sm" src={props.videos[0]?.cover_url_full || props.videos[0].cover}></DxImage>
              <img class="translate-50 absolute left-1/2 top-1/2 z-10 !h-4.5 !w-4.5" src={startPlay} alt="" />
            </div>
          </div>
        )
      }
      const showExtra = extraNum - 1 > 0
      return (
        <div class="w-[90px] flex-shrink-0">
          <div class="mb-[6px] h-[90px]">
            <DxImage class="rounded-sm" src={props.images[1].media_url_full}></DxImage>
          </div>
          <div class={{
            'mb-[6px] h-[90px]': true,
            'dx-mask': showExtra,
          }}
          >
            <DxImage class="rounded-sm" src={props.images[2].media_url_full}></DxImage>
            {render_extra(extraNum - 1)}
          </div>
        </div>
      )
    }

    const renderMiddle = () => {
       if (medias === 0) {
        return null
      }
      if (medias === 1) {
        return (
          <div class="relative w-full">
            <DxImage class="rounded-sm" src={props.images?.[0]?.media_url_full || props.videos[0]?.cover_url_full || props.videos[0].cover}></DxImage>
            {slots.cover?.()}
            {slots.pay?.()}
          </div>
        )
      }

      if (props.images.length >= 2) {
        return (
          <div class="grid grid-cols-1 gap-1">
            <DxImage class="rounded-sm" src={props.images?.[0]?.media_url_full}></DxImage>
            <div class="relative">
              <DxImage class="rounded-sm" src={props.images?.[1]?.media_url_full}></DxImage>
              {slots.pay?.()}
            </div>
          </div>
        )
      }
      if (props.images.length === 1) {
        return (
          <div class="grid grid-cols-1 gap-1">
            <DxImage class="rounded-sm" src={props.images?.[0]?.media_url_full}></DxImage>
            <div class="relative">
              <DxImage class="rounded-sm" src={props.videos[0]?.cover_url_full || props.videos[0].cover}></DxImage>
              {slots.pay?.()}
            </div>
          </div>
        )
      }
      return (
        <div class="grid grid-cols-1 gap-1">
          <DxImage class="rounded-sm" src={props.videos[0]?.cover_url_full || props.videos[0].cover}></DxImage>
          <div class="relative">
            <DxImage class="rounded-sm" src={props.videos[1]?.cover_url_full || props.videos[1].cover}></DxImage>
            {slots.pay?.()}
          </div>
        </div>
      )
    }
    
    const render_detail_preview_main = () => {
      if (props.images.length) {
        return (
          <div class="relative w-full">
            <DxImage class="rounded-sm" src={props.images?.[0]?.media_url_full}></DxImage>
            {slots.cover?.()}
          </div>
        )
      }
      return (
        <div class="relative w-full">
          <DxImage class="rounded-sm" src={props.videos[0]?.cover_url_full||props.videos[0].cover}></DxImage>
          <img class="translate-50 absolute left-1/2 top-1/2 z-10 !h-4.5 !w-4.5" src={startPlay} alt="" />
          {slots.cover?.()}
        </div>
      )
    }
    
    const render_preview = () => {
      return medias && props.maskType === 1
        ? (
            <div class={{
              'flex overflow-hidden': true,
              'h-[186px]': medias > 2 || medias === 1,
              'h-[163px] w-full': medias === 2,
              'w-full h-[160px]': medias === 1,
            }}
            >
              {
                renderMain()
              }

              {
                renderRight()
              }

            </div>
          )
        : medias && props.maskType === 2
        ? (
          <div>{ renderMiddle() }</div>
        )
        : null
    }
    return () => (props.showMask ? render_preview() : render_content())
  },
})
</script>
