<script setup lang="ts">
import type { UploaderFileListItem } from 'vant'

const props = withDefaults(
  defineProps<{
    limit?: number
    placeholder?: string
    previewImage?: boolean
  }>(),
  {
    limit: 9,
    placeholder: '+上传图片',
    previewImage: true,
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
  <van-field class="dx-form-input" name="uploader" label-align="top">
    <template #input>
      <van-uploader
        v-model="images"
        :preview-full-image="false"
        :after-read="onImageUpload"
        accept="image/*"
        :max-count="limit"
        :preview-image="previewImage"
      >
        <div class="my-uploader">
          {{ placeholder }}
        </div>
      </van-uploader>
    </template>
  </van-field>
</template>

<style lang="postcss"></style>
