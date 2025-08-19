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
  <dx-link class="rounded-sm bg-base1 p-1" :to="props.isLink ? `/post/detail?id=${item.id}` : undefined">
    <div class="mb-0.5 line-clamp-2 text-xl">
      <span v-if="item.is_best" class="is-essence text-mini">精华</span>
      <span v-if="item.set_top" class="is-top text-mini">置顶</span>
      <span v-if="item.is_feature" class="is-good post-tag-item text-tiny">精品</span>
      <span v-if="item.type === 1" class="is-vip post-tag-item text-tiny">VIP</span>
      <span v-if="item.type === 2" class="is-coin post-tag-item text-tiny">金币</span>
      <span v-if="item.is_original" class="is-original post-tag-item text-tiny">原创</span>
      {{ item.title }}
    </div>
    <div v-if="item.content" class="mb-0.5 line-clamp-2 text-[#acacac]">
      {{ item.content }}
    </div>
    <div class="mb-1 flex">
      <dx-media-preview
        :images="item.imgs"
        :num="item.photo_num"
        :videos="item.videos"
        :show-mask="true"
      />
    </div>
    <div v-if="topcis.length" class="flex flex-wrap">
      <dx-tag
        v-for="(item, index) in topcis"
        :key="index"
        :to="`/post/topic?id=${item.id}&title=${item.name}`"
        class="mr-0.5 !bg-[#2d2d2d]"
        :text="item.name"
        @click.stop
      />
    </div>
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
          :like="item.is_like"
          :likes="item.like_num"
          :size="0.54"
          :params="params"
          :api="POST_LIKE"
          :use-toast="false"
          align="row"
          icon="like-o"
          active-icon="like"
          @success="onLike"
        />
      </template>
    </bottom-action>
  </dx-link>
</template>

<style lang="postcss" scoped>
@import '@styles/post.css';

.post-tag-item {
  padding: 2px 6px;
  border-radius: 2px;
  width: 32px;
  text-align: center;
  white-space: nowrap;
  box-sizing: border-box;
  margin-right: 4px;
}

.is-good {
  color: #ff1086;
  border: 1px  solid #ff1086;
  background: rgba(255,16,134, 0.1);
}

.is-vip {
  color: #577bec;
  border: 1px  solid #577bec;
  background: rgba(87,123,236, 0.1);
}

.is-coin {
  background: rgba(245, 215, 20, 0.1);
  color: #f5d714;
  border: 1px  solid #f5d714;

}
.is-original {
  background-color: rgba(58, 224, 25, 0.1);
  color: #3ae019;
  border: 1px  solid #3ae019;

}
</style>
