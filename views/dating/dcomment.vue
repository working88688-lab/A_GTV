<script setup lang="ts">
const UPLOAD_IMGS_LIMIT = 6

const __ = useNuxtApp()
const route = useRoute()
const formState = reactive({
  content: '',
  images: [],
})
const { validate } = useValidator({
  content: {
    type: 'string',
    required: true,
    message: '请输入内容',
  },
})

const commentApi = __.$Api.createApi({
  url: route.query.type ? 'api/chat/create_comment' : 'api/girl/create_comment',
  axiosConfig: {
    throwError: false,
    showError: false,
  },
})

async function onSubmit() {
  try {
    await validate(formState)
    const res = await commentApi({
      [`${route.query.type ? 'order_id' : 'id'}`]: route.query.id,
      content: formState.content,
      image_json: JSON.stringify(
        formState.images.map(item => ({
          url: item.url,
          width: 0,
          height: 0,
        })),
      ),
    })

    if (res.status === 551) {
      return __.$Alert(res.msg)
    }

    __.$Back()
  }
  catch (error) {
    __.$Toast(error)
    console.log('error: ', error)
  }
}

async function onImageUpload(_file: any) {
  try {
    _file.status = 'uploading'
    const file = await image_compressor(_file.file)

    const res = await __.$Api.uploadImage({ file, useCompress: false })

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
  <div class="container">
    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
          v-model="formState.content"
          rows="5"
          label-align="top"
          label="服务评价"
          type="textarea"
          class="dx-form-input"
          placeholder="可从妹子颜值、服务技术、整体环境等方面进行评价"
        />
        <van-field name="uploader" label-align="top">
          <template #label>
            <span>上传图片( {{ formState.images.length }}/ {{ UPLOAD_IMGS_LIMIT }})</span>
          </template>
          <template #input>
            <van-uploader
              v-model="formState.images"
              :preview-full-image="false"
              :after-read="onImageUpload"
              accept="image/*"
              :max-count="UPLOAD_IMGS_LIMIT"
            >
              <div v-show="formState.images.length < UPLOAD_IMGS_LIMIT" class="my-uploader-icon">
                <van-icon name="plus" size="1.2rem" />
              </div>
            </van-uploader>
          </template>
        </van-field>
      </van-cell-group>
      <div style="margin: 1.2rem 0.4rem">
        <dx-button round block native-type="submit">
          发布
        </dx-button>
      </div>
    </van-form>
  </div>
</template>

<style lang="postcss" scoped>
:deep(.van-image.van-uploader__preview-image) {
  width: 90px;
  height: 90px;
}

.my-uploader-icon {
  width: 90px;
  height: 90px;
  border: 1px dashed #999;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--dx-search-tag-bg-color);
}
</style>
