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
    ticketParams?: Record<string, any>
    type: ResourceType
    payType?: PayType
    freeNum?: number
    isAw?: number
    videoTitle?: string
    nickname?: string
    ticketApi?: string
  }>(),
  {
    payType: 1,
    coins: 0,
    showSuccessAlert: true,
    submitText: '立即购买',

    successText: '购买成功',
    params: () => ({}),
    successHandler: (res: any) => res.status === 1,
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

// const discount = computed(() => {
//   const key = props.isAw === 1 ? `${props.type as AwResourceType}_discount_aw` as const : `${props.type}_discount` as const

//   return (user.discount_info?.[key] ?? 100) / 100
// })

// const actual_coins = computed(() => {
//   return Math.floor(props.coins * discount.value)
// })

function onClose() {
  emit('update:show', false)
}

async function onPayTicket() {
  paying.value = true
  loading.value = true

  try {
    const api = typeof props.api === 'string'
      ? __.$Api.createGtvApi({ url: props.ticketApi, axiosConfig: {
          showError: false,
          throwError: false,
        } })
      : props.api
    if (api) {
      const res = (await api(props.ticketParams)) as any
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
        __.$Toast(res.msg)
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

async function onPay() {
  paying.value = true
  loading.value = true

  try {
    const api = typeof props.api === 'string'
      ? __.$Api.createGtvApi({ url: props.api, axiosConfig: {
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
      <!-- <div v-if="payType === 1" class="flex items-center justify-between px-1 pb-1">
        <span>汤币余额：{{ user.coins ?? 0 }}</span>
        <dx-link to="/my/recharge?type=1" class="text-primary underline underline-offset-2" @click="onClose">
          立即充值
        </dx-link>
      </div>
      <div v-else class="flex items-center justify-between px-1">
        <span>免费解锁</span>
        <span class="text-primary">剩余次数{{ props.freeNum }}</span>
      </div> -->
      <div class="video-coin flex-center gap-0.5 py-3.5">
        <img class="w-3" src="~/assets/images/home/icon-gold.png" alt="">
        <b class="text-myellow text-4xl">{{ props.coins }}金币</b>
      </div>
      <slot />

      <div class="px-1 pb-2.5">
        <div class="info-item" v-if="props.videoTitle">
          <p class="text-base8">购买视频</p>
          <p>{{ props.videoTitle }}</p>
        </div>
        <div class="info-item" v-if="props.nickname">
          <p class="text-base8">上传者</p>
          <p>{{ props.nickname }}</p>
        </div>

        <!-- <div v-if="payType === 1" class="mb-1 flex items-end justify-between pb-1">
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
        </div> -->

        <div class="van-hairline--top flex-1">
          <!-- <div v-if="payType === 1" class="mb-2.5 flex items-center justify-between">
            实际支付
            <span class="ml-auto text-myellow">{{ actual_coins }}汤币</span>
          </div> -->
          <dx-link to="/my/recharge" @click="onClose">
            <dx-button
              v-if="user?.coins === 0 || user?.coins < props.coins"
              block
              round
              class="!h-[45px] !mt-3 !text-base8"
              color="#353448"
            >
              余额不足，去充值
            </dx-button>
          </dx-link>

          <dx-button
            v-if="user?.my_ticket_number === 0 && props.ticketApi"
            block
            round
            class="!h-[45px] !mt-3"
            :loading="loading"
            @click="onPayTicket"
          >
            用观影券免费购
          </dx-button>

          <dx-button
            block
            round
            class="!h-[45px] !mt-3"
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

<style lang="less" scoped>
.video-coin {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.info-item {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  width: 100%;
  padding: 0.4rem 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  font-size: 0.4rem;
}
</style>
