<script setup lang="ts">
import type { VideoItem } from '@types'

const props = defineProps<{
  api: string
  active: boolean
}>()

const loading = ref(false)
const { listData, execute, refresh, loading: refreshing } = useFetchList<VideoItem>({
  ...props,
  immediate: true,
  success() {
    if (!loading.value) {
      loading.value = true
    }
  },
  fields: 'list',
})
const index = ref(0)
</script>

<template>
  <div class="w-full h-full">
    <div v-if="!loading" class="w-full h-full mt-[56px]">
      <dx-spin color="var(--dx-blue-color)" />
    </div>
    <van-pull-refresh
      v-model="refreshing"
      :disabled="index !== 0"
      class="h-full"
      @refresh="refresh"
    >
      <tiktok-player
        v-model:play-index="index"
        v-bind="$attrs"
        :active="props.active"
        :items="listData"
        show-hot
        @load="execute"
      />
    </van-pull-refresh>
  </div>
</template>

<style scoped>

</style>
