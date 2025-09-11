<template>
  <div :key="key" class="container px-1.5">
    <dx-list
      :loading="loading"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :pull-down-refresh="refresh"
    >
      <dx-link
        class="msg-item flex items-center mt-2.5"
        v-for="item in listData"
        :to="`/my/notice-detail?type=${item.type}&title=${item.title}`"
      >
        <img class="size-[60px] mr-0.5" :src="msgType[item.type].icon" alt="">
        <div class="flex-1">
          <div class="text-xl text-base3">{{ item.title }}</div>
          <div class="flex justify-between text-base text-base8">
            <div>{{ item.content ? item.content : msgType[item.type].msg }}</div>
            <div>{{ item.date }}</div>
          </div>
        </div>
      </dx-link>
    </dx-list>
  </div>
</template>

<script setup lang="ts">
import type { NoticeItem } from '~/types/my-type'
import fansIcon from '~/assets/images/my/ic_msg_fans.png'
import conmentIcon from '~/assets/images/my/ic_msg_like.png'
import lickIcon from '~/assets/images/my/ic_msg_comment.png'
import serviceIcon from '~/assets/images/my/ic_customer_service.png'

const __ = useNuxtApp()
const msgType: Record<number, any> = {
  2: {
    msg: '暂无新粉丝',
    icon: fansIcon
  },
  1: {
    msg: '暂无评论消息',
    icon: conmentIcon
  },
  5: {
    msg: '暂无新点赞',
    icon: lickIcon
  },
  3: {
    msg: '暂无系统消息',
    icon: serviceIcon
  }
}
const {
  listData,
  loading,
  isEmpty,
  isEnd,
  execute,
  reset,
  refresh,
} = useFetchGtvList<NoticeItem>({
  api: 'api/message/mine',
  params: { }
})

const { key } = useKeepAlive({
  active() {
    execute()
  },
  reset
})
</script>
