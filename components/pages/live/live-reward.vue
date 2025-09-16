<template>
  <van-popup
    close-on-click-overlay
    id="live-reward"
    :style="{ width: '280px' }"
    :lock-scroll="true"
    :overlay="true"
    teleport="body"
    v-bind="$attrs"
    @click-overlay="onClose"
  >
    <div class="container items-center justify-center">
      <h3 class="text-2xl font-medium mb-2.2">打赏</h3>
      <p class="text-normal mb-2.2">感谢哥哥打赏</p>
      <div class="text-sm text-base6 mb-2.2">
        剩余金币
        <span class="text-default text-primary ml-1.5 mb-2.2">{{ user.coins }}</span>
      </div>
      <van-field
        v-model="amount"
        placeholder="输入打赏金额"
        class="w-[218px]"
      >
        <template #right-icon>
          <dx-button size="small" round @click="onSubmit">立即打赏</dx-button>
        </template>
      </van-field>
    </div>
  </van-popup>
</template>

<script setup lang="ts">
const props = defineProps<{
  title?: string
}>()

const { u: user } = useUserStore()
const amount = ref<string>('')

const emit = defineEmits<{
  'update:show': [e: boolean]
  submit: [e: string]
}>()

const __ = useNuxtApp()

const onClose = () => {
  emit('update:show', false)
}
const onSubmit = () => {
  if (!amount.value) {
     __.$Toast('输入打赏金额')
    return
  }
  if (Number(amount.value) > user.coins) {
    __.$Toast('金币不足')
    return
  }
  onClose()
  emit('submit', amount.value)
}
useDeactivated(onClose)

</script>

<style lang="less" scoped>
#live-reward {
  width: 280px !important;
  // height: 189.5px;
  padding: 16px 28px 28px;
  border-radius: 8px;
  background-color: #181920;
  line-height: 1.38;

  :deep(.van-button) {
    width: 84px;
    height: 30px;
    border: none;
    padding: 0;
    border-radius: 18px;
    background-color: transparent;
    background-image: linear-gradient(110deg, #ffe391 0%, #ff9500 100%);

    .van-button__text {
      color: #333;
    }
  }

  :deep(.van-field) {
    width: 218px;
    // height: 30px;
    margin: 0 7px 0 0;
    padding: 0 0 0 8px;
    border-radius: 42px;
    background-color: rgba(255, 255, 255, 0.1);
    font-size: 12px;

    input::placeholder {
      font-size: 13px;
      color: #666666;
    }
  }
}

</style>
