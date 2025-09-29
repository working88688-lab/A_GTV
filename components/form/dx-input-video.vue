<script setup lang="ts">
import type { UploaderFileListItem } from 'vant'

const props = withDefaults(
  defineProps<{
    showLabel?: boolean
    label?: string
    tips?: string
  }>(),
  {
    showLabel: true,
    tips: '最多上传1条，大小不超过2GB',
    label: '添加视频',
  },
)

const __ = useNuxtApp()
const uploadRef = useTemplateRef('upload')

const videos = defineModel<UploaderFileListItem[]>({
  default: [],
})
const { value: loading, open: showLoading, close: hideLoading } = useBoolean()
const progressValue = ref('0.00')

function onDeleteVideo() {
  videos.value = []
}

const videoFileUrl = computed(() => {
  return videos.value?.[0]?.url ?? ''
})

const errorMessage = ref('')

function onBeforeUpload() {
  uploadRef.value!.value = ''
  uploadRef.value?.click()
}
async function onVideoUpload(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0] as any

  if (file.size > 2 * 1024 * 1024 * 1024) {
    __.$Toast('上传文件需小于2GB')
    return false
  }

  try {
    showLoading()
    const res = (await __.$Api.uploadVideo(file, (e: number) => {
      progressValue.value = (e * 100).toFixed(2)
    })) as unknown as string

    videos.value = [{ url: res }]
  }
  catch (error: any) {
    console.log('error: ', error)
    if (error?.code === 'ERR_CANCELED') {
      console.log('请求被取消')
    }
    else {
      __.$Toast(error?.message ?? '上传失败，请重试')
    }
  }
  finally {
    progressValue.value = '0'
    hideLoading()
  }
}
const requestStore = useRequestStore()
onBeforeUnmount(() => {
  requestStore.stopBigVideoUpload()
})
</script>

<template>
  <van-field class="dx-form-input my-uploader-field" name="uploader" label-align="top">
    <template v-if="showLabel" #label>
      <span>{{ props.label }}</span>
      <span class="label-tips">{{ props.tips }}</span>
    </template>
    <template v-if="loading" #input>
      <div key="1" class="my-uploader black">
        <div class="upload-status">
          <template v-if="errorMessage">
            {{ errorMessage }}
          </template>
          <div v-else>
            <div>上传中...  </div>
            <span> {{ `${progressValue}%` }}</span>
          </div>
        </div>
      </div>
    </template>
    <template v-else-if="!loading && videoFileUrl" #input>
      <div key="2" class="my-uploader black">
        <video
          class="my-video"
          muted
          :autoplay="false"
          :controls="false"
          playsInline
          :src="videoFileUrl"
        />
        <div class="close" @click.capture="onDeleteVideo">
          <img class="icon-close" src="~/assets/image-icons/close.png">
        </div>
      </div>
    </template>
    <template v-else #input>
      <div class="cursor-pointer" @click="onBeforeUpload">
        <div class="my-uploader text-base6">
          <!-- <img class="!size-3.5" src="~/assets/image-icons/upload_video.png" alt="upload"> -->
          <nuxt-icon name="plus" class="text-4xl"/>
          上传视频
        </div>

        <input
          ref="upload"
          class="hidden"
          type="file"
          accept="video/mp4"
          @change="onVideoUpload"
        >
      </div>
    </template>
  </van-field>
</template>

<style lang="postcss">
@import '~/assets/styles/form-item.css';
</style>
