<script setup lang="ts">
const route = useRoute()
const userStore = useUserStore()

const { key } = useKeepAlive({

})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-hoc-list
      api="/api/club/items"
      class="dx-grid-1"
      :params="{
        uuid: route.query.uuid || userStore.u.uuid,
      }"
    >
      <template #item="{ item }">
        <user-item
          :key="item.user?.uuid"
          :item="{
            ...item.user,
            nickname: item.club.name,
            videos_count: item.club.videos_count,
            followed_count: item.club.count,
          }"
        >
          <template #right>
            <dx-button :to="`/user/fan-group?id=${item.club_id}`" class="!h-3.5">
              续费粉丝团
            </dx-button>
          </template>
        </user-item>
      </template>
    </dx-hoc-list>
  </div>
</template>
