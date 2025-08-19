<script setup lang="ts">
const route = useRoute()

const { key } = useKeepAlive({

})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-hoc-list
      api="/api/user/followed"
      class="dx-grid-1"
      :params="{
        uuid: route.query.uuid,
      }"
    >
      <template #item="{ item }">
        <user-item
          :key="item.user?.uuid"
          :item="{
            ...item,
            is_follow: item.doubleFollow,
          }"
        />
      </template>
    </dx-hoc-list>
  </div>
</template>
