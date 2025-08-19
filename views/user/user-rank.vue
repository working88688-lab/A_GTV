<script setup lang="ts">
const route = useRoute()

const { setNavbarTitle } = useNavbarTitle()

const { key, activeTab } = useKeepAlive({
  reset: () => {

  },

  active() {
    setNavbarTitle(route.query.title as string)
  },
})

const tabs = [
  {
    title: '日榜',
    className: 'dx-grid-1',
    api: 'api/RankList/getFollowedRankDaily',
  },
  {
    title: '周榜',
    className: 'dx-grid-1',
    api: 'api/RankList/getFollowedRankWeek',
  },

  {
    title: '月榜',
    className: 'dx-grid-1',
    api: 'api/RankList/getFollowedRankMonthly',
  },
]
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <!-- 新人榜 -->
    <div v-if="route.query.type === 'new'">
      <dx-tabs v-model:active="activeTab" center theme="line" gap="8px">
        <van-tab title="最新">
          <dx-hoc-list class="dx-grid-1" api="api/RankList/getNewerRank" :pullup="false" :params="{ type: 'new' }">
            <template #item="{ item, index }">
              <div :key="item.id" class="flex items-center">
                <span class="min-w-4 text-center">{{ index + 1 }}</span>
                <div class="size-4.5 flex-shrink-0 mr-1">
                  <dx-image class="rounded-full" :src="item.thumb" />
                </div>
                <div>
                  <div>{{ item.nickname }}</div>
                  <div class="text-sm text-base3">
                    {{ item.videos_count }}作品
                  </div>
                </div>
                <div class="ml-auto">
                  {{ item.date }}
                </div>
              </div>
            </template>
          </dx-hoc-list>
        </van-tab>
        <van-tab title="最热">
          <dx-hoc-list class="dx-grid-1" api="api/RankList/getNewerRank" :pullup="false" :params="{ type: 'hot' }">
            <template #item="{ item, index }">
              <div :key="item.id" class="flex items-center">
                <span class="min-w-4 text-center">{{ index + 1 }}</span>
                <div class="size-4.5 flex-shrink-0 mr-1">
                  <dx-image class="rounded-full" :src="item.thumb" />
                </div>
                <div>
                  <div>{{ item.nickname }}</div>
                  <div class="text-sm text-base3">
                    {{ item.videos_count }}作品
                  </div>
                </div>
                <div class="ml-auto">
                  {{ item.date }}
                </div>
              </div>
            </template>
          </dx-hoc-list>
        </van-tab>
      </dx-tabs>
    </div>
    <!-- 最赚钱 -->
    <rank-group v-if="route.query.type === 'profit'" api="api/RankList/getGoldRank">
      <template #top1="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
      <template #top2="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
      <template #top3="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
      <template #header="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.videos_count) }}作品</span>
      </template>

      <template #right="{ item }">
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
    </rank-group>
    <!-- 土豪吧 -->
    <rank-group v-if="route.query.type === 'rich'" api="api/RankList/getPayRank">
      <template #top1="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
      <template #top2="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
      <template #top3="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
      <template #header="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.videos_count) }}作品</span>
      </template>
      <template #right="{ item }">
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.gold_total) }}汤币</span>
      </template>
    </rank-group>
    <!-- 粉丝榜 -->
    <rank-group v-if="route.query.type === 'fans'" :tabs="tabs">
      <template #top1="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.followed_count) }}粉丝</span>
      </template>
      <template #top2="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.followed_count) }}粉丝</span>
      </template>
      <template #top3="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.followed_count) }}粉丝</span>
      </template>
      <template #header="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.videos_count) }}作品</span>
      </template>
      <template #right="{ item }">
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.followed_count) }}粉丝</span>
      </template>
    </rank-group>
    <!-- 人气榜 -->
    <rank-group v-if="route.query.type === 'popular'" api="api/RankList/getPlayRank">
      <template #top1="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.num) }}次播放</span>
      </template>
      <template #top2="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.num) }}次播放</span>
      </template>
      <template #top3="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-primary">{{ $Utils.formatNumber(item.num) }}次播放</span>
      </template>
      <template #header="{ item }">
        <p>{{ item.nickname }}</p>
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.videos_count) }}作品</span>
      </template>

      <template #right="{ item }">
        <span class="text-base3 text-sm">{{ $Utils.formatNumber(item.num) }}次播放</span>
      </template>
    </rank-group>
  </div>
</template>

<style scoped>

</style>
