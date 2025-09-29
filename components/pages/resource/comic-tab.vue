<script setup lang="ts">
const { com_sort_tab } = useGlobalStore()
</script>

<template>
  <dx-resource-list
    api="/api/manhua/index"
    is-gtv
  >
    <template #config="{ data }">
      <div class="my-1 flex items-center justify-around">
        <template v-for="(item) in data">
          <dx-link class="flex-col-center mr-1" :to="`/category?title=漫画分类&type=comic&_type=${item.type}&key=${item.key}`">
            <div class="h-3.5 w-3.5 rounded-full">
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
            :title="group.tab_name"sss
            icon="arrow-right"
            sticky
            :to="`/series?_type=comic&${format_url_params({
                  has_sort: '1',
                  title: group.tab_name,
                  tab_id: group.tab_id
                })}`"
          />
          
          <div v-if="group.show_style === 'H-1*N'" class="px-1">
            <dx-x-list>
              <div class="flex">
                <div v-for="item in group.items.slice(0, group.show_number)" :key="item.id" class="mr-1 w-[100px]">
                  <cartoon-item title-one-line :size="4.1" :item="item"/>
                </div>
              </div>
            </dx-x-list>
          </div>
          <div v-else class="mb-1" :class="group.show_style === 'V-3*N' ? 'dx-grid-3' : 'dx-grid-2'">
            <cartoon-item
              v-for="item in group.items.slice(0, group.show_number)"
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
