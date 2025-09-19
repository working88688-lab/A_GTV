<script setup lang="ts">
import type { Category, HomeCategoryItem } from '~/types'

const props = defineProps<{
  data: Category
  defaultSelect?: HomeCategoryItem
}>()

const emits = defineEmits(['change'])

const checked = ref('')

onMounted(() => {
  const items = props.data.items || []
  if (!items.length)
    return ''
  const nowItem = props.defaultSelect?.label === props.data.name
    ? items.find(item => item.value === props.defaultSelect?.value)
    : undefined
  checked.value = nowItem?.value || items[0].value
})

function tagChange(val: string) {
  emits('change', { val, name: props.data.name })
}
</script>

<template>
  <dx-x-list :scrollbar="false" class="mb-1.5">
    <van-radio-group v-model="checked" class="check-box" @change="tagChange">
      <van-radio v-for="item in props.data.items" :name="item.value" class="check-item text-sm">
        {{ item.label }}
        <template #icon></template>
      </van-radio>
    </van-radio-group>
  </dx-x-list>
</template>

<style lang="less" scoped>
.check-box {
  display: flex;

  .check-item {
    width: max-content;
    margin-right: 15px;
    height: 25px;
    padding: 0 11px;
    line-height: 25px;
    color: var(--dx-base3-color);
    background: var(--dx-base10-color);
    border-radius: 12.5px;

    &[aria-checked="true"] {
      background-color: var(--dx-primary-color);
    }

    :deep(.van-radio__label) {
      margin-left: 0;
    }
  }
}
</style>
