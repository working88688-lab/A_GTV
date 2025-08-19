<script setup lang="ts">
import type { Feedback } from '~/types'

const __ = useNuxtApp()
const content = ref('')
const fileRef = ref()
const scrollerRef = ref()

const message = ref<Feedback[]>([])
const { listData, refresh, loading, setPage, isEmpty } = useFetchList<Feedback>({
  api: 'api/system/feedback',
  immediate: true,
  params: {
    isAll: false,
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

const feeding = __.$Api.createApi({
  url: 'api/system/feeding',
  axiosConfig: {
    successCode: 251,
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
      image: data?.image ?? '',
      message_type: data.message_type,
    }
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
  <div class="container">
    <div class="scroll-container">
      <dx-list
        ref="scrollerRef"
        v-model:loading="loading"
        :is-empty="isEmpty"
        :pull-down-refresh="refresh"
      >
        <div class="customer-service-list">
          <div v-for="(item,) in message" :key="item.id" class="customer-service-item">
            <div class="title">
              {{ item?.createdAt }}
            </div>
            <div v-if="item.status === 1" class="mine-box">
              <div class="content">
                <div class="inner-box">
                  <template v-if="item.messageType === 1">
                    {{ item.message }}
                  </template>

                  <div v-else class="img-box">
                    <img
                      v-lazyLoad="item?.message"
                      src="@images/logoBg.png"
                      data-image-preview="true"
                      class="!object-contain"
                    >
                  </div>
                </div>
              </div>
              <div class="customer-service-avatar">
                <img src="~/assets/images/user/icon_message_me.png" class="!object-contain">
              </div>
            </div>

            <div v-else class="system-box">
              <div class="customer-service-avatar">
                <img src="~/assets/images/logo.png" class="!object-contain rounded-full">
              </div>
              <div class="content">
                <div class="inner-box">
                  {{ item?.message }}
                </div>
              </div>
              <div class="customer-service-avatar" />
            </div>
          </div>
        </div>
      </dx-list>
    </div>

    <!-- <div class="van-safe-area-bottom"> -->
    <div class="customer-service-bottom">
      <div class="input-box">
        <div class="upload-img">
          <van-icon name="photo-o" />
          <input
            ref="fileRef"
            type="file"
            accept="image/*"
            @change="onSetCover"
          >
        </div>
        <input v-model="content" class="upload-input" placeholder="请输入内容或想说的">
      </div>
      <div
        class="btn-send"
        @click="
          () => {
            sendMsg({ content, message_type: 1 })
          }
        "
      >
        发送
      </div>
    </div>
    <!-- <div class="van-safe-area-bottom" /> -->
    <!-- </div> -->
  </div>
</template>

<style lang="postcss" scoped>
.customer-service-list {
  padding: 8px 0;
}
.customer-service-bottom {
  width: 100%;
  padding: 8px 12px;
  background: var(--dx-search-tag-bg-color);
  display: flex;
  align-items: center;

  .input-box {
    flex: 1;
    height: 1rem;
    padding: 0 0.4rem;
    background: var(--dx-base1-color);
    border-radius: 0.5rem;
    display: flex;
    align-items: center;

    .upload-img {
      margin-right: 0.3rem;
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
      height: 1rem;
      line-height: 1rem;
      font-size: 0.4rem;
      caret-color: #fff;
      background: transparent;
      border: none;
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
  .title {
    font-size: 0.32;
    color: #ccc;
    text-align: center;
  }

  .mine-box,
  .system-box {
    padding: 0.2rem 0;
    display: flex;
    align-items: flex-start;

    .content {
      flex: 1;
      display: flex;

      .inner-box {
        padding: 0.25rem;
        font-size: 0.375rem;
        background: var(--dx-search-tag-bg-color);
        border-radius: 0.2rem;
        position: relative;

        &::after {
          content: '';
          position: absolute;
          right: auto;
          left: -0.4rem;
          top: 0.2rem;
          border-left: 0.2rem solid transparent;
          border-right: 0.2rem solid var(--dx-search-tag-bg-color);
          border-top: 0.2rem solid transparent;
          border-bottom: 0.2rem solid transparent;
        }

        .img-box {
          width: 150px;
          height: auto;
          overflow: hidden;
        }
      }
    }
  }

  .mine-box {
    .content {
      justify-content: flex-end;

      .inner-box {
        background: var(--dx-search-tag-bg-color);

        &::after {
          content: '';
          position: absolute;
          right: -0.4rem;
          left: auto;
          top: 0.2rem;
          border-left: 0.2rem solid var(--dx-search-tag-bg-color);
          border-right: 0.2rem solid transparent;
          border-top: 0.2rem solid transparent;
          border-bottom: 0.2rem solid transparent;
        }
      }
    }
  }
}
.customer-service-avatar {
  width: 1rem;
  height: 1rem;
  overflow: hidden;
  margin: 0 0.3rem;

  img {
    width: 100%;
    height: 100%;
    display: block;
  }
}
</style>
