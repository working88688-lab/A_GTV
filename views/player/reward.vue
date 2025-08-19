<script setup lang="ts">
import type { UserInfo } from '~/types'

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

const choose = ref(-1)
const __ = useNuxtApp()

const route = useRoute()
const { cache } = storeToRefs(useDynamicStore())

const { data, refresh, loading, isEmpty } = useFetchList<any>({
  api: 'api/order/giftList',
})
const { value: rewarding, open: showRewarding, close } = useBoolean()

function onChoose(_index: number) {
  choose.value = _index
}

const rewardHer = __.$Api.createApi({
  url: 'api/user/rewardHer',
  axiosConfig: {
    showSuccess: true,
  },
})
async function onSubmit() {
  if (choose.value === -1) {
    return __.$Toast('老板，选点礼物撒！')
  }
  try {
    showRewarding()
    const res = await rewardHer({
      mv_id: route.query.id,
      gkey: data.value[choose.value].gkey,
    }) as any
    if (res.data.code === 1) {
      const ok = await __.$Alert({
        title: '提示',
        message: '汤币余额不足~',
        confirmButtonText: '汤币充值',
      })
      if (ok === 'confirm') {
        navigateToRecharge()
      }
    }
  }
  catch (error) {}
  close()
}

async function navigateToRecharge() {
  await nextTick()
  __.$NavigateTo('/my/recharge?type=1')
}

onMounted(() => {
  refresh()
})
</script>

<template>
  <div class="container">
    <dx-navbar title="打赏" @click-right="navigateToRecharge">
      <template #right>
        汤币充值
      </template>
    </dx-navbar>
    <user-item class="px-1" :item="cache.REWARD.user" :is-follow="cache.REWARD.user?.is_follow ? 1 : 0" />
    <div class="scroll-container">
      <dx-list v-model:loading="loading" :pull-down-refresh="refresh" :is-empty="isEmpty">
        <div class="grid grid-cols-4 gap-1 px-1 py-2">
          <div
            v-for="(item, index) in data"
            :key="index"
            class="dashang-item"
            :class="choose === index ? 'dashang-item-active' : ''"
            @click="onChoose(index)"
          >
            {{ item.value }}
            <span>币</span>
          </div>
        </div>
      </dx-list>
    </div>
    <dx-button class="btn-reward" :loading="rewarding" @click="onSubmit">
      打赏作者
    </dx-button>
  </div>
</template>

<style lang="postcss" scoped>
:deep(.van-nav-bar__right) {
  color: var(--van-primary-color);
}
.dashang-item {
  width: 2.07rem;
  height: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: white;
  border-radius: 5px;
  /* color: var(--dx-title-color); */
  font-size: 0.6rem;
  font-weight: bold;
  box-shadow: 0 0 2px #cecece;
  background-color: var(--dx-search-tag-bg-color);
  span {
    position: relative;
    top: 3px;
    margin-left: 5px;
    font-size: 0.3rem;
    font-weight: normal;
  }
}
.dashang-item-active {
  /* background-color: #fff5f7; */
  box-shadow: 0 0 2px red;
  color: var(--dx-primary-color);
  border-color: var(--dx-primary-color);
}
.btn-reward {
  margin: 24px 12px;
}
</style>
