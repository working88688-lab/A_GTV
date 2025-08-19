<script setup lang="ts">
import type { AxiosCustomRequestConfig } from '@types'

const props = withDefaults(
  defineProps<{
    id?: any
    like?: boolean
    likes?: number
    api: any
    params?: any
    size?: number | string
    align?: 'column' | 'row'
    useToast?: boolean
    icon?: string
    activeIcon?: string
    cache?: any
    idKey?: string
    axiosConfig?: AxiosCustomRequestConfig
    showCount?: boolean
    color?: string
    activeColor?: string
    withType?: boolean
  }>(),
  {
    id: undefined,
    like: undefined,
    likes: undefined,
    api: undefined,
    params: () => ({}),
    size: 0.5,
    align: 'column',
    useToast: false,
    icon: 'good-job-o',
    activeIcon: 'good-job',
    idKey: 'id',
    showCount: true,
    activeColor: 'var(--dx-primary-color)',
  },
)

const emit = defineEmits<{
  success: [e: any]
}>()

const slots = defineSlots<{
  default: (props: { likes: number, isLike?: boolean }) => any
  icon: (props: { isLike?: boolean }) => any
}>()

const [name, bem] = createNamespace('like')

const __ = useNuxtApp()

const isLike = ref(props.like)
const localLikes = ref(props.likes || 0)

const _api
  = typeof props.api === 'string'
    ? (__.$Api.createApi({ url: props.api, method: 'post', axiosConfig: props.axiosConfig }) as unknown as ApiLike)
    : props.api

const fontSize = computed(() => {
  return typeof props.size === 'number' ? `${props.size}rem` : props.size
})

async function onLike(_data: any) {
  const params = {
    ...props.params,
    [props.idKey]: props.id,
  }

  if (props.withType) {
    params.type = isLike.value ? 'unset' : 'set'
  }
  const res = await _api(params) as any

  isLike.value = !isLike.value
  localLikes.value = isLike.value ? localLikes.value + 1 : localLikes.value - 1

  emit('success', {
    isLike: isLike.value,
  })
  __.$Emitter.emit('cache', {
    module: 'like',
    data: {
      id: props.id,
      is_follow: +isLike.value,
      like_num: localLikes.value,
    },
    cache: props.cache,
  })

  if (props?.useToast) {
    __.$Toast(res?.msg || res.data?.msg || res.data?.message)
  }
}
watchEffect(() => {
  isLike.value = props.like
  localLikes.value = props.likes || 0
})

defineExpose({
  onLike,
})
</script>

<template>
  <div :class="[name, bem(align)]" @click.stop.prevent="onLike">
    <slot name="icon" :is-like="isLike">
      <van-icon
        class="dx-like--icon"
        :size="fontSize"
        :color="isLike ? props.activeColor : props.color"
        :class="[bem({ icon: true })]"
        :name="isLike ? props.activeIcon : props.icon"
      />
    </slot>
    <slot :likes="localLikes" :is-like="isLike">
      <span v-if="showCount">{{ $Utils.formatNumber(localLikes) }}</span>
    </slot>
  </div>
</template>

<style lang="postcss" scoped>
.dx-like {
  &--icon {
    object-fit: contain;
  }
  display: flex;
  flex-direction: v-bind(align);
  /* justify-content: center; */
  align-items: center;
  font-size: 12px;
  &__row {
    .dx-like--icon {
      margin-right: 4px;
    }
  }
  &__column {
    .dx-like--icon {
      margin-bottom: 2px;
    }
  }
}
</style>
