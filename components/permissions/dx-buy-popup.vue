<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-10-14 10:47:35
 * @Description: 支付弹框
-->

<script setup lang="ts">
import type { ApiLike, AwResourceType, PayType, ResourceType, Result } from '~/types'

const props = withDefaults(
  defineProps<{
    title?: string
    coins?: number
    successText?: string
    submitText?: string
    showSuccessAlert?: boolean
    successHandler?: (res: Result<any>) => boolean
    api?: ApiLike | string
    params?: Record<string, any>
    type: ResourceType
    payType?: PayType
    freeNum?: number
    isAw?: number
  }>(),
  {
    payType: 1,
    coins: 0,
    showSuccessAlert: true,
    submitText: '立即支付',

    successText: '购买成功',
    params: () => ({}),
    successHandler: (res: any) => res.status === 200,
  },
)

const emit = defineEmits<{
  'update:show': [e: boolean]
  'pay:success': [e: any]
}>()

const __ = useNuxtApp()
const loading = ref(false)
const paying = defineModel<boolean>('paying')

const _title = computed(() => {
  return props.title || (props.payType === 1 ? '支付汤币' : '免费解锁')
})
const userStore = useUserStore()
const { u: user } = storeToRefs(userStore)

const discount = computed(() => {
  const key = props.isAw === 1 ? `${props.type as AwResourceType}_discount_aw` as const : `${props.type}_discount` as const

  return (userStore.u.discount_info?.[key] ?? 100) / 100
})

const actual_coins = computed(() => {
  return Math.floor(props.coins * discount.value)
})

function onClose() {
  emit('update:show', false)
}

async function onPay() {
  paying.value = true
  loading.value = true

  try {
    const api = typeof props.api === 'string'
      ? __.$Api.createApi({ url: props.api, axiosConfig: {
          showError: false,
          throwError: false,
        } })
      : props.api
    if (api) {
      const res = (await api(props.params)) as any
      console.log('res: ', res)
      loading.value = false
      paying.value = false
      onClose()
      if (props.successHandler(res)) {
        emit('pay:success', res)
        props.showSuccessAlert
        && __.$Alert({
          message: props.successText,
        })
        __.$Store.user.info()
      }
      else {
        await __.$Alert({
          message: props.payType === 1 ? (res.msg || res.data?.msg) || '汤币余额不足，立即充值' : '免费次数不足，立即充值',
          confirmButtonText: '汤币充值',
          showCancelButton: true,
        })
        onClose()
        __.$NavigateTo('/my/recharge?type=1')
      }
    }
  }
  catch (error) {
    console.log('error: ', error)
    paying.value = false
  }
  finally {
    loading.value = false
    paying.value = false
  }
}

useDeactivated(onClose)
</script>

<template>
  <van-popup
    close-on-click-overlay
    position="bottom"
    :style="{ height: '7.84rem', width: '100%' }"
    :lock-scroll="false"
    teleport="body"
    v-bind="$attrs"
    closeable
    safe-area-inset-bottom
    close-on-popstate
    @click-overlay="onClose"
    @click-close-icon="onClose"
  >
    <div class="container text-[#efeff0]">
      <div class="mb-2 mt-1.5 text-center text-xl font-medium">
        {{ _title }}
      </div>
      <div v-if="payType === 1" class="flex items-center justify-between px-1 pb-1">
        <span>汤币余额：{{ user.coins ?? 0 }}</span>
        <dx-link to="/my/recharge?type=1" class="text-primary underline underline-offset-2" @click="onClose">
          立即充值
        </dx-link>
      </div>
      <div v-else class="flex items-center justify-between px-1">
        <span>免费解锁</span>
        <span class="text-primary">剩余次数{{ props.freeNum }}</span>
      </div>
      <slot />

      <div class="mt-auto px-1 pb-2.5">
        <div v-if="payType === 1" class="mb-1 flex items-end justify-between pb-1">
          <span>支付金额</span>
          <span class="text-myellow">{{ props.coins }}汤币</span>
        </div>
        <div v-if="payType === 1" class="mb-1.5 flex items-center justify-between text-myellow">
          <template v-if="discount === 1">
            <span>您当前不享受折扣优惠</span>
            <dx-link class="underline underline-offset-2" to="/my/recharge?type=0" @click="onClose">
              购买vip享受折扣
            </dx-link>
          </template>
          <template v-else>
            <span>您当前享受折扣优惠</span>
            <span>{{ discount * 10 }}折</span>
          </template>
        </div>

        <div class="van-hairline--top flex-1 pt-1.5">
          <div v-if="payType === 1" class="mb-2.5 flex items-center justify-between">
            实际支付
            <span class="ml-auto text-myellow">{{ actual_coins }}汤币</span>
          </div>
          <dx-button
            block
            class="!h-[40px]"
            loading-text="支付中..."
            :loading="loading"
            @click="onPay"
          >
            {{ props.submitText }}
          </dx-button>
          <!-- <div class="van-safe-area-bottom" /> -->
        </div>
      </div>
    </div>
  </van-popup>
</template>
