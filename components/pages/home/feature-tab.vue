<template>
  <div class="tab-container">
    <dx-tab-view
      label-key="name"
      gap="0px"
      default-key="isDefault"
      api="api/tab/listv1"
    >
    <!--  api="api/tab/index" -->
      <template #tab="{ tab, activeTab }">
        <!-- <recommend-tab-item v-if="tab.type === 'theme'" :item="tab" />
        <tab-item v-else-if="tab.type === 'follow' && activeTab === 0" :item="tab" />
        <tab-item v-else :item="tab" /> -->
        <!-- 关注 -->
        <!-- <tab-follow-item v-if="tab.type === 'follow'" :item="tab"/> -->
        <tab-item v-if="tab.type === 'follow' && activeTab === 0" :item="tab" />
        <!-- 推荐 -->
        <tab-recommend-item v-else-if="tab.type === 'recommend'" :item="tab"/>
        <!-- 正太 shota -->
        <tab-shota-item v-else-if="tab.type === 'theme'" :item="tab"/>
        <!-- 其他 -->
        <tab-common-item v-else :item="tab" :type="tab.type"/>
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
