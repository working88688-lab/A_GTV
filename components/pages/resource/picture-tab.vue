<script setup lang="ts">
import { format_url_params } from '@utils/helper'

const props = defineProps<{
  api: string
  title: string
  type?: string
}>()
</script>

<template>
  <dx-hoc-list
    :api="props.api"
    fields="data"
    :pullup="false"
  >
    <template #header="{ data }">
      <dx-ads class="mb-1" :list="data?.ads ?? []" ad-key="picture" ad-name="色图" />
      <div class="flex gap-x-[14px] px-2.2 mb-2.1">
        <dx-link
          v-for="(_item, index) in data?.icon"
          :key="index"
          :to="
            `/category?${format_url_params({
              title,
              type: type as string,
              _type: _item.type,
              key: _item.key,
            })}`
          "
          class="relative flex-1 text-center flex-col-center"
        >
          <div class="icon">
            <dx-image no-bg :src="_item.icon" />
          </div>
          <div class="absolute bottom-1 left-0 w-full">
            {{ _item.name }}
          </div>
        </dx-link>
      </div>
    </template>
    <template #item="{ item: card, index }">
      <div v-if="card.show_style === 'H-1*N' && card.items?.length !== 0" :key="index" class="graphic-layout-item">
        <dx-more-link
          :border="false"
          :to="`/tag?${format_url_params({
            tab: card.tab_id,
            title: card.tab_name,
            _type: props.type as string,
            _sort_key: 'order',
          })}`"
          class="px-2.2 mb-[12px]"
        >
          <template #title>
            {{ card.tab_name }}
          </template>
        </dx-more-link>
        <div class="dx-list" @touchmove.stop>
          <dx-x-list>
            <div v-for="(cardItem,) in card?.items" :key="cardItem.id" class="w-[106px] inline-block mr-1 last:mr-0">
              <comics-item
                :item="cardItem"
                :page="props.type"
                :lines="false"
              />
            </div>
          </dx-x-list>
        </div>
      </div>
      <div v-else-if="card.show_style === 'V-3*N' && card.items?.length !== 0" :key="index + 1" class="graphic-layout-item">
        <dx-more-link
          :border="false"
          :to="`/tag?${format_url_params({
            tab: card.tab_id,
            title: card.tab_name,
            _type: props.type as string,
            _sort_key: 'order',
          })}`"
          class="px-2.2 mb-[12px]"
        >
          <template #title>
            {{ card.tab_name }}
          </template>
        </dx-more-link>
        <div class="dx-grid-3">
          <comics-item
            v-for="(cardItem,) in card?.items"
            :key="cardItem.id"
            :item="cardItem"
            :page="props.type"
          />
        </div>
      </div>
      <div v-else-if="card.show_style === 'V-2*N' && card.items?.length !== 0" :key="index + 2" class="graphic-layout-item">
        <dx-more-link
          :border="false"
          :to="`/tag?${format_url_params({
            tab: card.tab_id,
            title: card.tab_name,
            _type: props.type as string,
            _sort_key: 'order',
          })}`"
          class="px-2.2 mb-[12px]"
        >
          <template #title>
            {{ card.tab_name }}
          </template>
        </dx-more-link>
        <div class="dx-grid-2">
          <comics-item
            v-for="(cardItem) in card?.items"
            :key="cardItem.id"
            :item="cardItem"
            :page="props.type"
          />
        </div>
      </div>
    </template>
  </dx-hoc-list>
</template>

<style lang="postcss" scoped>
.graphic-layout-item {

  :deep(.dx-more-link--title) {
    font-size: 14px;
  }
}
</style>
