<script setup lang="ts">
const props = defineProps<{
  list: any[]
}>()

// 假数据
const list = [
  {img: 'blob:http://0.0.0.0:3001/727dfe35-e5d7-4dac-9e3a-347592d29d3c', title: '直播录屏，小胖子和两个小靓直播录屏，小胖子和两个小靓ccccccc', vip: '', gold: 100, views: '1.4w', time: '1:23:09'},
  {img: 'blob:http://0.0.0.0:3001/727dfe35-e5d7-4dac-9e3a-347592d29d3c', title: '直播录屏，小胖子和两个小靓直播录屏，小胖子和两个小靓ccccccc', vip: true, gold: '', views: '1.4w', time: '1:23:09'},
  {img: 'blob:http://0.0.0.0:3001/727dfe35-e5d7-4dac-9e3a-347592d29d3c', title: '直播录屏，小胖子和两个小靓直播录屏，小胖子和两个小靓ccccccc', vip: true, gold: '', views: '1.4w', time: '1:23:09'},
  {img: 'blob:http://0.0.0.0:3001/727dfe35-e5d7-4dac-9e3a-347592d29d3c', title: '直播录屏，小胖子和两个小靓直播录屏，小胖子和两个小靓ccccccc', vip: '', gold: 10, views: '1.4w', time: '1:23:09'},
]

</script>

<template>
  <div class="video-list-wrapper px-2.2 mt-2">
    <div class="video-item" v-for="item in list">
      <div class="img-box">
        <dx-image fit="fill" :src="item.img" :alt="item.title" />
        <slot name="customIcon"></slot>
        <!-- vip  -->
        <div class="flex-center video-icon vip" v-if="item.vip">VIP</div>
        <!-- glod -->
        <div class="flex-center gold video-icon" v-else-if="item.gold">
          <img src="~/assets/images/home/icon-gold.png" alt="">
          <span>{{ item.gold }}</span>
        </div>
        <!-- 蒙层 -->
        <div class="flex-center seal"></div>
        
      </div>
      <h3 class="text-sm">{{ item.title }}</h3>
      <div class="video-info">
        <div class="num flex-center">
          <img src="~/assets/images/home/video-views.png" alt="">
          <span>{{ item.views }}</span>
        </div>
        <div class="time">{{ item.time }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.video-list-wrapper {
  display: flex;
  gap: 12px 7px;
  flex-wrap: wrap;

  .video-item {
    flex: 0 0 calc(50% - 3.5px);
    box-sizing: border-box;

    .img-box {
      position: relative;
      margin-bottom: 4px;

      :deep(.dx-image){
        width: 100%;
        height: 94px;
      }

      .video-icon {
        position: absolute;
        right: 4px;
        top: 4px;
        min-width: 27px;
        height: 16px;
        padding: 3.5px 2.8px;
        border-radius: 10px;
        font-size: 9px;
        color: #292929;
      }
      .vip {
        background-image: linear-gradient(to right, #8dbdff, #33fff8);
      }
      .gold {
        background-image: linear-gradient(to right, #fff 0%, #ffb47b 100%);

        img {
          width: 9px;
          height: 9px;
          margin-right: 2px;
        }
      }

      .seal {
        position: absolute;
        width: 100%;
        height: 30px;
        bottom: 0;
        left: 0;
      }
    }

    h3 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; 
      overflow: hidden;
      text-overflow: ellipsis;
      margin-bottom: 7.5px;
      line-height: 1.5;
      color: #eee;
    }

    .video-info {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 9px;
      color: var(--dx-base6-color);
      .num {
        img {
          width: 16px;
          height: 16px;
          margin-right: 2px;
        }
      }
    }
  }
}
</style>