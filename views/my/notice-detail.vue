<template>
  <div class="container">
    <dx-list
      :loading="loading"
      :is-empty="isEmpty"
      :is-end="isEnd"
      :pull-down-refresh="refresh"
    >
      <!-- 评论 -->
      <template v-if="Number(route.query.type) === 1">
        <div class="px-1.5 py-2.1 text-base3 flex-col" v-for="item in listData">
          <dx-avatar-info :item="item.user" :avatar-props="{size: 1.33}">
            <template #nickname>
              <p class="text-xl">
                {{ item.user?.nickname }} 
                <span class="text-base8 text-sm ml-1">评论了您～</span>
              </p>
            </template>
            <template #desc>
              <p class="text-base text-base8 mt-0.5">{{ item.created_at }}</p>
            </template>
          </dx-avatar-info>
          <p class="text-default py-2.1">{{ item.description }}</p>
          <dx-stack-link
            v-if="item.mv"
            :id="item.mv.id"
            :item="item.mv"
            class="w-full mv-box flex-center"
          >
            <div class="w-[216px] px-1.5 text-sm">{{ item.mv.title }}</div>
            <dx-cover class="flex-1 w-full h-full" :poster="item.cover_thumb_url" />
          </dx-stack-link>
        </div>
      </template>

      <!-- 新粉 -->
      <template v-else-if="Number(route.query.type) === 2">
        <div class="px-1.5 py-2.1 text-base3 flex-center" v-for="item in listData">
          <dx-avatar-info class="flex-1" :item="item.user" :avatar-props="{size: 1.33}">
            <template #nickname>
              <p class="text-xl">
                {{ item.user?.nickname }} 
                <span class="text-base8 text-default ml-2.5">关注了您～</span>
              </p>
            </template>
            <template #desc>
              <p class="text-base text-base8 mt-0.5">{{ item.created_at }}</p>
            </template>
          </dx-avatar-info>
          <!-- 关注 -->
          <dx-btn-follow
            class="ml-1.5"
            :attention="item.user.is_attention"
            :uid="item.user.uid"
            symbol="+"
          >
            <template #default="{ text, follow }">
              <dx-button
                class="flex !h-[28px] items-center !text-tiny"
                :class="{
                  'text-base11': follow,
                }"
              >
                {{ text }}
              </dx-button>
            </template>
          </dx-btn-follow>
        </div>
      </template>

      <!-- 喜欢 -->
      <template v-else-if="Number(route.query.type) === 5">
        <div class="px-1.5 py-2.1 text-base3 flex-col" v-for="item in listData">
          <dx-avatar-info :item="item.user" :avatar-props="{size: 1.33}">
            <template #nickname>
              <p class="text-xl">
                {{ item.title }} 
              </p>
            </template>
            <template #desc>
              <p class="text-base text-base8 mt-0.5">{{ item.created_at }}</p>
            </template>
          </dx-avatar-info>
          <p class="text-default py-2.1">{{ item.description }}</p>
          <dx-stack-link
            v-if="item.mv"
            :id="item.mv.id"
            :item="item.mv"
            class="w-full mv-box flex-center"
          >
            <div class="w-[216px] px-1.5 text-sm">{{ item.mv.title }}</div>
            <dx-cover class="flex-1 w-full h-full" :poster="item.cover_thumb_url" />
          </dx-stack-link>
        </div>
      </template>

      <!-- 其他 -->
      <template v-else>
        <div class="px-1.5 py-2.1 text-base3 flex-col" v-for="item in listData">
          <p class="text-center text-base8 text-sm mb-[0.35rem]">{{ item.created_at }}</p>
          <div class="flex-center">
            <img class="size-[36px] mr-1" src="~/assets/images/my/ic_customer_service.png" alt="">
            <p class="flex-1 px-1.5 py-2.1 bg-base10 rounded-sm">{{ item.description }}</p>
          </div>
        </div>
      </template>
      
    </dx-list>
  </div>
</template>

<script setup lang="ts">
const __ = useNuxtApp()
const route = useRoute()
const globalStore = useGlobalStore()

const {
  listData,
  loading,
  isEmpty,
  isEnd,
  execute,
  reset,
  refresh,
} = useFetchGtvList<any>({
  api: 'api/message/list',
  params: { 
    type: route.query.type,
    limit: 15
  },
  success() {
    // listData.value = [
    //   {
    //     user: {
    //       uid: 1,
    //       avatar_url: 'avatar_url',
    //       nickname: 'nickname',
    //       is_attention: false
    //     },
    //     created_at: 'created_at',
    //     description: 'description',
    //     title: 'title',
    //     mv: {
    //       id: 1,
    //       title: '32132',
    //       cover_thumb_url: '32321'
    //     }
    //   }
    // ]
  }
})

onMounted(() => {
  execute()
  globalStore.setNavbarTitle((route.query.title as string) || '')
})
onUnmounted(() => {
  globalStore.setNavbarTitle('')
})

</script>


<style lang="less" scoped>
.mv-box {
  height: 2.22rem;
  border-radius: 0.111rem;
  background: var(--dx-base10-color);
}
</style>
