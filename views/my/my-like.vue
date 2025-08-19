<script setup lang="ts">
const __ = useNuxtApp()

const group_id = ref<string | number | undefined>('')

const groups = computed(() => {
  return __.$Store.user.videoGroups
})

function setGroup(_group_id?: string | number) {
  if (_group_id === group_id.value) {
    group_id.value = ''
  }
  else {
    group_id.value = _group_id
  }
}

const router = useRouter()
function showGroup() {
  router.push('/group/add')
}

const { key, activeTab } = useKeepAlive({
  reset: () => {
    close()
  },
})

onBeforeMount(() => {
  __.$Store.user.getVideoGroups()
})
</script>

<template>
  <div :key="key" class="container">
    <dx-tabs v-if="key" v-model:active="activeTab" class="first-no-padding">
      <template #nav-bottom>
        <div v-show="activeTab === 0" class="mb-1 flex flex-wrap gap-1.5 px-1">
          <van-tag
            class="!px-1 !py-0.5"
            plain
            round
            :type="group_id ? undefined : 'primary'"
            @click="setGroup()"
          >
            全部
          </van-tag>
          <van-tag
            v-for="(item, index) in groups"
            :key="index"
            class="!px-1 !py-0.5"
            plain
            round
            :type="item.id === group_id ? 'primary' : undefined"
            @click="setGroup(item.id)"
          >
            {{ item.name }}
          </van-tag>
          <van-tag
            plain
            round
            class="!px-1 !py-0.5"
            @click="showGroup"
          >
            <van-icon name="edit" />
            自定义
          </van-tag>
        </div>
      </template>
      <van-tab title="长视频">
        <dx-hoc-list class="dx-grid-2" api="api/mvList/userLike" :params="{ group_id, type: 'long' }">
          <template #item="{ item }">
            <video-card :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
      <van-tab title="短视频">
        <dx-hoc-list class="dx-grid-2" api="api/mvList/userLike" :params="{ type: 'small' }">
          <template #item="{ item, items, index, page }">
            <video-tiktok-item
              :item
              :index
              :list="items"
              :params="{ page }"
            />
          </template>
        </dx-hoc-list>
      </van-tab>
      <van-tab title="黑料">
        <dx-hoc-list class="dx-grid-1 gap-1" api="api/contents/list_my_favorite">
          <template #item="{ item }">
            <scandalous-list-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
      <van-tab title="漫画">
        <dx-hoc-list class="dx-grid-3 gap-1" api="api/comic/list_favorite">
          <template #item="{ item }">
            <cartoon-item :key="item.id" :size="4.12" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>

      <van-tab title="黄游">
        <dx-hoc-list class="dx-grid-2" api="api/porngame/list_favorite">
          <template #item="{ item }">
            <game-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
      <van-tab title="色图">
        <dx-hoc-list class="dx-grid-2" api="api/picture/list_favorite">
          <template #item="{ item }">
            <sexy-photo-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
      <van-tab title="小说">
        <dx-hoc-list class="dx-grid-1" api="api/novel/list_favorite">
          <template #item="{ item }">
            <novel-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
      <van-tab title="有声">
        <dx-hoc-list class="dx-grid-2" api="api/audio/list_favorite">
          <template #item="{ item }">
            <audio-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
      <van-tab title="圈子">
        <dx-hoc-list class="dx-grid-1" api="api/community/list_favorite">
          <template #item="{ item }">
            <PostItem :key="item.id" :show-comment="false" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
      <!-- <van-tab title="约炮">
        <dx-hoc-list class="dx-grid-1" api="api/girl/list_my_like">
          <template #item="{ item }">
            <yuepao-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab> -->
      <van-tab title="裸聊">
        <dx-hoc-list class="dx-grid-2" api="api/chat/favorite_list">
          <template #item="{ item }">
            <nude-item :key="item.id" :item="item" />
          </template>
        </dx-hoc-list>
      </van-tab>
    </dx-tabs>
  </div>
</template>

<style lang="postcss" scoped>

</style>
