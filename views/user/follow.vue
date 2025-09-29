<script setup lang="ts">
const route = useRoute()

const { key } = useKeepAlive({

})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-hoc-list
      api="/api//users/followed"
      class="dx-grid-1"
      :is-gtv="true"
      :params="{
        uid: route.query.uid,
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
