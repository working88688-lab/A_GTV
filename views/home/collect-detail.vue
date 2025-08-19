<script setup lang="ts">
const route = useRoute()

useNavbarTitle()

const { key } = useKeepAlive({

})
</script>

<template>
  <div :key="key" class="container">
    <dx-hoc-list
      class="dx-grid-1 pb-2"
      :pullup="false"
      api="api/compilation/mvlist"
      :params="{ id: route.query.id }"
    >
      <template #item="{ item, items, index }">
        <select-video
          :key="item.id"
          :mv-type="item.mv_type === 1 ? 4 : 1"
          :list="items.filter(item => item.mv_type === 1)"
          :item="item"
          :index
        />
      </template>
    </dx-hoc-list>
  </div>
</template>
