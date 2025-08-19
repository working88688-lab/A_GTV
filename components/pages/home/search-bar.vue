<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    showPublish?: boolean
    placeholder?: string
    index?: number
  }>(),
  {
    showPublish: true,
    placeholder: '视频/口味/用户',
    index: 0,
  },
)

const __ = useNuxtApp()

function onTip() {
  __.$Alert({
    message: '请下载安卓APP使用上传和认证功能！',
  })
}
</script>

<template>
  <div class="searchHeader">
    <slot name="append">
      <div v-if="showPublish" class="items-center">
        <publish-popup>
          <div class="searchHeader-publish ml-[10px] flex flex-1 items-center text-nowrap">
            <img class="!h-auto !w-full" src="~/assets/images/home/header/publishIcon.png">
          </div>
        </publish-popup>
        <!-- <dx-link to="/video/publish?type=long" class="searchHeader-publish ml-[10px] flex flex-1 items-center text-nowrap">
          <img class="!h-auto !w-full" src="~/assets/images/home/header/publishIcon.png">
        </dx-link> -->
      </div>
    </slot>
    <div class="searchHeader-input flex flex-1 items-center" @click="__.$NavigateTo(`/search?_index=${props.index}`)">
      <span>{{ placeholder }}</span>
      <img src="~/assets/images/search.png">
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
  padding: 12px 2px 8px;
  height: var(--van-tabs-line-height);
}

.searchHeader-input {
  background-color: var(--dx-base7-color);
  border-radius: 30px;
  height: 32px;
  padding: 0 12px;
  margin: 0 12px 0 12px;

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

.searchHeader-publish {
  width: 45px;
  height: auto;
}
</style>
