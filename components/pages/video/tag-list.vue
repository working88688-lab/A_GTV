<script lang="ts" setup>
const props = withDefaults(defineProps<{
  limit?: number
  list?: string[]
}>(), {
  limit: 3,
})
const emit = defineEmits<{
  'update:show': [e: boolean]
  'sure': [e: any[]]
}>()
const __ = useNuxtApp()
const checked = ref<string[]>([])

function getActive(val: string) {
  return checked.value.find(it => it === val)
}

function onClose() {
  emit('update:show', false)
}

function onSubmit() {
  // if (checked.value.length < props.limit) {
  //   return __.$Toast(`请选择${props.limit}个标签`)
  // }
  emit('sure', checked.value)
  onClose()
}

function handleClick(item: string) {
  // 重复点击为取消
  const index = checked.value.findIndex(it => it === item)
  if (index !== -1) {
    checked.value.splice(index, index + 1)
    return
  }
  checked.value.push(item)
  const len = checked.value.length
  if (len > props.limit) {
    checked.value.splice(0, len - props.limit)
  }
}
</script>

<template>
  <van-action-sheet
    v-bind="$attrs"
    teleport="body"
    :style="{ maxHeight: '100vh' }"
    class="safe-top-popup"
  >
    <div class="tag-wrapper">
      <van-nav-bar
        title="选择标签"
        left-arrow
        @click-left="onClose"
        @click-right="onSubmit"
      >
        <template #right>
          <div class="text-base12 text-sm">
            (
            <span class="text-[#3366ff]">{{ `${checked.length}/${limit}` }}</span>
            )
            <b class="text-normal text-[#3366ff]">完成</b>
          </div>
        </template>
      </van-nav-bar>

      <!-- list -->
      <div class="tag-list">
        <div
          v-for="(item, index) in list"
          :key="index"
          :class="`tag-item${getActive(item) ? ' active' : ''}`"
          @click="handleClick(item)"
        >
          #{{ item }}
        </div>
      </div>
    </div>
  </van-action-sheet>
</template>

<style lang="less" scoped>
.tag-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;

  .tag-list {
    padding: 16px;
    flex: 1;
    overflow: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    .tag-item {
      margin-bottom: 15px;
      border-radius: 20px;
      background-color: #222433;
      padding: 7.5px 18px !important;
      font-size: 12px;
      font-weight: 500;
      color: var(--dx-video-title-color);

      &.active {
        background-image: var(--btn-linear-gradient-bg);
      }
    }
  }
}
</style>
