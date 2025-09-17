<script setup lang="ts">
const __ = useNuxtApp()
const { value: codeLayer, open: showCodeLayer } = useBoolean()
const { value: inviteLayer, open: showInviteLayer } = useBoolean()

const userStore = useUserStore()
const { u: user } = storeToRefs(userStore)
</script>

<template>
  <div class="container px-1">
    <div class="scroll-container">
      <div class="bg-base2 rounded-sm text-base3">
        <van-cell
          v-link="`/my/code?type=1`"
          :clickable="false"
          title="填写兑换码"
          is-link
        >
          <template #icon>
            <img class="size-[17px] mr-[12px]" src="~/assets/images/user/setup_icon1@3x.png" alt="">
          </template>
        </van-cell>
        <van-cell
          v-link="`/my/code?type=2`"
          title="填写邀请码"
          :clickable="false"
          is-link
        >
          <template #icon>
            <img class="size-[17px] mr-[12px]" src="~/assets/images/user/setup_icon2@3x.png" alt="">
          </template>
        </van-cell>
        <van-cell
          v-if="user.username"
          v-link="`/my/updatepwd`"
          :clickable="false"
          title="修改密码"
          is-link
        >
          <template #icon>
            <img class="size-[17px] mr-[12px]" src="~/assets/images/user/setup_icon3@3x.png" alt="">
          </template>
        </van-cell>
        <van-cell
          v-link="'/my/credentials'"
          :clickable="false"
          title="账号凭证"
          is-link
        >
          <template #icon>
            <img class="size-[17px] mr-[12px]" src="~/assets/images/user/setup_icon4@3x.png" alt="">
          </template>
        </van-cell>
      </div>
    </div>
    <code-dialog v-model:show="codeLayer" />
    <code-dialog v-model:show="inviteLayer" :type="2" />
  </div>
</template>

<style lang="postcss" scoped>
.thum_border {
  position: absolute;
  width: 70px;
  height: 70px;
  left: 0px;
  top: -7px;
}

.scroll-container {

  :deep(.van-cell) {
    padding-top: 19px;
    padding-bottom: 19px;
    color: var(--dx-base3-color);
    font-size: 14px;
  }

}
</style>
