<script setup lang="ts">
import type { NudeItem } from '@types'

const { key, activeTab } = useKeepAlive({})

const tabs = [
  {
    title: '待审核',
    type: -1,
  },
  {
    title: '上架',
    type: 1,
  },
  {
    title: '下架',
    type: 0,
  },
]
const __ = useNuxtApp()

const store_girl_set = __.$Api.createApi({
  url: 'api/chat/store_girl_set',
  axiosConfig: {
    showSuccess: false,
  },
})

const listRefs = useTemplateRef<any[]>('list')

const router = useRouter()
const dynamicStore = useDynamicStore()
function navigate(item: NudeItem) {
  dynamicStore.update_cache(CACHE_KEY.CHAT_EDIT_ITEM, item)
  router.push(`/dating/nude-edit?id=${item.id}`)
}

function update(item: NudeItem) {
  store_girl_set({
    id: `${item.id}`,
    action: item.status === 1 ? 'down' : 'up',
  }).then(() => {
    listRefs.value?.forEach?.((element) => {
      element?.refresh_data()
    })
  })
}
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-navbar title="裸聊管理">
      <template #right>
        <dx-link class="!absolute block !w-[45px] flex-shrink-0 right-1 top-1" to="/dating/nude-publish">
          <img class="!h-auto !w-[45px]" src="~/assets/images/home/header/publishIcon.png">
        </dx-link>
      </template>
    </dx-navbar>

    <div class="scroll-container">
      <dx-tabs v-model:active="activeTab" theme="line" gap="8px">
        <van-tab v-for="tab in tabs" :title="tab.title">
          <dx-hoc-list ref="list" api="api/chat/store_girl" class="dx-grid-1" :params="{ type: tab.type }">
            <template #item="{ item }">
              <div :key="item.id" class="bg-base2 p-1.5 rounded">
                <div class="flex">
                  <div class="w-[100px] flex-shrink-0">
                    <dx-cover class="aspect-w-3 aspect-h-4 rounded" :poster="item.thumb_url" />
                  </div>
                  <div class="ml-1 flex-1 overflow-hidden">
                    <div class="mb-0.5">
                      {{ item.title }}
                    </div>
                    <div class="text-sm text-base3">
                      <div class="truncate mb-0.5">
                        个人资料 {{ item.girl_age }}岁/{{ item.girl_height }}cm/{{ item.girl_weight }}kg/{{ item.girl_cup }}罩杯
                      </div>

                      <div class="mb-0.5">
                        价格：{{ item.per_minute_price }}金币/分钟
                      </div>
                      <div class="truncate mb-0.5">
                        服务项目：{{ item.girl_service_type }}
                      </div>
                      <div>是否露脸：{{ item.type === 1 ? '是' : '否' }}</div>
                    </div>
                    <div v-if="tab.type === -1" class="flex justify-end">
                      <dx-button color="var(--dx-base2-color)" round class="!h-[32px]">
                        <span class="text-normal font-medium">
                          待审核
                        </span>
                      </dx-button>
                    </div>
                    <div v-else class="grid grid-cols-2 gap-3 mt-2.5">
                      <dx-button size="mini" round class="!h-[32px]" @click="navigate(item)">
                        <span class="text-normal font-medium">
                          编辑
                        </span>
                      </dx-button>

                      <dx-button color="var(--dx-base2-color)" round size="mini" class="!h-[32px]" @click="update(item)">
                        <span class="text-normal font-medium">
                          {{ tab.type === 1 ? '下架' : '上架' }}
                        </span>
                      </dx-button>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </dx-hoc-list>
        </van-tab>
      </dx-tabs>
    </div>
  </div>
</template>

<style scoped>

</style>
