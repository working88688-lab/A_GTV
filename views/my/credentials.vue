<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

const __ = useNuxtApp()
const { u: user } = storeToRefs(useUserStore())
const { copy } = useClipboard({ legacy: true })
function onCopy() {
  copy(`GTVID：${user.value?.uid}\n  邀请码：${user.value?.aff_code}`)
  __.$Toast('请您自行截图保存信息,已为您复制资料信息,请妥善保管')
}
</script>

<template>
  <div class="container">
    <dx-list>
      <div class="save_account_card">
        <dx-qrcode :value="user.share_url" />
        <p className="gw_href">
          官网地址：{{ user.site_address }}
        </p>
        <div className="user_id">
          GTVID：{{ user.uid }}
        </div>
        <div className="user_id">
          邀请码：{{ user.aff_code }}
        </div>
      </div>
      <div class="text_box text-base8 text-normal">
        <h3>说明</h3>
        <p>1、请您保存账号凭证，以便随时找回您的账号</p>
        <p>2、请妥善保存此账号凭证，不要随意透漏给他人，共享账号可能导致您失去珍贵的账号</p>
        <p>3、若账号不慎丢失，可依照此凭证联系APP客服进行账号找回</p>
      </div>
    </dx-list>
    <div class="save_account_btn" @click="onCopy">
      保存账号凭证
    </div>
  </div>
</template>

<style lang="less" scoped>
.save_account_card {
  width: 7.3333rem;
  height: 10.26rem;
  background: url('~/assets/images/user/account_card@3x.png') no-repeat;
  background-size: 100% 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding: 0.64rem 0.32rem;

  .qrcode_box {
    background: #ffffff;
    width: 3.866rem;
    height: 3.866rem;
    padding: 0.13rem;
    border-radius: 0.13rem;
  }

  .gw_href {
    margin-top: 0.32rem;
    font-size: 0.32rem;
  }

  .user_id {
    color: #f3b610;
    font-weight: bold;
    font-size: 0.48rem;
    margin-top: 0.25rem;
  }
}

.text_box {
  pointer-events: auto;
  padding: 0.64rem 0.586rem;
  line-height: 1.7;

  h3 {
    color: rgb(255, 255, 255);
    font-size: 0.426rem;
    margin-bottom: 0.15rem;
  }
}

.save_account_btn {
  height: 1.6rem;
  color: #ffffff;
  font-size: 0.48rem;
  background: #242430;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
}
</style>
