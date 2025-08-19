<script setup lang="ts">
const __ = useNuxtApp()

const tpl_images = ref([])
const images = ref([])
const options = ref({} as any)
const router = useRouter()

const { value: paying } = useBoolean()
const { value: show_buy, open: open_buy } = useBoolean()

const { data, execute } = useMyFetch<any>({
  api: 'api/ai/pre_strip',
  immediate: true,
})

async function upload_image(_file: any) {
  try {
    const res = await onImageUpload(_file)

    options.value = {
      ...options.value,
      ...res,
    }
  }
  catch (error) {}
}

async function onImageUpload(_file: any, prefix = 'thumb') {
  try {
    _file.status = 'uploading'
    const file = await image_compressor(_file.file)

    const thumb = (await __.$Api.uploadImage({ file, useCompress: false })) as unknown as string
    const size = await get_image_size(file)
    _file.url = thumb
    _file.status = 'done'
    return {
      [`${prefix}`]: thumb,
      [`${prefix}_w`]: size.width,
      [`${prefix}_h`]: size.height,
    }
  }
  catch (error) {
    _file.status = 'failed'
    return Promise.reject(error)
  }
}

function delete_target_image() {
  options.value.thumb = ''
}

function onPay() {
  options.value = {}
  tpl_images.value = []
  images.value = []

  __.$Alert({
    title: '支付成功',
    message: '提交成功，稍后请前往【AI脱衣-记录】中查看！',
  })
}

async function submit() {
  if (!options.value.thumb) {
    return __.$Alert('请上传图片')
  }
  if (data.value.ai_ty_coins > data.value.coins && Number(data.value.free_num) === 0) {
    return __.$Alert({
      message: '免费次数或者汤币不足，请选择以下方式继续为心仪女孩脱衣',
      confirmButtonText: '前往充值',
      showCancelButton: true,
      cancelButtonText: '分享好友',
      beforeClose(action) {
        if (action === 'confirm') {
          router.push('/my/recharge?type=1')
        }

        if (action === 'cancel') {
          router.push('/share/index')
        }

        return true
      },
    })
  }
  // options.value = {
  //   ...options.value
  // }
  open_buy()
}
</script>

<template>
  <div class="container">
    <div class="text-center text-normal mb-1 bg-base2 mx-1.5 py-0.5">
      处理一张照片的费用是
      <span class="text-myellow">{{ data.ai_ty_coins }}汤币</span>
      ， 您有免费次数
      <span class="text-myellow">{{ data.free_num || 0 }}</span>
    </div>
    <div class="dx-grid-1 h-[150px]">
      <div class="h-[150px] rounded-sm border border-dashed border-white bg-base2">
        <van-field class="my-upload h-full w-full" name="uploader" label-align="top">
          <template #input>
            <van-uploader
              v-model="images"
              reupload
              :preview-full-image="false"
              :after-read="upload_image"
              accept="image/*"
              :max-count="1"
              @delete="delete_target_image"
            >
              <div v-if="images.length < 1" class="flex-col-center h-full w-full px-3">
                <img class="w-[60px]" src="@assets/image-icons/upload.png" alt="icon">
                <div class="mt-0.5 text-base3 text-center text-sm leading-[1.4]">
                  <div>点击上传人物信息</div>
                  <div>图片大小不超过{{ data.max_size }}</div>
                </div>
              </div>

              <template #preview-delete>
                <nuxt-icon class="text-4xl text-primary" name="minus" />
              </template>
            </van-uploader>
          </template>
        </van-field>
      </div>
    </div>
    <div class="dx-grid-1 mt-1.5">
      <dx-button
        v-if="data.free_num"
        class="h-[40px]"
        :loading="paying"
        block
        @click="submit"
      >
        立即脱衣
      </dx-button>
    </div>
    <div class="my-1.5 px-1">
      注意事项：
    </div>
    <div class="whitespace-pre-line px-1 text-base3" v-html="data.ai_ty_tips" />
    <div>
      <div class="mb-1 mt-2 px-1 text-default">
        效果示例图
      </div>
      <div class="dx-grid-2">
        <dx-cover :poster="data.exp_before_img">
          <div class="dx-cover-top-left rounded-sm bg-primary px-[4px] py-[2px]">
            去衣前
          </div>
        </dx-cover>
        <dx-cover :poster="data.exp_after_img">
          <div class="dx-cover-top-left rounded-sm bg-primary px-[4px] py-[2px]">
            去衣后
          </div>
        </dx-cover>
      </div>
    </div>

    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:paying="paying"
      v-model:show="show_buy"
      api="api/ai/strip"
      :params="options"
      :coins="data.ai_ty_coins"
      :show-success-alert="false"
      :free-num="Number(data.free_num)"
      :pay-type="data.free_num > 0 ? 0 : 1"
      success-text="上传成功,等待处理"
      :success-handler="res => res.status === 200"
      type="strip"
      @pay:success="onPay"
    />
  </div>
</template>

<style lang="postcss" scoped>
.my-upload {
  padding: 0;
  :deep(.van-uploader__preview),
  :deep(.van-uploader__wrapper),
  :deep(.van-field__control),
  :deep(.van-field__body),
  :deep(.van-uploader),
  :deep(.van-image),
  :deep(.van-cell__value) {
    width: 100%;
    height: 150px;
    margin: 0;
  }
  :deep(.van-uploader__input-wrapper) {
    width: 100%;
  }
}
</style>
