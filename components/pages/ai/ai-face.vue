<script setup lang="ts">

</script>

<template>
  <div class="container">
    <dx-tab-view
      :is-gtv="true"
      api="api/ai/list_face_cate"
      label-key="name"
      data-key="list"
    >
      <template #tab="{ tab }">
        <dx-hoc-list
          class="dx-grid-2 px-2.2 gap-[9px]"
          api="api/ai/list_face_material"
          :params="{ cate_id: tab.id }"
          :is-gtv="true"
        >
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
  background-image: linear-gradient(to bottom, #36f, #4e3af9 200%);
  width: 110.5px;
  height: 44px;
  border-radius: 32px;

  right: 16px;
}
</style>
