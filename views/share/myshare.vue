<script setup lang="ts">
const __ = useNuxtApp()

const { u: user } = storeToRefs(useUserStore())
</script>

<template>
  <div class="user-share container">
    <van-nav-bar
      class="my-nav-bar"
      right-text="邀请记录"
      :border="false"
      left-arrow
      @click-left="__.$Back"
      @click-right="__.$NavigateTo('/share/records')"
    />
    <div class="user-share-head" />
    <div class="user-share-content">
      <div class="user-share-content-left">
        <img class="user-share-content-logo" src="~/assets/images/logo-text.png">
        <div class="user-share-content-prompt" />
        <dx-btn-share class="user-public-btn">
          复制链接分享
        </dx-btn-share>
      </div>
      <div class="user-share-content-right">
        <div class="user-share-qrcode-box">
          <div class="user-share-qrcode-inner">
            <div class="user-share-qrcode">
              <dx-qrcode
                v-if="user.aff_url"
                :options="{ margin: 0 }"
                full
                :value="user.aff_url"
              />
            </div>
            <div class="user-share-qrcode-name">
              推广码:{{ user.aff_code }}
            </div>
          </div>
        </div>
        <dx-btn-share tag="share" class="user-public-btn" type="warning">
          保存图片分享
        </dx-btn-share>
      </div>
    </div>
    <dx-link to="/share/promotion" class="user-share-directions-btn">
      推广说明
    </dx-link>
  </div>
</template>

<style lang="less" scoped>
.my-nav-bar {
  background: transparent;
  :deep(.van-nav-bar__text),
  :deep(.van-icon-arrow-left),
  :deep(.van-nav-bar__title) {
    color: #fff;
  }
}

.user-public-btn {
  margin: 0.45rem;
}
.user-share {
  width: 100%;
  height: 100%;
  background: center/cover no-repeat url('~/assets/images/share/shareBg.jpg');

  .user-share-head-btn {
    font-size: 0.35rem;
    color: #fff;
  }

  .user-share-head {
    width: 8rem;
    height: 0.776rem;
    margin: 0 auto 0.75rem;
    background: center/cover no-repeat url('~/assets/images/short/shareHead.png');
  }

  .user-share-content {
    width: 100%;
    height: 50%;
    padding: 0.45rem;
    background: bottom/cover no-repeat url('~/assets/images/short/shareContentBg.png');
    display: flex;
    align-items: flex-end;
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 1;

    .user-share-content-left,
    .user-share-content-right {
      flex: 1;
      position: relative;
    }

    .user-share-content-logo {
      width: 3rem;
      height: auto;
      margin: 0 auto;
      display: block;
    }

    .user-share-content-prompt {
      width: 3rem;
      height: 0.67rem;
      background: center/contain no-repeat url('~/assets/images/short/sharePrompt.png');
      position: relative;
      top: 0.5rem;
      left: 0.625rem;
    }

    .user-share-content-btn {
      width: 3rem;
      height: auto;
      font-size: 0.5rem;
      color: #fff;
    }

    .user-share-qrcode-box {
      width: 100%;
      height: auto;
      display: flex;
      justify-content: flex-end;

      .user-share-qrcode-inner {
        width: 4rem;
        height: auto;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;

        .user-share-qrcode {
          width: 2.5rem;
          height: 2.5rem;
          padding: 0.25rem;
          font-size: 0.4rem;
          font-weight: bold;
          color: var(--dx-gray-color);
          background: center/cover no-repeat url('~/assets/images/short/qrcodeBg.jpg');
        }

        .user-share-qrcode-name {
          margin: 0.125rem 0.25rem 0 0.25rem;
          font-size: 0.4rem;
          font-weight: bold;
          color: #000;
        }
      }
    }
  }

  .user-share-directions-btn {
    padding: 0.25rem 0.45rem;
    font-size: 0.35rem;
    color: rgb(255, 0, 0);
    background: rgba(255, 255, 255, 0.8);
    border-radius: 0 1rem 1rem 0;
    position: absolute;
    bottom: 6rem;
    left: 0;
    z-index: 2;
  }
}
</style>
