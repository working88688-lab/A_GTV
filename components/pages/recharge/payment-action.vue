<script setup lang="ts">
import type { PayWay, VipItem } from '~/types'

const props = withDefaults(
  defineProps<{
    data: VipItem
    type?: 1 | 0
  }>(),
  {
    data: () => ({}) as unknown as VipItem,
    type: 1,
  },
)
const emit = defineEmits<{
  'update:show': [e: boolean]
  'submit': [e: PayWay]
}>()
const __ = useNuxtApp()
const checked = ref('')
const selectItem = ref<any>({
  name: '',
  icon: '',
  way: '',
  type: '',
})

function close() {
  emit('update:show', false)
}
function onClosed() {
  checked.value = ''
  selectItem.value = {
    name: '',
    icon: '',
    type: '',
  }
}
function onSelect(item: PayWay) {
  selectItem.value = { ...item }
  checked.value = item.type
}

const createPaying = __.$Api.createApi({
  url: 'api/p/createP',
})

async function onSubmit() {
  if (!checked.value) {
    return __.$Toast('请选择支付方式')
  }
  const origin = `${window.location.origin}/`

  const winRef = window.open(`${origin}waiting.html`, '_blank')

  try {
    const tempParam = {
      pw: checked.value,
      pt: props.data.pt,
      product_id: props.data.id,
    }
    const res = await createPaying(tempParam) as any
    if (!res) {
      return __.$Toast('网络异常')
    }
    if (res?.status === 1) {
      onClosed()
      close()
      __.$Alert({
        confirmButtonText: '知道了',
        confirmButtonColor: 'var(--dx-primary-color)',
        className: 'primary-dialog',
        message: () =>
          h(
            'div',
            {
              style: { padding: '0 .4rem', textAlign: 'left' },
            },
            [
              h('p', null, '1、充值高峰期间到账可能存在延迟，请稍作等待；'),
              h(
                'p',
                null,
                '2、如遇充值多次失败、长时间未到账且消费金额未返还情况，请在“充值记录”中选择该订单说明情况，我们会尽快处理。',
              ),
            ],
          ),
      }).then(() => {
        __.$Store.user.info()
      })
      if (res?.data?.pay_type === 'url' && res?.data?.pUrl && winRef) {
        winRef.location = res?.data?.pUrl
        // await nextTick()

        // __.$Emitter.emit('rechage', props.type) // 同步充值。 再次进入应用后 轮训5次，不过多查询，因为实际用户可能并不会充值，只是打开充值页面而已
      }
      else {
        __.$Alert({
          message: '获取支付地址失败',
          confirmButtonText: '知道了',
        })

        if (winRef) {
          winRef.location = `${origin}error.html`
        }
      }
    }
    emit('submit', selectItem.value)
  }
  catch (error) {
    __.$Alert({
      message: error?.msg ?? '请求支付失败',
      confirmButtonText: '知道了',
    })
    try {
      if (winRef) {
        winRef.close()
      }
    } catch (e) {
      if (winRef) {
        winRef.location = `${origin}error.html`
      }
    }
  }
}

function onOpen() {
  checked.value = props.data?.pw_new[0]?.type ?? ''
}

useDeactivated(close)
</script>

<template>
  <van-action-sheet
    teleport="body"
    :closeable="false"
    title="选择支付方式"
    v-bind="$attrs"
    @closed="onClosed"
    @click-overlay="close"
    @open="onOpen"
  >
    <div class="text-title">
      <div class="flex items-end justify-center text-white">
        <span class="mb-1 mr-0.5 text-sm">¥</span>
        <strong class="text-5xl">{{ props.data.p }}</strong>
      </div>
      <van-radio-group v-model="checked">
        <van-cell-group :border="false" inset>
          <van-cell v-for="(item, index) in props.data.pw_new" :key="index" :border="false" @click="onSelect(item)">
            <template #right-icon>
              <van-radio :name="item.type" />
            </template>
            <template #title>
              <div class="flex items-center">
                <img v-lazyLoad="item.icon" class="mr-1 !size-4" alt="">
                {{ item.name }}
              </div>
            </template>
          </van-cell>
        </van-cell-group>
      </van-radio-group>
      <div class="mt-1 px-2 py-3">
        <dx-button block @click="onSubmit">
          确认充值
        </dx-button>
      </div>
    </div>
  </van-action-sheet>
</template>
