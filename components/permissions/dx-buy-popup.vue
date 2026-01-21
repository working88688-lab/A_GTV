<!--
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-10-14 10:47:35
 * @Description: 支付弹框
-->

<script setup lang="ts">
import type { ApiLike, PayType, ResourceType, Result } from '~/types'

const props = withDefaults(
  defineProps<{
    title?: string
    coins?: number
    successText?: string
    submitText?: string
    showSuccessAlert?: boolean
    successHandler?: (res: Result<any>) => boolean | string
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
const ticketLoading = ref(false)
const paying = defineModel<boolean>('paying')

const _title = computed(() => {
  return props.title || (props.payType === 1 ? '支付金币' : '免费解锁')
})
const userStore = useUserStore()
const { u: user } = storeToRefs(userStore)

const { value: show_balance, open: open_balance } = useBoolean()

function onClose() {
  emit('update:show', false)
}

async function onPayTicket() {
  paying.value = true
  ticketLoading.value = true

  try {
    const api = typeof props.api === 'string'
      ? __.$Api.createApi({ url: props.ticketApi, axiosConfig: {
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
    ticketLoading.value = false
    paying.value = false
  }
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

      const successStatus = props.successHandler(res)
      if (successStatus) {
        if (successStatus === 'notAlert') {
          return
        }
        emit('pay:success', res)
        props.showSuccessAlert
        && __.$Alert({
          message: props.successText,
        })
        __.$Store.user.info()
      }
      else {
        onClose()
        open_balance()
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
        <div class="van-hairline--top flex-1">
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
            :loading="ticketLoading"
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
        </div>
      </div>
    </div>
  </van-popup>
  <dx-to-withdraw v-model:show="show_balance" :coins="props.coins" :balance="user.coins"/>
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
