<script setup lang="ts">
import itemIcon1 from '~/assets/images/home/rankings/icon1.png'
import itemIcon2 from '~/assets/images/home/rankings/icon2.png'
import itemIcon3 from '~/assets/images/home/rankings/icon3.png'

const props = defineProps<{
  data: any[]
}>()

const icons = [itemIcon1, itemIcon2, itemIcon3]
const titleColor = ['#ff852c', '#8dbdff']
const list = [
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
      {cover_thumb_url: "https://new.gvcmom.cn/upload_01/xiao/20250730/2025073010250386977.png",id: 202102,like: 720,rating: 3535,title: "【真实勾引】酒吧勾引奶狗弟弟亲着亲着就床上了直男干的时候居然"},
    ]
</script>

<template>
  <dx-x-list :scrollbar="false">
    <div class="king-list-wrapper">
      <div class="king-item" v-for="(item, index) in props.data">
        <dx-more-link :class="`w-full king-title-${index}`">
          <template #title>
            <b class="mr-1.5 text-2xl" :style="{color: titleColor[index % 2]}">{{ item.name }}</b>
          </template>
        </dx-more-link>
        <dx-stack-link
          v-for="(el, j) in list"
          :id="el.id"
          :item="el"
          class="list-item mb-1.5 w-full items-center last:mb-0"
        >
          <dx-cover class="card-item-thumb mr-1" :poster="el.cover_thumb_url">
            <img :src="icons[j]">
          </dx-cover>
          <div class="card-info">
            <p class="line-clamp-2 text-base">{{ el.title }}</p>
            <p>{{ $Utils.formatNumber(el.rating) }}次播放</p>
          </div>
        </dx-stack-link>
      </div>
    </div>
  </dx-x-list>
</template>

<style lang="less" scoped>
.king-list-wrapper {
  display: flex;
  gap: 10px;

  .king-item {
    width: 268px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: 12px;
    background-color: var(--bg-label);

    :deep(.dx-more-link--title::before) {
      display: none;
    }
  }
  .list-item {
    display: flex;
    .card-item-thumb {
      position: relative;
      width: 150px;
      height: 84.5px;

      img {
        position: absolute;
        left: 5px;
        top: 0;
        width: 18px;
        height: 24px;
      }
    }

    .card-info {
      width: 84px;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;

      p {
        width: 100%;
      }
    }
  }
}
</style>
