<script setup lang="ts">
type IdLike = number | string

const props = withDefaults(
  defineProps<{
    items?: any[]
    valueKey?: IdLike
  }>(),
  {},
)
const bs_ref = ref<any>()
const item_ref = ref()
const model_value = defineModel<IdLike>()

const model_item = defineModel<Record<string, any>>('item')

function select(_item: any, _index: number) {
  model_value.value = _item.id
  model_item.value = _item

  bs_ref.value.scrollToElement(item_ref.value[_index], 200)
}

onBeforeMount(() => {
  if (props.items?.length) {
    const [first] = props.items
    model_value.value = first.id
    model_item.value = first
  }
})
</script>

<template>
  <dx-x-list ref="bs_ref">
    <div class="flex whitespace-pre-wrap">
      <div
        v-for="(item, index) in props.items"
        ref="item_ref"
        :key="item.id"
        class="mr-1 flex-shrink-0 last:mr-0"
        :class="{ 'is-selected': item.id === model_value }"
        @click="select(item, index)"
      >
        <slot name="item" :selected="item.id === model_value" :item="item" />
      </div>
    </div>
  </dx-x-list>
</template>
