<script setup lang="ts">
const props = defineProps<{
  coins: number
}>()

const emit = defineEmits<{
  cancel: []
  confirm: []
}>()

function onConfirm() {
  emit('confirm')
}
const globalStore = useGlobalStore()
const resource_vip_tip = computed(() => {
  const key = `mv_pop_vip_tips` as const

  return globalStore.config.pop_conf?.[key]?.replace(/ /g, '\n')
})
</script>

<template>
  <div class=" text-white video-placeholder text-base">
    <!-- 汤币 -->
    <template v-if="props.coins > 0">
      <div class="mb-2 text-xl">
        温馨提示
      </div>
      <div>视频已预览完毕</div>
      <div class="mb-2 text-sm">
        支付{{ props.coins }}汤币解锁完整视频
      </div>
      <div class="dx-grid-2">
        <dx-button to="/my/recharge?type=1" color="#fd6409" class="!mr-2 w-[120px] !border-0">
          立即充值
        </dx-button>
        <dx-button linear class="w-[120px]" @click="onConfirm">
          立即购买
        </dx-button>
      </div>
    </template>

    <!-- vip -->
    <template v-else>
      <div class="mb-2 text-xl">
        温馨提示
      </div>
      <div class="whitespace-pre-line mb-1" v-html="resource_vip_tip" />
      <div>
        <dx-button to="/my/recharge?type=0" linear class="w-[120px] !mr-2">
          开通会员
        </dx-button>
        <dx-button to="/share/index" color="#fd6409" class="w-[120px] !border-0">
          分享得会员
        </dx-button>
      </div>
    </template>
  </div>
</template>

<style lang="postcss" scoped>
.video-placeholder {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  width: 300px;
}
</style>
