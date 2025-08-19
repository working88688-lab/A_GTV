<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    uid?: number | string
    attention?: number | boolean
    api?: any
    params?: any
    symbol?: string
    useToast?: boolean
  }>(),
  {
    uid: undefined,
    attention: undefined,
    api: undefined,
    params: undefined,
    symbol: undefined,
    useToast: false,
  },
)

const emit = defineEmits<{
  success: [
    e: {
      uuid?: string | number
      is_attention: number | boolean
    },
  ]
}>()
const slots = defineSlots<{
  default: (props: { text: string, follow?: number | boolean }) => any
}>()
const [name, bem] = createNamespace('follow')

const __ = useNuxtApp()
const follow = ref(props.attention)
const text = computed(() => {
  return follow.value ? '已关注' : `${props.symbol || ''}关注`
})

const classs = computed(() => {
  return [bem({ followed: follow.value })]
})
const _api = props.api || __.$Api.User.updateFollow
const params = props.params || {
  follow_uuid: props.uid,
  uuid: __.$Store.user.u.uuid,
}

async function onFollow(_data: any) {
  const { data } = await _api(params)

  follow.value = !follow.value

  if (props?.useToast ?? true) {
    __.$Toast(data?.msg || data?.message)
  }
  __.$Emitter.emit('cache', {
    type: 'follow',
    data: {
      uuid: props.uid,
      is_attention: +follow.value,
    },
  })
  emit('success', {
    uuid: props.uid,
    is_attention: +follow.value,
  })
}
watchEffect(() => {
  follow.value = props.attention
})
</script>

<template>
  <div v-if="props.uid" :class="classs" @click.stop.prevent="onFollow">
    <slot :text="text" :follow="follow">
      {{ text }}
    </slot>
  </div>
</template>

<style lang="postcss">
.dx-follow {
  color: #fff;
  .van-button {
    background-color: var(--van-primary-color);
    border: var(--van-primary-color);
  }
  &--followed {
    .van-button {
      background-color: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.1);
    }
  }

}
</style>
