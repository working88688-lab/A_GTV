<script setup lang="ts">
const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

function onClose() {
  emit('update:show', false)
}

useDeactivated(onClose)
</script>

<template>
  <van-popup
    close-on-click-overlay
    position="right"
    :style="{ height: '100%', width: '100% !important' }"
    :lock-scroll="false"
    close-on-popstate
    v-bind="$attrs"
    @click-overlay="onClose"
  >
    <div class="container">
      <van-nav-bar
        title="发布规则"
        :border="false"
        left-arrow
        @click-left="onClose"
      />

      <div class="scroll-containeroverflow-auto px-2 py-1">
        <div>
          <p class="text-center text-4xl font-bold">
            想看什么灰友帮你找！
          </p>
          <p class="mt-1 text-2xl font-bold">
            仅会员用户可选择免费或赏金发布求片
          </p>
          <p class="my-1 text-2xl font-bold">
            1.发布规则：
          </p>
          <div class="text-base4">
            <p class="mb-0.5">
              禁止求片内容包含未成年、真实强奸、广告等内容，违者封禁账号
            </p>
            <p class="mb-0.5">
              季度会议、年卡会员、永久会员发布求片无需审核，若发现违规内容则封禁账号取消会员资格
            </p>
          </div>
          <p class="my-1 text-2xl font-bold">
            2.赏金求片：
          </p>
          <div class="text-base4">
            <p class="mb-0.5">
              单次赏金求片最大期限为48小时，若48小时内无人接单，则悬赏失败，赏金返还赏主
            </p>
            <p class="mb-0.5">
              在有推荐者的推荐情况下赏金低于50金币，发布者只可选择一个推荐者采纳，超过48小时未选择打赏，则所有剩余赏金全部归于第一个推荐者
            </p>
            <p class="mb-0.5">
              在有推荐者赏金高于50金币，若推荐者视频不满足自己的需求，可选择不采纳，48小时候求片帖子失效，由平台审核后确认是否恶意不采纳，审核通过返回赏金给发布者，审核失败（恶意不采纳）则不返还赏金
            </p>
            <p class="mb-0.5">
              创作者接单有什么好处？除接单可获取赏金外，接单数量越高则有机会名列排行榜得到更多曝光
            </p>
          </div>
          <p class="my-1 text-2xl font-bold">
            温馨提示：
          </p>

          <p class="text-base4">
            赏金越高，获得高质量视频回复的可能性越大~
          </p>
          <p class="my-1 text-2xl font-bold">
            3.推荐片：
          </p>
          <div class="text-base4">
            <p class="mb-0.5">
              推荐片子可选择推荐自己作品视频或平台视频，可选择免费或收费视频，免费视频被采纳的机率更高~
            </p>
            <p class="mb-0.5">
              推荐者获取的赏金将会发放到钱包余额中，可用于消费或提现哟~~
            </p>
          </div>
        </div>
      </div>
    </div>
  </van-popup>
</template>
