<script setup lang="ts">
const props = defineProps<{
  active: boolean
}>()
const { com_sort_tab } = useGlobalStore()

const audio_active_tab = ref(0)
</script>

<template>
  <dx-tab-view
    label-key="name"
    api="api/audio/home"
    gap="0"
  >
    <template #tab="{ tab, isRec, activeTab }">
      <dx-resource-list
        v-if="tab.type !== 'follow'"
        :api="tab.api_list"
        resource-type="audio"
        :tabs="isRec ? [] : com_sort_tab"
        :params="{ ...tab.params_list, size: isRec ? 5 : 12 }"
        :is-recommend="isRec"
        :active="props.active"
      >
        <template v-if="isRec" #config="{ data }">
          <div class="my-1 flex items-center justify-around">
            <template v-for="(item) in data">
              <dx-link v-if="navigate(item.type)" class="flex-col-center mr-1" :to="navigate(item.type)">
                <div class="h-3.5 w-3.5 rounded-full">
                  <dx-image :src="item.icon" />
                </div>
                <div class="my-0.5">
                  {{ item.title }}
                </div>
              </dx-link>

              <dx-link
                v-else
                :to="`/series?_type=audio&${format_url_params({
                  ...item.param,
                  title: item.title,
                  api: item.api,
                })}`"
                class="flex-col-center mr-1"
              >
                <div class="h-3.5 w-3.5 rounded-full">
                  <dx-image :src="item.icon" />
                </div>
                <div class="my-0.5">
                  {{ item.title }}
                </div>
              </dx-link>
            </template>
          </div>
        </template>
        <template #list="{ items }">
          <template v-if="isRec">
            <div v-for="(group, index) in items" :key="index" class="mb-1.5">
              <dx-more-link
                class="mb-1 px-1"
                :title="group.title"
                icon="arrow-right"
                sticky
                :to="`/series?_type=audio&${format_url_params({
                  ...group.api_params,
                  title: group.title,
                  has_sort: group.has_sort,
                  has_follow: group.has_follow,
                  is_follow: group.is_follow,
                  api: group.more_api,
                })}`"
              />

              <div v-if="group.show_style === 3" class="px-1">
                <dx-x-list>
                  <div class="flex">
                    <div v-for="item in group.list.slice(0, group.show_max)" :key="item.id" class="mr-1 w-[110px]">
                      <audio-item :key="item.id" :item="item" />
                    </div>
                  </div>
                </dx-x-list>
              </div>
              <div v-else class="mb-1" :class="get_display_style(group.show_style, 'dx-grid-3')">
                <audio-item
                  v-for="item in group.list.slice(0, group.show_max)"
                  :key="item.id"
                  :item="item"
                />
              </div>
            </div>
          </template>
          <div v-else class="dx-grid-3 gap-1">
            <audio-item v-for="item in items" :key="item.id" :item="item" />
          </div>
        </template>
      </dx-resource-list>
      <template v-else>
        <dx-tabs
          v-if="activeTab === 0"
          v-model:active="audio_active_tab"
          center
          class="novel-tabs text-medium -mt-2"
          gap="8px"
        >
          <van-tab title="有声">
            <dx-hoc-list api="api/audio/list_follow_audio" class="dx-grid-3">
              <template #item="{ item }">
                <audio-item :item type="card" />
              </template>
            </dx-hoc-list>
          </van-tab>
          <van-tab title="系列">
            <dx-hoc-list api="api/audio/list_follow_series" class="dx-grid-1">
              <template #item="{ item }">
                <SeriesItem
                  :key="item.id"
                  type="audio"
                  api="api/audio/list_follow_series"
                  :to="`/series?_type=audio&${format_url_params({
                    ...item.api_params,
                    title: item.title,
                    has_sort: item.has_sort,
                    has_follow: item.has_follow,
                    is_follow: item.is_follow,
                  })}`"
                  v-bind="{
                    ...item,
                    title: item.title,
                    workNum: item.works_num,
                    follow: item.follow_num,
                    poster: item.thumb,
                  }"
                />
              </template>
            </dx-hoc-list>
          </van-tab>
        </dx-tabs>
      </template>
    </template>
  </dx-tab-view>
</template>

<style scoped>

</style>
