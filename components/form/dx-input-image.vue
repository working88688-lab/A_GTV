<script setup lang="ts">
import type { UploaderFileListItem } from 'vant'

const props = withDefaults(
  defineProps<{
    limit?: number
    label?: string
    showTips?: boolean
    size?: boolean
    customLabel?: boolean
  }>(),
  {
    limit: 9,
    label: '添加图片',
    showTips: true,
    size: false,
    customLabel: false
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
      <slot v-if="customLabel" name="label"></slot>
      <template v-else>
        <span>{{ props.label }}</span>
        <span v-if="showTips" class="label-tips">(最多{{ limit }}张，每张不超过5M)</span>
      </template>
    </template>
    <template #input>
      <van-uploader
        v-model="images"
        :preview-full-image="false"
        :after-read="onImageUpload"
        accept="image/*"
        :max-count="limit"
      >
        <div v-if="images.length < limit" class="my-uploader text-base6">
          <!-- <img class="!size-3.5" src="~/assets/image-icons/upload_image.png" alt="upload"> -->
          <nuxt-icon name="plus" class="text-4xl"/>
          <div> 上传图片 </div>
        </div>
      </van-uploader>
    </template>
  </van-field>
</template>

<style lang="postcss">
@import '~/assets/styles/form-item.css';
</style>
