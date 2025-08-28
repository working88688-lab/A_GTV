<script setup lang="ts">
import type { MyInfo, UserInfo } from '~/types'

const props = withDefaults(
  defineProps<{
    item: MyInfo | UserInfo
    avatarClass?: string
    iconClass?: string
    boxClass?: string
    size?: number
    border?: boolean
    isLink?: boolean
    creator?: boolean
    avatarKey?: string
  }>(),
  {
    size: 1, // rem
    boxClass: '',
    avatarClass: '',
    iconClass: '',
    border: false,
    isLink: true,
    item: () => ({}) as unknown as MyInfo,
    creator: true,
    avatarKey: 'avatar_url',
  },
)

const [name, bem] = createNamespace('avatar')
const __ = useNuxtApp()

const wraperclasss = computed(() => {
  return [
    name,
    bem('container'),
    props.boxClass,
    {
      'van-haptics-feedback': props.isLink,
    },
  ]
})
const imageWraperclassd = computed(() => {
  return [bem('image', { border: props.border }), props.avatarClass]
})

const creatorclasss = computed(() => {
  return [bem('creator'), props.iconClass]
})

function toUserPage(e: Event) {
  if (props.isLink && props.item.uuid && props.item.uuid !== __.$Store.user.u.uuid) {
    e.stopPropagation()
    e.preventDefault()
    __.$NavigateTo(`/user?uuid=${props.item.uuid}`)
  }
}
</script>

<template>
  <div
    :style="{
      width: `${size}rem`,
      height: `${size}rem`,
    }"
    :class="wraperclasss"
    @click="toUserPage"
  >
    <div :class="imageWraperclassd">
      <dx-image :src="item[props.avatarKey]" />
    </div>

    <img
      v-if="props.item.auth_status && creator"
      :style="{
        width: `${size * 0.4}rem`,
        height: `${size * 0.4}rem`,
      }"
      :class="creatorclasss"
      src="~/assets/images/creator.png"
    >

    <slot />
  </div>
</template>

<style lang="postcss">
.dx-avatar {
  position: relative;
  &__image {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    background: rgb(77, 77, 77);
    display: flex;
    justify-content: center;
    align-items: center;
    &--border {
      border: 2px solid #cbcbcb;
    }
    img {
      object-fit: cover;
      &.is-error {
        object-fit: contain;
        width: 60%;
      }
    }
  }
  &__creator {
    position: absolute;
    bottom: 0;
    right: 0;
    z-index: 2;
  }
}
</style>
