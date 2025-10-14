<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    type?: number
  }>(),
  {
    type: 1,
  },
)

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

const formState = reactive<{
  withdraw_account?: string
  withdraw_name?: string
  withdraw_amount?: number
}>({
  withdraw_account: '',
  withdraw_name: '',
  withdraw_amount: undefined,
})
const __ = useNuxtApp()

const title = computed(() => {
  return props.type === 1 ? '金币提现' : '代理提现'
})
function onClose() {
  emit('update:show', false)
}

const rules = ref([
  '1、提现金币仅限于上传视频的收益，充值金币不可提现',
  '2、每次提现最低200元起，只可提现100的整数',
  '3、收款人账户卡号和姓名必须一致，到账时间为24小时内',
])
const info = ref({
  rate: 1,
  coins: 0,
})

const { data, execute, loading } = useMyFetch<{
  ratio: number
  coins: number
  money: string
}>({
  api: 'api/user/canWithdrawCoins',
  success() {
    info.value.rate = data.value.ratio
    info.value.coins = data.value.coins
  },
})

const {
  data: proxyData,
  execute: executeProxy,
  loading: loadingProxy,
} = useMyFetch<{
  withdraw_rate: number
  money: number
  withdraw_rules: string
}>({
  api: 'api/proxy/canWithdrawMoney',
  success() {
    info.value.rate = proxyData.value.withdraw_rate ?? 0.05
    info.value.coins = proxyData.value.money
    rules.value = proxyData.value.withdraw_rules?.split('#')
  },
})

function onOpen() {
  if (props.type === 1) {
    execute()
  }
  else {
    executeProxy()
  }
}
const { validate } = useValidator({
  withdraw_amount: [
    {
      type: 'number',
      required: true,
      message: '请输入提现金额',
    },
  ],
  withdraw_account: {
    type: 'string',
    required: true,
    message: '请输入银行卡号',
  },
  withdraw_name: {
    type: 'string',
    required: true,
    message: '请输入姓名',
  },
})

async function onSubmit() {
  try {
    await validate(formState)
    const api = __.$Api.createApi({
      url: props.type === 1 ? 'api/user/withdrawCoins' : 'api/proxy/withdraw',
      axiosConfig: {
        throwError: false,
        showError: false,
      },
    })
    const res = await api(formState)
    if (res.status === 251) {
      __.$Toast(res?.msg || '提现成功')
      onOpen()
      __.$G.init()
    }
    else {
      __.$Toast(res?.msg || '提现失败')
    }
  }
  catch (error) {
    console.log('error: ', error)
  }
}

function onCoinInput(e: Event) {
  const inputValue = Number((e.target as HTMLInputElement).value)
  if (inputValue > info.value.coins) {
    const strTemp = String(inputValue).substr(0, String(inputValue).length - 1)

    formState.withdraw_amount = Number(strTemp)
    ;(e.target as HTMLInputElement).value = strTemp || '0'
    __.$Toast('当前输入大于可提现金额')
  }
  else {
    formState.withdraw_amount = inputValue
  }
}

useDeactivated(onClose)
</script>

<template>
  <van-popup
    close-on-click-overlay
    position="right"
    :style="{ height: '100%', width: '100% !important' }"
    :lock-scroll="false"
    close-on-popstate
    v-bind="$attrs"
    @click-overlay="onClose"
    @open="onOpen"
  >
    <div class="container text-white">
      <van-nav-bar
        :title="title"
        :border="false"
        left-arrow
        @click-left="onClose"
      />

      <div class="scroll-container overflow-auto">
        <van-form @submit="onSubmit">
          <van-cell-group inset>
            <div class="flex flex-1 justify-between">
              <span>
                {{ type == 1 ? '金币收益' : '代理收益' }}
                <span>{{ info.coins }}</span>
                (可提现)
              </span>
              <span v-if="type == 1">(1金币={{ info.rate }}元)</span>
            </div>
            <div class="mt-0.5">
              <input
                class="w-full rounded-sm bg-[#404040] p-1"
                :value="formState.withdraw_amount"
                :border="false"
                label-align="top"
                label="求片内容"
                type="number"
                placeholder="输入大于100的整数,单笔最大提取1万元"
                @input="onCoinInput"
              >
            </div>

            <p class="my-1">
              请填写收款人信息
            </p>
            <van-field
              v-model="formState.withdraw_account"
              type="number"
              :border="false"
              label="银行卡"
              maxlength="19"
              placeholder="请输入银行卡号"
            />
            <div class="thin-line" />
            <van-field
              v-model="formState.withdraw_name"
              :border="false"
              label="收款人"
              placeholder="请输入收款人姓名"
            />
            <div class="thin-line" />
            <p class="mb-1 mt-4">
              提现规则
            </p>
            <div class="text-base3">
              <p v-for="(rule, index) in rules" :key="index">
                {{ rule }}
              </p>
            </div>
            <dx-button
              :loading="loading || loadingProxy"
              color="linear-gradient(to right, #fdbd39, #fd5c18)"
              class="!mt-8 !text-2xl"
              block
              native-type="submit"
            >
              确认提现
            </dx-button>
          </van-cell-group>
        </van-form>
      </div>
    </div>
  </van-popup>
</template>

<style lang="postcss"></style>
