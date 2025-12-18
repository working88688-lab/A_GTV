<template>
  <dx-resource-list
    api="/api/cartoon/construct"
    fields="list"
    ad-key="anime"
    ad-name="动漫"
  >
    <template #config="{ data }">
      <div class="my-1 flex items-center justify-around">
        <template v-for="(item) in data">
          <dx-link class="flex-col-center mr-1" :to="`/category?title=动漫分类&type=anime&_type=${item.type}&key=${item.key}`">
            <div class="rounded-full">
              <dx-image :src="item.icon" />
            </div>
            <div class="my-0.5">
              {{ item.name }}
            </div>
          </dx-link>
        </template>
      </div>
    </template>
    <template #list="{ items }">
      <div v-for="(group, index) in items" :key="index" class="mb-1.5">
        <dx-more-link
          class="mb-1 px-1"
          :title="group.title"
          icon="arrow-right"
          sticky
          :to="`/series?_type=anime&${format_url_params({
                  has_sort: '1',
                  title: group.title,
                  tab_id: group.id,
                  api: group.more_api,
                  ...group.api_params
                })}`"
        />

        <div v-if="group.show_style === 'H-1*N'" class="px-1">
          <dx-x-list>
            <div class="flex">
              <div v-for="item in group.list.slice(0, group.show_max)" :key="item.id" class="mr-1 w-[100px]">
                <anime-item
                  :key="item.id"
                  :item="item"
                />
              </div>
            </div>
          </dx-x-list>
        </div>
        <div v-else class="mb-1" :class="group.show_style === 'V-3*N' ? 'dx-grid-3' : 'dx-grid-2'">
          <anime-item
            v-for="item in group.list.slice(0, group.show_max)"
            :key="item.id"
            :size="4.1"
            :item="item"
          />
        </div>
      </div>
    </template>
  </dx-resource-list>
</template>

<style scoped>

</style>
<script setup lang="ts">
</script>
