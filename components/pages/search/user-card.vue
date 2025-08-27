<script setup lang="ts">
const props = defineProps<{
  data?: any[]
}>()
</script>

<template>
  <div class="video-card-box">
    <div class="flex-row">
      <div class="user-thumb-box">
        <dx-image fit="fill" :src="data.avatar_url" alt="" />
        <div className="user-card-info">
          <p className="one-line user-name">{{data.nickname}}</p>
          <p className="one-line user-info">
            {{data.person_signnatrue
              ? data.person_signnatrue
              : "这个人很懒，没有留下任何东西～"}}
          </p>
        </div>
      </div>
    </div>
    <div class="add-gz">
      <dx-image fit="fill" :src="''" alt="" />
      <span>关注</span>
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

  .user-name {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.4rem;
  }

  .user-info {
    font-size: 0.32rem;
    color: rgba(255, 255, 255, 0.3);
  }

  .user-thumb-box {
    width: 1.333rem;
    height: 1.333rem;
    border-radius: 0.6665rem;
    overflow: hidden;
    margin-right: 0.4rem;
  }

  .user-card-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    justify-content: space-between;
  }

  .one-line {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .add-gz {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  margin-left: 0.4rem;
  width: 1.8667rem;
  height: 0.853rem;
  border-radius: 0.1rem;
  background: var(--dx-primary-color);
  font-size: 0.4rem;
  color: #ffffff;

  img {
    width: 0.267rem;
    height: 0.267rem;
    margin-right: 0.1rem;
  }
}
}
</style>