<script setup lang="ts">
const props = defineProps<{
  data?: any[]
}>()
</script>

<template>
  <div class="video-card-box">
    <div class="ard-thumb card-video-thumb">
      <div v-if="data.coins" className="av-price">
        <!-- 金币 -->
        <dx-image fit="fill" :src="''" alt="" />
        <span>{{data.coins}}金币</span>
      </div>
      <div className="recommend-info">
        <span>{{data.rating}}次播放</span>
        <span>{{data.duration-str}}</span>
      </div>
      <dx-image fit="fill" :src="data.cover_thumb_url" alt="" />
    </div>
    <div class="card-info card-video-info">
      <p>{{data.title}}</p>
      <div class="flex-center">
        <div className="flex-row">
          <div className="user-avatar">
            <dx-image :src="data.user.avatar_url" />
          </div>
          <span className="user-name">{{data.user.nickname}}</span>
        </div>
        <span>
          {{data.like}}点赞
        </span>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.video-card-box {
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 0.4rem;
  padding: 0 0.27rem;

  .card-info {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1;
    height: 3.65rem;
    padding: 0.15rem 0;
    overflow: hidden;

    .video-tag {
      margin: 0.32rem;
      height: 0.533rem;
      padding: 0 0.14rem;
      line-height: 0.533rem;
      text-align: center;
      font-size: 0.2933rem;
      color: var(--dx-base8-color);
      width: max-content;
      background: var(--dx-base10-color);
      border-radius: 0.0533rem;

      &:last-child {
        margin-right: 0;
      }
    }

    p {
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .user-avatar {
      width: 0.88rem;
      height: 0.88rem;
      margin-right: 0.2rem;
      border-radius: 0.44rem;
      overflow: hidden;
    }

    .user-name {
      font-size: 0.32rem;
      color: var(--dx-base3-color);
    }
  }

  .card-video-thumb {
    width: 4.56rem;
    height: 2.56rem;
  }

  .card-video-info {
    height: 2.56rem;
  }
}
</style>