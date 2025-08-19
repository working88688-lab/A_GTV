<script setup lang="ts">
import type { CheckboxInstance } from 'vant'

import type { NudeItem } from '~/types'

interface LocalState {
  contact: string
  contact_type: string
  chatset: string
  extend: string[]
}

const route = useRoute()
const router = useRouter()

const __ = useNuxtApp()

const state = reactive<LocalState>({
  contact: '',
  contact_type: 'phone',
  chatset: '',
  extend: [],
})

const { data, loading, execute } = useMyFetch<{
  detail: NudeItem
}>({
  api: 'api/chat/detail_chat',
  routeQueries: ['id'],
  immediate: true,
  success() {
    state.chatset = data.value.detail?.chatset?.[0]?.set_id ?? ''
  },
})

const checkboxRefs = ref<CheckboxInstance[]>([])
function toggle(index: number) {
  checkboxRefs.value[index].toggle()
}
onBeforeUpdate(() => {
  checkboxRefs.value = []
})

const price = computed(() => {
  const extend = data.value?.detail?.descset?.filter(item => state.extend.includes(item.item_id)).reduce((acc, cur) => {
    return acc + Number(cur.value)
  }, 0)

  const chatset = data.value?.detail?.chatset.find(item => item.set_id === state.chatset)
  return Number(chatset?.value ?? 0) + extend
})

const dynamicStore = useDynamicStore()
function onSubmit() {
  if (!state.contact) {
    return __.$Toast('请填写联系方式！')
  }

  const { extend, ...rest } = state
  __.$Emitter.emit('pay', {
    api: '/api/chat/buy',
    params: {
      id: route.query.id,
      ...rest,
      extend: extend.join(','),
    },
    onPay: (res: any) => {
      dynamicStore.update_cache('NUDE_RESULT', res.data)
      router.replace('/dating/nude-success')
    },
    coins: price.value,
    type: 'chat',
    title: '预约裸聊',
    _type: 2,
  })
}
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <dx-list :loading="loading">
        <van-form ref="form">
          <van-field
            type="number"
            :border="false"
            label-align="top"
            placeholder="*必须填写联系方式，请标明是微信或QQ或电话"
          >
            <template #label>
              联系方式 <span class="text-primary ml-0.5 text-sm">金额支付完成后，请保持联系方式畅通</span>
            </template>
            <template #input>
              <div class="flex">
                <van-radio-group
                  v-model="state.contact_type"
                  class="flex-shrink-0 chatset"
                  direction="horizontal"
                  shape="square"
                >
                  <van-radio v-for="item in CONTACT_TYPES" :key="item.value" :name="item.value">
                    {{ item.name }}
                  </van-radio>
                </van-radio-group>
                <van-field
                  v-model="state.contact"
                  autocomplete="off"
                  name="contact"
                  class="contact_type"
                  clearable
                  placeholder="输入联系电话"
                />
              </div>
            </template>
          </van-field>

          <van-field
            name="chatset"
            :border="false"
            label-align="top"
          >
            <template #label>
              选择时间 <span class="ml-0.5 text-sm">{{ data.detail?.per_minute_price }}汤币/分钟</span>
            </template>

            <template #input>
              <dx-radio-button
                v-model="state.chatset"
                class="mt-1"
                value-key="set_id"
                label-key="name"
                :items="data.detail?.chatset"
              />
            </template>
          </van-field>

          <van-field
            :border="false"
            label-align="top"
            label="附加项目"
            name="extend"
            class="chatset"
          >
            <template #input>
              <van-checkbox-group v-model="state.extend" class="flex-1">
                <van-cell-group class="!mx-0" inset>
                  <van-cell
                    v-for="(item, index) in data.detail?.descset"
                    :key="item.item_id"
                    :border="false"
                    :title="item.name"
                    @click="toggle(index)"
                  >
                    <template #title>
                      <div class="flex">
                        {{ item.name }}

                        <span class="ml-auto mr-1">{{ item.value }}汤币</span>
                      </div>
                    </template>
                    <template #right-icon>
                      <van-checkbox
                        :ref="el => checkboxRefs[index] = el"
                        shape="square"
                        :name="item.item_id"
                        @click.stop
                      />
                    </template>
                  </van-cell>
                </van-cell-group>
              </van-checkbox-group>
            </template>
          </van-field>
        </van-form>
      </dx-list>
    </div>

    <div>
      <div class="grid grid-cols-2 h-[50px]">
        <div class="bg-base2 flex-center">
          合计：{{ price }}汤币
        </div>
        <dx-button
          class="!h-full !rounded-none"
          block
          :round="false"
          @click="onSubmit"
        >
          立即预约
        </dx-button>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@assets/styles/nude.css';
</style>
