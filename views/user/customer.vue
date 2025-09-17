<script setup lang="ts">
import type { Feedback } from '~/types'

const __ = useNuxtApp()
const { u: user } = useUserStore()
const content = ref('')
const fileRef = ref()
const scrollerRef = ref()

const message = ref<Feedback[]>([])
const { listData, refresh, loading, setPage, isEmpty } = useFetchGtvList<Feedback>({
  api: 'api/helper/feedList',
  immediate: true,
  params: {
    limit: 200
  },
  success() {
    nextTick(() => {
      scrollerRef.value.scrollTo(0)
    })
    const len = listData.value.length
    const tmp: Feedback[] = []
    for (let i = len - 1; i >= 0; i--) {
      tmp.push(listData.value[i])
    }

    message.value = [...tmp]
  },
})
// 上传图片
async function onSetCover(event: Event) {
  const $toast = showLoadingToast({
    forbidClick: true,
    loadingType: 'spinner',
    duration: 0,
    overlay: true,
  })
  try {
    const file = (event.target as unknown as HTMLInputElement).files?.[0]

    if (!file)
      return

    const image = await __.$Api.uploadImage({ file })

    sendMsg({ image, message_type: 2 })
  }
  catch (error) {
  }
  finally {
    fileRef.value.value = ''
    $toast.close()
  }
}

const feeding = __.$Api.createGtvApi({
  url: 'api/helper/feedSave',
  axiosConfig: {
    successCode: 1,
    showSuccess: true,
  },
})
// 发送消息
async function sendMsg(data: any) {
  if (!data?.image && !data?.content) {
    return __.$Toast('请输入内容！')
  }
  try {
    const tempPrama = {
      content: data?.content ?? '',
      thumb: data?.image ?? '',
      // message_type: data.message_type,
    }
    console.log(tempPrama);
    
    const _reslut = await feeding(tempPrama)
    setPage({
      page: 1,
      isAll: false,
    })
    __.$Toast(_reslut.msg)
    refresh()
    content.value = ''
  }
  catch (error) {
    console.log('error: ', error)
  }
}
</script>

<template>
  <div class="container px-1.5">
    <div class="scroll-container">
      <dx-list
        ref="scrollerRef"
        v-model:loading="loading"
        :is-empty="isEmpty"
        :pull-down-refresh="refresh"
      >
        <div class="customer-service-list">
          <div v-for="(item,) in message" :key="item.id" class="customer-service-item">

            <div v-if="item.content || item.thumb_full" class="right-list">
              <p class="text-sm text-base8 text-center mb-2.5">{{ item.addtime_str }}</p>
              <div class="flex mb-2.1 justify-end">
                <div class="right-content">
                  <img class="right-icon" src="~/assets/images/user/serverce_right.png" alt="">
                  <p v-if="item.content">{{ item.content }}</p>
                  <div v-if="item.thumb_full" class="h-[2rem]">
                    <dx-image :src="item.thumb_full" />
                  </div>
                  
                </div>
                <div class="use-thumb size-[36px] round">
                  <dx-image :src="user.avatar_url" />
                </div>
              </div>
            </div>

            <div v-if="item.reply_content" class="left-list">
              <p class="text-sm text-base8 text-center mb-2.5">{{ item.addtime_str }}</p>
              <div class="flex mb-2.1">
                <img class="size-[36px]" src="~/assets/images/logo.png" alt="">
                <div class="left-content">
                  <img class="left-icon" src="~/assets/images/user/serverce_left.png" alt="">
                  <p>{{ item.reply_content }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </dx-list>
    </div>

    <div class="customer-service-bottom">
      <div class="input-box">
        <div class="upload-img">
          <van-icon name="photo-o" class="!text-2xl"/>
          <input
            ref="fileRef"
            type="file"
            accept="image/*"
            @change="onSetCover"
          >
        </div>
        <input v-model="content" class="upload-input" placeholder="请详细描述您的问题">
      </div>
      <div
        class="btn-send"
        @click="
          () => {
            sendMsg({ content, message_type: 1 })
          }
        "
      >
        <img class="size-[24px]" src="~/assets/images/user/send_icon.png" alt="">
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.customer-service-list {
  padding: 8px 0;
}
.customer-service-bottom {
  width: 100%;
  padding: 6px 12px;
  display: flex;
  align-items: center;

  .input-box {
    flex: 1;
    height: 1rem;
    border-radius: 0.5rem;
    display: flex;
    align-items: center;

    .upload-img {
      margin-right: 0.32rem;
      position: relative;

      input {
        width: 100%;
        height: 100%;
        opacity: 0;
        left: 0;
        position: absolute;
        bottom: 0;
        z-index: 10;
      }
    }

    .upload-input {
      flex: 1;
      height: 0.96rem;
      line-height: 1rem;
      font-size: 0.4rem;
      caret-color: #fff;
      background: var(--dx-base10-color);
      border: none;
      padding: 0 0.32rem;
      border-radius: 0.48rem;
    }
  }

  .btn-send {
    width: 1rem;
    height: 100%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 0.6rem;
      height: auto;
      margin-left: 0.4rem;
      display: block;
    }
  }
}
.customer-service-item {
  .left-content {
    color: #ffffff;
    font-size: 0.4rem;
    margin-left: 0.32rem;
    background: var(--dx-base10-color);
    min-height: 1.24rem;
    max-width: 7.08rem;
    padding: 0.413rem 0.32rem;
    border-radius: 0.133rem;
    position: relative;

    .left-icon {
      position: absolute;
      width: 0.174rem;
      left: -0.174rem;
      top: 0.4rem;
    }
  }

  .right-content {
    color: #ffffff;
    font-size: 0.4rem;
    margin-right: 0.32rem;
    background: #0079ff;
    min-height: 1.24rem;
    max-width: 7.08rem;
    padding: 0.413rem 0.32rem;
    border-radius: 0.133rem;
    position: relative;

    .right-icon {
      position: absolute;
      width: 0.174rem;
      right: -0.174rem;
      top: 0.4rem;
    }
  }
  .use-thumb {
    border-radius: 50%;
    overflow: hidden;
  }
}
</style>
