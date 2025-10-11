<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    placeholder?: string
    index?: number
  }>(),
  {
    placeholder: '可搜索用户/视频/喜好',
    index: 0,
  },
)

const __ = useNuxtApp()
</script>

<template>
  <div class="searchHeader">
    <!-- logo -->
    <img class="icon-logo" src="~/assets/images/logo.png" alt="">

    <!-- search -->
    <div class="searchHeader-input flex flex-1 items-center" @click="__.$NavigateTo(`/search?_index=${props.index}`)">
      <span>{{ placeholder }}</span>
      <img src="~/assets/images/search.png">
    </div>

    <!-- filter -->
    <div class="filter_box" @click="__.$NavigateTo(`/home/filter-page?type=1`)">
      <img src="~/assets/images/home/header/filter.png" class="icon_filter">
      <span>筛选</span>
    </div>

    <slot name="prepend" />
  </div>
</template>

<style lang="postcss" scoped>
.searchHeader {
  background-color: transparent;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  height: 32px;
  gap: 8px;
}

.icon-logo {
  width: 32px;
  height: 32px;
}

.searchHeader-input {
  background-color: var(--dx-base7-color);
  border-radius: 30px;
  height: 31px;
  padding: 0 15.4px;

  img {
    width: 18px;
    height: 18px;
  }

  span {
    color: #b3b3b3;
    font-size: 0.35rem;
    display: flex;
    flex: 1;
  }
}

.filter_box {
  display: flex;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);

  .icon_filter {
    width: 18px;
    height: 18px;
    margin-left: 2px;
  }
}

.searchHeader-publish {
  width: 45px;
  height: auto;
}
</style>
