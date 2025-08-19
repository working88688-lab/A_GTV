<script setup lang="ts">
const props = defineProps<{
  api: any
  title: string
  params: any
}>()

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()
const sort = ref(1)
const list_ref = useTemplateRef('list')

function onClose() {
  emit('update:show', false)
}
useDeactivated(onClose)

function on_sort(_d: number) {
  sort.value *= -1
  list_ref.value?.sort((a, b) => {
    return _d > 0 ? a.chapter - b.chapter : b.chapter - a.chapter
  })
}

defineExpose({
  refresh() {
    list_ref.value?.refresh_data()
  },
})
</script>

<template>
  <van-popup
    v-bind="$attrs"
    position="right"
    :lock-scroll="false"
    :style="{ width: '80%', height: '100%' }"
    teleport="body"
    class="safe-top-popup"
    close-on-popstate
    @click-overlay="onClose"
  >
    <div class="flex h-full flex-col px-1">
      <div class="flex items-center text-white">
        <van-icon name="cross" size="0.6rem" @click="onClose" />

        <div class="mx-1 flex-1 truncate text-center text-xl">
          {{ title }}
        </div>
        <div class="ml-auto">
          <van-icon
            v-if="sort === 1"
            name="ascending"
            size="0.6rem"
            @click="on_sort(-1)"
          />
          <van-icon
            v-else
            name="descending"
            size="0.6rem"
            @click="on_sort(1)"
          />
        </div>
      </div>
      <div class="scroll-container">
        <dx-hoc-list ref="list" :api="props.api" :params="props.params">
          <template #item="{ item }">
            <slot name="chapter" :item />
          </template>
        </dx-hoc-list>
      </div>
    </div>
  </van-popup>
</template>

<style scoped></style>
