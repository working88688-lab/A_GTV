<script setup lang="ts">
import { useCustomFieldValue } from '@vant/use'

const props = withDefaults(
  defineProps<{
    items?: any[]
    labelKey?: string
    valueKey?: string
  }>(),
  {
    labelKey: 'label',
    valueKey: 'value',
  },
)

const modelValue = defineModel()

useCustomFieldValue(() => modelValue.value)

function select(item: any) {
  modelValue.value = item[props.valueKey]
}
</script>

<template>
  <div class="dx-radio-button w-full grid grid-cols-3 gap-y-1.5 gap-x-2">
    <div v-for="(item, index) in items" :key="index" class="bg-base2 rounded-full flex-center py-1" :class="{ 'bg-primary': modelValue === item[props.valueKey] }" @click="select(item)">
      {{ item[props.labelKey] }}
    </div>
  </div>
</template>
