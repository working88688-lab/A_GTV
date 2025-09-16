<template>
  <div class="tab-container">
    <dx-tab-view
      label-key="name"
      gap="0px"
      default-key="isDefault"
      api="/api/tabnew/index"
      :is-gtv="true"
    >
      <!--  api="api/tab/listv1" api/tab/index -->
      <template #tab="{ tab }">
        <!-- 关注 -->
        <tab-follow-item v-if="tab.type === 1" :item="tab" />
        <!-- 推荐 -->
        <tab-recommend-item v-else-if="tab.type === 0" :item="tab" />
        <!-- 正太 shota -->
        <tab-shota-item v-else-if="tab.type === 3" :item="tab" />
        <!-- 其他 -->
        <tab-common-item v-else :item="tab" :type="tab.type" />
      </template>
    </dx-tab-view>
  </div>
</template>

<style lang="postcss" scoped>
.tab-container {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
  position: relative;
}
</style>
