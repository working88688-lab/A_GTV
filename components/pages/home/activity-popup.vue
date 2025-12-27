<!--
    desc: 广告弹框
    date: 2024.03.27
-->
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    item: any
    type?: number
  }>(),
  {
    type: 1,
  },
)

const emit = defineEmits<{
  close: []
}>()

function onClose() {
  emit('close')
}
</script>

<template>
  <van-popup
    v-bind="$attrs"
    class="active-dialog"
    transition-appear
    transition="modal"
    teleport="body"
    :close-on-click-overlay="false"
  >
    <div class="activity-dialog-content">
      <div class="notice-header">
        <img
          class="cursor-pointer"
          src="@assets/images/home/activity_close.png"
          alt="icon"
          @click="onClose"
        >
      </div>
      <dx-ad-link
        v-if="props.type === 1"
        class="ad-item"
        ad-type="popup"
        ad-name="首页弹框"
        :data="props.item"
        :trace-click-data="{
        event: 'advertising',
        event_type: 'click',
        advertising_key: 'home_popup',
        advertising_name: item.ad_slot_name,
        advertising_id: item.advertise_code
      }" :trace-show-data="{
          event: 'advertising',
          event_type: 'show',
          advertising_key: 'home_popup',
          advertising_name: item.ad_slot_name,
          advertising_id: item.advertise_code
        }"
        @click="onClose"
      >
        <dx-image class="items-end" fit="fill" :src="props.item.img_url" />
      </dx-ad-link>
      <div v-else>
<!--        <img src="/images/modal/16-grid.png" alt="">-->
        <div class="grid grid-cols-4 rounded-md bg-[#fff] px-[12px] pt-2 max-h-[300px] overflow-y-auto">
          <dx-ad-link v-for="(ad, index) in item" :key="index" :index ad-key="16grid" ad-type="popup" ad-name="16宫格弹框"
                   :data="{ ...ad, type: 1, url: ad.link_url, id: ad.id }"
            class="flex-col-center px-[4px]"
            @click="onClose"
          >
            <dx-image class="!h-4.5 !w-4.5 rounded" fit="fill" :src="ad.img_url" />
            <span class="mb-[8px] mt-[7px] whitespace-nowrap text-center text-mini text-[#000]">{{ ad.title }}</span>
          </dx-ad-link>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<style lang="postcss">
.active-dialog.van-popup--center {
  width: 306px;
  max-width: 100%;
}
</style>

<style lang="postcss" scoped>
.notice-header {
  width: 26px;
  height: 45px;
  margin: 0px auto 0;
  > img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transform: rotate(180deg);
  }
}
.activity-dialog-content {
  position: relative;
}
.ad-item {
  width: 100%;
  height: 360px;
  min-width: 80%;
  :deep(img.loading) {
    margin: auto;
  }
}
</style>
