<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const __ = useNuxtApp()
const dating_tabs = [
  {
    title: '待评价',
    is_comment: 0,
  },
  {
    title: '已完成',
    is_comment: 1,
  },
]

const nude_tabs = [
  {
    title: '待评价',
    is_comment: 0,
  },
  {
    title: '已完成',
    is_comment: 1,
  },
]

const { key, activeTab } = useKeepAlive({})

const datingTab = ref(0)
const nudeTab = ref(0)

const { copy } = useClipboard({ legacy: true })

function onCopy(_val: string) {
  copy(_val)
  __.$Toast('复制成功')
}
</script>

<template>
  <div :key="key" class="container">
    <dx-tabs v-model:active="activeTab" theme="line" center>
      <template #nav-left>
        <nuxt-icon
          class="!absolute z-10 text-white left-0 top-0 p-1.5 text-4xl"
          name="arrow-left"
          @click="$router.back"
        />
      </template>
      <!-- <van-tab title="约炮">
        <dx-tabs v-model:active="datingTab" shrink>
          <van-tab v-for="tab in dating_tabs" :title="tab.title">
            <dx-hoc-list
              v-if="key"
              class="dx-grid-1"
              api="api/girl/list_my_buy"
              :params="{ is_comment: tab.is_comment }"
            >
              <template #item="{ item }">
                <dx-link :key="item.id" :to="`/dating/detail?id=${item.id}`">
                  <div class="flex">
                    <div class="w-[100px] flex-shrink-0">
                      <dx-cover class="m-0 aspect-w-3 aspect-h-4" :poster="item.cover" />
                    </div>
                    <div class="ml-1">
                      <div c>
                        {{ item.title }}
                      </div>
                      <div class="text-sm text-base3 my-0.5">
                        <div class="m-0 line-clamp-2">
                          {{ item.desc }}
                        </div>
                        <div class="text-sm mt-1">
                          支付金额：{{ item.buy_price }}金币
                        </div>
                      </div>
                      <div class="grid grid-cols-2 gap-2.5 mt-2">
                        <dx-button
                          v-if="tab.is_comment === 0"
                          to="/user/customer"
                          size="mini"
                          round
                          class="!h-[32px]"
                          @click.stop.prevent
                        >
                          <span class="text-normal font-medium">

                            专属客服
                          </span>
                        </dx-button>
                        <dx-button
                          :to="`/dating/dcomment?id=${item.id}`"
                          :class="{ 'col-start-2': tab.is_comment === 1 }"
                          size="mini"
                          round
                          class="!h-[32px]"
                          color="var(--dx-base2-color)"
                          @click.stop.prevent
                        >
                          <span class="text-normal font-medium">
                            评价
                          </span>
                        </dx-button>
                      </div>
                    </div>
                  </div>
                </dx-link>
              </template>
            </dx-hoc-list>
          </van-tab>
        </dx-tabs>
      </van-tab> -->
      <van-tab title="裸聊">
        <dx-tabs v-model:active="nudeTab" shrink>
          <van-tab v-for="tab in dating_tabs" :title="tab.title">
            <dx-hoc-list
              v-if="key"
              class="dx-grid-1"
              api="api/chat/buy_list"
              :params="{ is_comment: tab.is_comment }"
            >
              <template #item="{ item }">
                <div :key="item.id" class="bg-base2 p-1.5 rounded">
                  <div class="flex">
                    <div class="w-[100px] flex-shrink-0">
                      <dx-cover class="aspect-w-3 aspect-h-4 rounded" :poster="item.info.thumb_url" />
                    </div>
                    <div class="ml-1 flex-1 overflow-hidden">
                      <div>{{ item.info.title }}</div>
                      <div class="text-sm text-base3">
                        <div>ID: {{ item.info_id }}</div>
                        <div>预约时长：{{ item.chatset_id }}分钟</div>
                        <div class="truncate">
                          附加项目：{{ item.extend }}
                        </div>
                        <div class="text-sm">
                          支付金额：{{ item.coin }}金币
                        </div>
                        <div class="text-primary my-0.5">
                          联系方式：
                          <span
                            v-for="(_chat, index) in item.chat_contact"
                            :key="index"
                            class="text-primary"
                            @click="onCopy(_chat.val)"
                          >
                            <span>{{ _chat.name }}：</span> {{ _chat.val }} <span class="ml-0.5">(点击复制)</span>
                          </span>
                        </div>
                      </div>
                      <div v-if="tab.is_comment === 0" class="grid grid-cols-2 gap-3.5 mt-2.5">
                        <dx-button
                          v-if="item.status === 2 && item.is_comment === 0"
                          :to="`/dating/dcomment?id=${item.id}&type=2`"
                          round
                          size="mini"
                          class="!h-[32px] col-start-2"
                        >
                          <span class="text-normal font-medium">
                            评论
                          </span>
                        </dx-button>
                        <template v-else>
                          <dx-button
                            to="/user/customer"
                            size="mini"
                            round
                            class="!h-[32px]"
                          >
                            <span class="text-normal font-medium">
                              专属客服
                            </span>
                          </dx-button>

                          <dx-button
                            color="var(--dx-base2-color)"
                            round
                            size="mini"
                            class="!h-[32px]"
                          >
                            <span class="text-normal font-medium">

                              {{ item.status_str }}
                            </span>
                          </dx-button>
                        </template>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </dx-hoc-list>
          </van-tab>
        </dx-tabs>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style scoped></style>
