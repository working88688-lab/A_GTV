<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

const { u: user } = storeToRefs(useUserStore())

function onClose(e: any) {
  emit('update:show', false)
}

const __ = useNuxtApp()
const { copy } = useClipboard({ source: '', legacy: true })

const { config } = storeToRefs(useGlobalStore())

function onCopy(text: string) {
  copy(text)
  __.$Toast('复制成功，快去分享吧')
}

function onTip() {
  __.$Toast('请自行截图保存到手机')
}
</script>

<template>
  <van-dialog
    class="user-dialog"
    :overlay-style="{ background: 'none' }"
    v-bind="$attrs"
    :show-confirm-button="false"
    @click-overlay="onClose"
  >
    <div class="user-bg text-normal text-black rounded">
      <div class="flex">
        <div class="size-5 rounded-sm overflow-hidden">
          <img src="@assets/images/logo.png" alt="logo">
        </div>
        <div class="ml-1">
          <div class="text-xl font-medium">
            汤头条
          </div>
          <div class="text-base5 text-normal">
            官方账户凭证
          </div>
        </div>
      </div>

      <div class="flex mt-1.5">
        <div class="w-[100px] h-[100px] flex-shrink-0 mr-1 bg-white rounded-sm p-0.5 border-2 border-solid border-white">
          <dx-qrcode
            v-if="user.aff_url"
            :options="{ margin: 0 }"
            full
            :value="user.aff_url"
          />
        </div>
        <div class="flex-1 overflow-hidden">
          <div class="text-xl font-medium mb-0.5">
            我的账号信息
          </div>
          <div class="truncate mb-0.5">
            用户昵称：{{ user.nickname }}
          </div>
          <div class="mb-0.5">
            用户id：{{ user.aff }}
          </div>
          <div>邀请码：{{ user.aff_code }}</div>
        </div>
      </div>

      <div class="my-1">
        <div class="mb-0.5">
          <span class="font-medium">官方地址：</span><span class="text-primary" @click="onCopy(config.official_url)">{{ config.official_url }}(点击复制)</span>
        </div>
        <div><span class="font-medium">官方邮箱：</span><span class="text-primary" @click="onCopy(config.gf_email)">{{ config.gf_email }}(点击复制)</span></div>
      </div>

      <div class="text-primary mb-1">
        {{ config.gf_email_tips }}
      </div>

      <div class="text-base">
        <div>
          1.请您保存二维码凭证，以便找回您的账号
        </div>
        <div>2.请妥善保管此账号凭证，不要随意透露给任何人 </div>
        <div>
          3.若此账号不慎丢失，可通过app账号安全扫取该二
          维码凭证账号登录
        </div>
      </div>
    </div>
    <dx-button class="!mt-2" block @click="onTip">
      请截图保存到手机
    </dx-button>
  </van-dialog>
</template>

<style lang="postcss">
.user-dialog {
  --van-dialog-radius: 8px;

  --van-dialog-background: transparent;
}
</style>

<style lang="postcss" scoped>
.user-bg {
  background: linear-gradient(to right, #cde9ff, #e5f3fe);
  padding: 12px;

}
</style>
