<script setup lang="ts">
const __ = useNuxtApp()

const { u: user } = storeToRefs(useUserStore())
</script>

<template>
  <div class="user-share container">
    <van-nav-bar
      class="my-nav-bar"
      title="分享"
      right-text="推广记录"
      :border="false"
      left-arrow
      @click-left="__.$Back"
      @click-right="__.$NavigateTo('/share/records')"
    />

    <dx-list>
      <div class="share-card">
        <div class="qrcode-box">
          <dx-qrcode :value="user.share_url" :full="true"/>
        </div>
        
        <div class="share-code">
          邀请码：{{ user.aff_code }}
        </div>
        <div class="share-btn-list">
          <dx-btn-share tag="share" class="share-btn">
            保存图片
          </dx-btn-share>
          <dx-btn-share class="share-btn">
            复制链接
          </dx-btn-share>
        </div>
      </div>  
    </dx-list>

    <dx-link to="/share/promotion" class="footer-text text-base8 text-sm bg-base10">不会推广？点我</dx-link>
  </div>
</template>

<style lang="less" scoped>
.my-nav-bar {
  background: transparent;
  margin-bottom: 2.48rem;

  :deep(.van-nav-bar__text),
  :deep(.van-icon-arrow-left),
  :deep(.van-nav-bar__title) {
    color: #fff;
  }
}

.user-share {
  width: 100%;
  height: 100%;
  background: center/cover no-repeat url('~/assets/images/share/shareBg.png');

  .qrcode-box {
    background: #ffffff;
    width: 3.866rem;
    height: 3.866rem;
    padding: 0.13rem;
    border-radius: 0.13rem;
  }

  .share-card {
    width: 7.333rem;
    height: 10.2666rem;
    background: url('~/assets/images/share/shareCardBg.png') no-repeat;
    background-size: 100% 100%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    padding: 0.666rem;
  }

  .share-code {
    margin-top: 0.4rem;
    color: var(--dx-yellow-color);
    font-size: 0.4rem;
    font-weight: 500;
  }

  .share-btn-list {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    font-size: 0.32rem;
    margin-top: 0.533rem;

    .share-btn {
      width: 2.666rem;
      height: 0.906rem;
      border-radius: 0.48rem;
      color: #252334;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      background: linear-gradient(to right, #f4b66d, #fbd8a8);
      border: none;
    }
  }
}

.footer-text {
  height: 1.333rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
}
</style>
