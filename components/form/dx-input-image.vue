<script setup lang="ts">
import type { UploaderFileListItem } from 'vant'

const props = withDefaults(
  defineProps<{
    limit?: number
    label?: string
    showTips?: boolean
    size?: boolean
  }>(),
  {
    limit: 9,
    label: '添加图片',
    showTips: true,
    size: false,
  },
)

const __ = useNuxtApp()

const images = defineModel<UploaderFileListItem[]>({
  default: [],
})

async function onImageUpload(_file: any) {
  try {
    _file.status = 'uploading'
    const file = await image_compressor(_file.file)

    const res = (await __.$Api.uploadImage({ file, useCompress: false })) as unknown as string

    if (props.size) {
      const { width, height } = await get_image_size(file)
      _file.width = width
      _file.height = height
    }
    _file.url = res
    _file.status = 'done'
  }
  catch (error) {
    _file.status = 'failed'
    return Promise.reject(error)
  }
}
</script>

<template>
  <van-field class="dx-form-input my-uploader-field" name="uploader" label-align="top">
    <template #label>
      <span>{{ props.label }}</span>
      <span v-if="showTips" class="label-tips">(最多{{ limit }}张，每张不超过5M)</span>
    </template>
    <template #input>
      <van-uploader
        v-model="images"
        :preview-full-image="false"
        :after-read="onImageUpload"
        accept="image/*"
        :max-count="limit"
      >
        <div v-if="images.length < limit" class="my-uploader">
          <img class="!size-3.5" src="~/assets/image-icons/upload_image.png" alt="upload">
          <div class="text-base3">
            点击添加图片
          </div>
        </div>
      </van-uploader>
    </template>
  </van-field>
</template>

<style lang="postcss">
@import '~/assets/styles/form-item.css';
</style>
