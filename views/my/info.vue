<script setup lang="ts">
const __ = useNuxtApp()
const { value: codeLayer, open: showCodeLayer } = useBoolean()
const { value: inviteLayer, open: showInviteLayer } = useBoolean()

const userStore = useUserStore()
const { u: user } = storeToRefs(userStore)

function _inviteLayer() {
  if (user.value.invited_by) {
    return __.$Toast('已经填写过邀请码了～')
  }
  showInviteLayer()
}

function formatPhone(phone: string) {
  let newPhone = ''
  if (phone) {
    const before = String(phone).substr(0, 3)
    const after = String(phone).substr(7, 11)
    newPhone = `${before}****${after}`
  }
  return newPhone
}

function on_logout() {
  __.$Alert({
    message: '确定退出登录',
    showCancelButton: true,
  }).then(() => {
    userStore.logout()
  })
}

const appConfig = useAppConfig()

function clearCache() {
  historyDb.games.clear()
  historyDb.longs.clear()
  historyDb.tiktoks.clear()
  historyDb.scandalous.clear()
  historyDb.novels.clear()
  historyDb.images.clear()
  historyDb.audios.clear()
  historyDb.posts.clear()
  historyDb.comics.clear()
  __.$Toast('缓存清理成功')
}
</script>

<template>
  <div class="container px-1">
    <div class="scroll-container">
      <van-cell :clickable="false">
        <template #title>
          <div class="flex-center relative size-6">
            <dx-vip-icon class="thum_border" :value="user.vip_level" />
            <dx-image class="!h-[52px] !w-[52px]" round :src="user.thumb" />
          </div>
        </template>
      </van-cell>

      <van-cell
        v-link="`/my/edit`"
        :clickable="false"
        title="昵称"
        :value="user.nickname"
        is-link
      />
      <van-cell
        v-if="user.phone"
        :clickable="false"
        title="绑定手机"
        :value="formatPhone(user.phone)"
        is-link
      />
      <van-cell
        v-else
        v-link="`/login`"
        title="绑定手机"
        value="请绑定手机"
        is-link
      />
      <van-cell
        title="邀请码"
        :clickable="false"
        is-link
        :value="user.invited_by"
        @click="_inviteLayer"
      />
      <van-cell
        :clickable="false"
        title="兑换码"
        is-link
        @click="showCodeLayer"
      />
      <van-cell
        v-if="user.phone"
        v-link="`/my/updatepwd`"
        :clickable="false"
        title="修改密码"
        is-link
      />
      <van-cell
        is-link
        title="清理缓存"
        @click="clearCache"
      />

      <van-cell :value="`v${appConfig.version}`" title="当前版本" />
    </div>
    <div v-if="user.phone" class="my-1.5 px-1">
      <dx-button block @click="on_logout">
        退出登录
      </dx-button>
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
</style>
