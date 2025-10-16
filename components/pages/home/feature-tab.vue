<template>
  <div class="tab-container mt-2.2">
    <dx-tab-view
      label-key="name"
      gap="18px"
      api="/api/tabnew/index"
      :is-gtv="true"
    >
      <!--  api="api/tab/listv1" api/tab/index -->
      <template #tab="{ tab }">
        <!-- 关注 -->
        <tab-follow-item v-if="tab.type === 1" :item="tab" />
        <!-- 正太 shota -->
        <dx-webview v-else-if="tab.type === 3" :key="tab.h5_url" :url="tab.h5_url" />
        <!-- 推荐 和 其他 -->
        <tab-recommend-item v-else :item="tab" />
        <!-- 其他 -->
        <!-- <tab-common-item v-else :item="tab" :type="tab.type" /> -->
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
