<script setup lang="ts">
const __ = useNuxtApp()
interface Item {
  name: string
  body: string
  items?: Array<{
    icon: string
    name: string
    url: string
  }>
}

const { data } = useMyFetch<Item[]>({
  api: 'api/girl/page_join_us',
  immediate: true,
})
</script>

<template>
  <div class="container px-1">
    <div v-for="(item, key) in data" :key="key" class="certify-item">
      <template v-if="item.body">
        <h2 class="certify-item--title text-xl">
          {{ item.name }}
        </h2>
        <p class="my-1.5 whitespace-pre-line bg-base2 p-1.5 text-base3" v-html="item.body" />
      </template>
      <template v-if="item.items">
        <div class="mt-1 flex items-center justify-around">
          <a
            v-for="icon in item.items"
            :key="icon.name"
            :href="icon.url"
            target="_blank"
            class="flex-col-center"
          >
            <dx-image round class="!size-7" :src="icon.icon" />
            <span class="mt-0.5">{{ icon.name }}</span>
          </a>
        </div>
      </template>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.certify-item {
  &--title {
    position: relative;
    padding-left: 8px;
    &::before {
      width: 3px;
      height: 12px;
      content: '';
      position: absolute;
      display: block;
      background-color: var(--dx-primary-color);
      top: 50%;
      left: 0;
      transform: translateY(-50%);
    }
  }
}
</style>
