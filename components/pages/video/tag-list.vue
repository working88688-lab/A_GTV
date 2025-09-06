<script lang="ts" setup>
const props = withDefaults(defineProps<{
  limit?: number
}>(), {
  limit: 3,
})
const emit = defineEmits<{
  'update:show': [e: boolean]
  'sure': [e: any[]]
}>()
const __ = useNuxtApp()
const checked = ref([{ id: 1, name: '拜金女' }])

const list = [
  { id: 1, name: '拜金女' },
  { id: 2, name: '拜金女' },
  { id: 3, name: '拜金女' },
  { id: 4, name: '拜金女' },
  { id: 5, name: '拜金女' },
  { id: 6, name: '拜金女' },
  { id: 7, name: '拜金女' },
  { id: 8, name: '拜金女' },
  { id: 9, name: '拜金女' },
]

function getActive(id: number) {
  return checked.value.find(it => it.id === id)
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

function handleClick(item: any) {
  // 重复点击为取消
  const index = checked.value.findIndex(it => it.id === item.id)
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
          v-for="item in list"
          :key="item.id"
          :class="`tag-item${getActive(item.id) ? ' active' : ''}`"
          @click="handleClick(item)"
        >
          #{{ item.name }}
        </div>
      </div>
    </div>
  </van-action-sheet>
</template>

<style lang="less" scoped>
.tag-wrapper {
  height: 100vh;

  .tag-list {
    padding: 16px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;

    .tag-item {
      margin-bottom: 15px;
      border-radius: 20px;
      background-color: #222433;
      padding: 7.5px 18px;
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
