<script setup lang="ts">

</script>

<template>
  <div class="container">
    <dx-tab-view api="api/ai/list_face_cate" label-key="name">
      <template #tab="{ tab }">
        <dx-hoc-list class="dx-grid-2" api="api/ai/list_face_material" :params="{ cate_id: tab.id }">
          <template #item="{ item }">
            <face-item :item="item" />
          </template>
        </dx-hoc-list>
      </template>
    </dx-tab-view>
  </div>
</template>

<style lang="postcss">
.van-floating-bubble.custom-face-bubble {
  width: 84px;
  height: 34px;
  border-radius: 50px;
}
</style>
