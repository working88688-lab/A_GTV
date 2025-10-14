<script setup lang="ts">
import type { PostItem } from '~/types'

const props = withDefaults(
  defineProps<{
    item: PostItem
    isLink?: boolean
  }>(),
  {
    isLink: true,
  },
)

const __ = useNuxtApp()

const params = ref({
  type: props.item.is_like ? 'unset' : 'set',
  id: props.item.id,
})
function onLike(_item: any) {
  params.value.type = _item.isLike ? 'unset' : 'set'
}

const topcis = computed(() => {
  const { topics, topic_ids } = props.item || {}

  const topic_id_arr = topic_ids.split(',')
  const topics_title_arr = topics.split(',')

  const _topics: Array<{ id: string, name: string }> = []
  const len = topic_id_arr.length
  for (let i = 0; i < len; i++) {
    _topics.push({
      id: topic_id_arr[i],
      name: topics_title_arr[i],
    })
  }
  return _topics
})
</script>

<template>
  <dx-link class="rounded-sm py-2.5 post-border" :to="props.isLink ? `/post/detail?id=${item.id}` : undefined">
    <div class="user-info flex items-center justify-between">
      <div class="flex-center">
        <dx-avatar :item="item?.user" :size="1.17" class="mr-0.5" />
        <div class="info text-base6 text-sm ml-0.5">
          <div>
            <b class="text-xl text-base13 mr-[6.3px]">{{ item?.user?.nickname }}</b>
            <span>粉丝·678.8w</span>
          </div>
          <p>{{ item.created_at || item.updated_at }}</p>
        </div>
      </div>

      <dx-btn-follow :key="item?.user?.uid" :attention="item?.user?.is_attention ? 1 : 0" :uid="item?.user?.uid">
        <template #default="{ text }">
          <dx-button class="gz_btn" round>
            {{ text }}
          </dx-button>
        </template>
      </dx-btn-follow>
    </div>

    <div class="user_tips line-clamp-2 text-normal my-1">
      简介：{{ item?.content || '他还没有自我介绍～' }}
      <!-- <span v-if="item?.content?.length > 33" class="text-sm text-primary">展开</span> -->
    </div>

    <div class="flex-center gap-1 mb-1">
      <dx-image />
      <dx-image />
    </div>

    <div v-if="item.topic" class="flex flex-wrap">
      <dx-tag
        :key="item?.topic.id"
        :to="`/post/topic?id=${item?.topic.id}&title=${item?.topic.name}`"
        class="post-tag-item mr-0.5 !bg-[#303345]"
        :text="item?.topic.name"
        @click.stop
      />
    </div>

    <div class="number-info flex items-center justify-between mt-1 text-base6 text-sm">
      <bottom-action
        class="text-sm text-base3"
        :view-num="item.view_num"
        :comment-num="item.comment_num"
        :item="item"
      >
        <template #like>
          <dx-btn-like
            :id="item.id"
            class="tt_num_item"
            :like="item.is_follow === 1"
            :likes="item.like_num"
            :size="0.54"
            :params="params"
            api="/api/community/like_post"
            :use-toast="false"
            align="row"
            @success="onLike"
          />
        </template>
      </bottom-action>
    </div>
  </dx-link>
</template>

<style lang="postcss" scoped>
.post-border {
  border-bottom: 1px solid #383a47;

  &:first-child {
    padding-top: 0;
  }
}

.gz_btn {
  height: 22px;

  :deep(.van-button__text) {
    font-size: 12px;
  }
}

.number-info {

  .number-item {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}
</style>
