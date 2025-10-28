<script setup lang="ts">
import type { AxiosCustomRequestConfig } from '@types'

import { onClickOutside } from '@vueuse/core'

const props = withDefaults(
  defineProps<{
    api?: any
    replyApi?: any
    params?: any
    placeholder?: string
    fixed?: boolean
    autoFocus?: boolean
    contentKey?: string
    axiosConfig?: AxiosCustomRequestConfig
    userKey?: string
    needVip?: boolean
  }>(),
  {
    fixed: true,
    autoFocus: true,
    contentKey: 'content',
    userKey: 'user',
    needVip: false,
  },
)

const emit = defineEmits<{
  close: []
  submit: []
  success: []
}>()

const model = defineModel<string>()
const reply = defineModel<any>('reply')
const { u: user } = storeToRefs(useUserStore())

const _placeholder = computed(() => {
  return props.placeholder
    ? props.placeholder
    : reply.value?.[props.userKey]
      ? `回复：${reply.value?.[props.userKey]?.nickname}`
      : '我来抢楼'
})

const __ = useNuxtApp()
const [, bem] = createNamespace('comment-input')
const inputRef = ref()
const containerRef = ref()
const isFocus = ref(false)

const { value: vip, open: shareVip, close: closeVip } = useBoolean()

const api
  = typeof props.api === 'string'
    ? __.$Api.createApi({ url: props.api, method: 'post', axiosConfig: {
        showSuccess: true,
        ...(props.axiosConfig || {}),
      } })
    : props.api

const replyApi = typeof props.replyApi === 'string'
  ? __.$Api.createApi({ url: props.replyApi, method: 'post', axiosConfig: {
      showSuccess: true,
      ...(props.axiosConfig || {}),
    } })
  : props.replyApi

async function onSubmit() {
  if (props.needVip && !user.value.is_vip) {
    return shareVip()
  }
  try {
    const _api = (reply.value?.[props.userKey] && replyApi) ? replyApi : api

    if (api) {
      if (!model.value) {
        return __.$Toast('请输入评论内容～')
      }

      _api({
        [props.contentKey]: model.value,
        ...props.params,
      })
        .then(() => {
          model.value = ''
          emit('success')
        })
    }
    else {
      emit('submit')
    }

    nextTick(() => {
      close()
    })
  }
  catch (error) {
    console.log('error: ', error)
  }
}

const classNames = computed(() => {
  return [
    bem({
      fixed: props.fixed,
    }),
  ]
})

onClickOutside(containerRef, (e) => {
  close()
})

function close() {
  emit('close')
  reply.value = {}
}

function onFocus() {
  nextTick(() => {
    isFocus.value = true
    setTimeout(() => {
      inputRef.value?.scrollIntoView()
      inputRef.value?.scrollIntoViewIfNeeded()
    }, 300)
  })
}

function onBlur() {
  isFocus.value = false
}

function focus() {
  inputRef.value?.focus()
}

defineExpose({
  focus,
})
</script>

<template>
  <div ref="containerRef" class="comment-input-container" :class="classNames">
    <div class="flex-center h-full px-2.2 py-[17px] gap-1">
      <slot name="left" />

      <div class="input-box">
        <input
          ref="inputRef"
          v-model="model"
          class="pl-0.5"
          type="text"
          :placeholder="_placeholder"
          @focus="onFocus"
          @blur="onBlur"
        >
      </div>

      <slot name="right" />
      <div class="flex-center send-box" @click="onSubmit">
        <nuxt-icon class="text-3xl" name="send" />
      </div>
    </div>
    <!-- <div class="van-safe-area-bottom" /> -->
  </div>

  <!-- to Vip -->
  <dx-to-vip v-model:show="vip" />
</template>

<style lang="postcss" scoped>
.comment-input-container {
  background-color: #000;

  &--fixed {
    position: fixed;
    bottom: 0;
    right: 0;
    left: 0;
    top: 0;
    z-index: 99;
    display: flex;
    flex-direction: column;
  }
}
.input-box {
  display: flex;
  align-items: center;
  flex: 1;
  height: 100%;
  padding-left: 15.5px;
  border-radius: 32px;
  background-color: #131623;
  img {
    width: 0.25rem;
    height: auto;
    margin-right: 10px;
  }

  input {
    border: none;
    flex: 1;
    background-color: transparent;
    font-size: 12px;
    /* color: #333; */
  }

  input::placeholder {
    color: var(--dx-base3-color);
  }
}

.send-box {
  width: 36px;
  height: 36px;
  border-radius: 32px;
  background-image: linear-gradient(to bottom, #36f, #4e3af9);
}
</style>
