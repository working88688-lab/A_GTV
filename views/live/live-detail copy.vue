<script setup lang="ts">

const restData = ref()
const barrage = ref('')

const { listData, execute, loading, refresh, result, isEnd, isEmpty } = useFetchGtvList<any>({
  api: 'api/mvnew/listOfLatest',
  params: {
    tabId: 0
  },
  immediate: true,
  success() {
    const { tags_list, ...rest } = result.value.data
    restData.value = {
      ...rest,
    }
  },
})
</script>


<template>
  <dx-list-view
    ref="list"
    class="wrapper"
    :list-props="{
      loading: loading,
      isEnd: isEnd,
      pullDownRefresh: refresh,
      pullup: execute,
      showEnd: false,
      isEmpty: false,
    }"
    :is-empty="isEmpty"
    :is-end="isEnd"
  >
    <template #header>
      <div class="live-content relative">
        <!-- 直播播放 -->
        <div>play</div>
        <!-- 遮罩层 -->
        <div class="live-mask absolute left-0 top-0 flex-col-center">
          <h3 class="text-default mb-[18px]">温馨提示</h3>
          <!-- <p class="h-[40px] text-default">开通VIP可畅看直播</p> -->
          <p class="h-[40px] w-[226px] text-default text-center">200金币解锁ruirui-166直播，剩余可用金币0</p>
          <div class="btns">
            <!-- <dx-button
              round
              class="w-[100px]"
              size="small"
              color="rgba(255, 255, 255, 0.2)"
            >取消</dx-button> -->
            <dx-button
              round
              class="w-[100px] charge"
              size="small"
            >立即充值</dx-button>
            <dx-button
              round
              class="w-[100px] !ml-3.5 vip"
              size="small"
            >开通VIP</dx-button>
          </div>
        </div>
        <div class="break flex-center">
          <van-icon name="arrow-left"></van-icon>
        </div>
      </div>
    </template>

    <template #list>
      <div class="operate-btn flex items-center justify-between">
        <!-- 弹幕 -->
        <div class="barrage flex-center">
          <van-field
            v-model="barrage"
            placeholder="点我发弹幕"
            class="w-[108px]"
          >
            <template #right-icon>
              <div class="icon relative">
                <span class="text-normal">弹</span>
                <img class="size-1 absolute left-[10px] bottom-[2px]" src="~/assets/images/live/right.png" alt="">
              </div>
            </template>
          </van-field>
          <dx-button round class="!w-[45px] !h-[28px] p-0" size="small">发送</dx-button>
        </div>
        <!-- 切换 -->
        <div class="flex-center">
          <div class="change-way flex-center">
            <img class="size-3" src="~/assets/images/live/change.png" alt="">
            <span class="text-sm text-[#eeeeee]">切换路线</span>
          </div>
          <img class="size-[28px]" src="~/assets/images/live/wallet.png" alt="">
        </div>
      </div>
      <!-- info -->
      <div class="flex items-center">
        <div class="size-[44px] rounded-full overflow-hidden mr-[8px]">
          <dx-image src=""/>
        </div>
        <div class="w-[144px] text-xl font-medium truncate mr-[6px]">这是昵称显示八个字八个字</div>
        <div class="vip">至尊SVIP</div>
      </div>
      <!-- data -->
      <div class="py-2.2 flex items-center justify-between text-sm text-base3">
        <div>39.0w 观众</div>
        <div class="flex-center">
          <nuxt-icon class="text-3xl" name="heart-line"></nuxt-icon>
          <span class="ml-0.5">1.2k</span>
        </div>
        <div class="flex-center">
          <nuxt-icon class="text-2xl" name="start" :filled="true"></nuxt-icon>
          <span class="ml-0.5">10.3w</span>
        </div>
        <div class="flex-center">
          <nuxt-icon class="text-3xl" name="share"></nuxt-icon>
          <span class="ml-0.5">分享</span>
        </div>
      </div>
      <!-- 广告 -->
      <dx-ads v-if="restData?.banner?.length" :list="restData?.banner" />

      <div class="text-2xl font-medium mb-1.5">热门直播</div>
      <div class="dx-grid-2 px-0">
        <live-item v-for="(item, _index) in listData" :item="item" :key="item.id + _index"/>
      </div>
    </template>
    <!-- </dx-list> -->
  </dx-list-view>
</template>

<style lang="less" scoped>
.wrapper {
  :deep(.list-content) {
    padding: 0 16px;
  }
}

.live-content {
  position: sticky;
  top: 0;
  height: 210.5px;
  background-color: var(--dx-container-color);
  z-index: 99;

  .live-mask {
    width: 100%;
    height: 100%;
    background-color: rgba(28, 38, 57, 0.9);
  }


  .break {
    position: absolute;
    left: 12px;
    top: 10px;
    width: 24px;
    height: 24px;
    padding: 6px 9.5px 6px 8.5px;
    border-radius: 22px;
    background-color: rgba(0, 0, 0, 0.3);
  }

  .btns {
    margin-top: 18px;

    :deep(.van-button) {
      border-radius: 18px;
      border: none;

      &.charge {
        background-image: linear-gradient(107deg, #afc7f5 0%, #4a95ff 100%);

        .van-button__text {
          color: #333;
        }
      }

      &.vip {
        background-color: transparent;
        background-image: linear-gradient(107deg, #ffe391 0%, #ff9500 100%);

        .van-button__text {
          color: #333;
        }
      }
    }
  }
}

.operate-btn {
  padding-top: 8px;
  margin-bottom: 12.5px;

  .barrage {
    :deep(.van-field) {
      width: 108px;
      height: 28px;
      margin: 0 7px 0 0;
      padding: 1px 12px 1px 8px;
      border-radius: 42px;
      background-color: rgba(255, 255, 255, 0.1);
      font-size: 12px;

      input::placeholder {
        font-size: 12px;
        color: var(--dx-base6-color);
      }
    }

    .icon {
      color: #fff;
    }
  }

  .change-way {
    padding: 5px;
    margin-right: 8px;
    border-radius: 27.5px;
    background-color: rgba(255, 255, 255, 0.1);
  }
}

.vip {
  padding: 1px 6px;
  border-radius: 16px;
  background-color: #fff9ee;
  color: #60270b;
  font-size: 10px;
}
</style>