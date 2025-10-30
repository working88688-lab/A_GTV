<script lang="ts" setup>
import type { MvData } from '~/types';

const props = withDefaults(defineProps<{
  topic: MvData['topic']
}>(), {})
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
</script>

<template>
  <van-action-sheet
    v-bind="$attrs"
    teleport="body"
  >
    <div class="tag-wrapper">
      <van-nav-bar
        title="耽美简介"
        @click-right="onClose"
      >
        <template #right>
          <nuxt-icon name="close" />
        </template>
      </van-nav-bar>

      <div class="danmei-info p-1.5">
        <h3 class="text-normal text-base3">
          {{ topic.user.nickname }}的耽美
        </h3>
        <p class="py-1.5 text-sm text-base8">
          {{ topic.year }}
          {{ topic.type }}
          {{ ' ' }}
          {{ topic.area }}
          <span>{{ topic.like_count }}人在追</span>
        </p>
        <div class="text-sm text-base3">
          {{ topic.desp }}
        </div>
      </div>
    </div>
  </van-action-sheet>
</template>

<style lang="less" scoped>
.tag-wrapper {
  display: flex;
  flex-direction: column;
  background: var(--dx-base10-color);

  .danmei-info {
    height: 7.5rem;
  }
}
</style>
