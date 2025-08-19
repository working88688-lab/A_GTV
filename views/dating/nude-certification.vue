<script setup lang="ts">
const globalStore = useGlobalStore()

const { config } = storeToRefs(globalStore)
</script>

<template>
  <div class="container">
    <div class="bg-base2 mx-1 p-1">
      <h2 class="text-2xl mb-1.5">
        官方认证
      </h2>
      <div class="grid grid-cols-1 gap-2 mb-2">
        <div v-for="item in config.chat_contact" :key="item.name" class="flex items-center">
          <div class="size-4 rounded-full overflow-hidden">
            <dx-image :src="item.icon" />
          </div>
          <div class="ml-1">
            <div class="text-xl">
              {{ item.name }}
            </div>
            <div class="text-sm text-base3">
              {{ item.des }}
            </div>
          </div>
          <div class="ml-auto">
            <dx-link class="flex-center bg-primary text-sm px-1 py-0.5 rounded" target="_blank" :to="item.url" external>
              立即联系
            </dx-link>
          </div>
        </div>
      </div>

      <div v-if="config.rule" class="m-0 whitespace-pre-line" v-html="config.rule" />
    </div>
  </div>
</template>

<style scoped>

</style>
