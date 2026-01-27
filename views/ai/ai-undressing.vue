<script setup lang="ts">
const __ = useNuxtApp()

const tpl_images = ref([])
const images = ref([])
const options = ref({} as any)
const router = useRouter()

const { value: paying } = useBoolean()
const { value: show_buy, open: open_buy } = useBoolean()
const { u } = storeToRefs(useUserStore())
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
  execute()
  const message = () =>

    h('div', null, [
      h('div', null, '提交成功'),
      h('div', null, [h('span', '提交成功稍后前往（我的记录）中查看')]),
    ])
  return __.$Alert({
    message,
    showCancelButton: false,
    cancelButtonText: '确定',
  })
}
function nav() {
  router.push('/coin-recharge')
}

const aiStrip = __.$Api.createApi({
  url: '/api/ai/strip',
})

async function submit(type: number) {
  if (!options.value.thumb) {
    return __.$Alert({
      message: '请上传图片',
      confirmButtonColor: 'var(--dx-primary-color)',
    })
  }
  if (data.value.ai_ty_coins > u.value.coins && Number(data.value.free_num) === 0) {
    const message = () =>
      h('div', null, [
        h('div', { class: 'flex items-center justify-between mb-1' }, [h('span', `金币余额：${u.value.coins}`), h('span', { style: 'color:var(--dx-primary-color);text-decoration:underline', onClick: nav }, { default: () => `立即充值` })]),
        h('div', { class: 'flex items-center justify-between' }, [h('span', '支付金额'), h('span', `${data.value.ai_ty_coins}金币`)]),
      ])
    return __.$Alert({
      title: '购买金币',
      message,
      confirmButtonColor: 'var(--dx-primary-color)',
      confirmButtonText: '立即购买',
      beforeClose(action) {
        if (action === 'confirm') {
          router.push('/coin-recharge')
        }

        return true
      },
    })
  }
  // options.value = {
  //   ...options.value
  // }
  if(type === 0) {
    open_buy()
  } else {
    paying.value = true
    aiStrip(options.value).then(res => {
      if(res.status === 1){
        onPay()
      }
    }).finally(() => {
      paying.value = false
    }).catch(_ => {
      paying.value = false
    })
  }
}
</script>

<template>
  <div class="container  pt-2">
    <div class="flex-1 overflow-auto">
      <div class="dx-grid-1 h-[150px]">
        <div class="h-[150px] rounded-sm bg-[#FFFFFF0D]">
          <van-field
            class="my-upload h-full w-full"
            name="uploader"
            style="--van-cell-background:#0505050D"
            label-align="top"
          >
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
                  <img class="w-[48px]" src="@assets/image-icons/upload.png" alt="icon">
                  <div class="mt-1 text-base3 text-center text-sm leading-[1.4]">
                    <div>点击上传人物信息</div>
                    <div class="mt-1">
                      图片大小不超过{{ data.max_size }}
                    </div>
                  </div>
                </div>

                <template #preview-delete>
                  <nuxt-icon class="text-2xl text-primary" name="delete" />
                </template>
              </van-uploader>
            </template>
          </van-field>
        </div>
      </div>

      <div v-if="data.ai_ty_tips" class="my-1.5 px-1">
        注意事项：
      </div>
      <div class="whitespace-pre-line px-1.5 text-sm text-[#FFFFFF99]" v-html="data.ai_ty_tips" />
      <div>
        <div class="mb-1 mt-2 px-1 text-default">
          效果示例图：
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
    </div>
    <div class="dx-grid-1 py-2">
      <dx-button
        v-if="data.free_num > 0"
        style="color: rgb(155, 62, 20); border-radius: 2.5rem;"
        color="linear-gradient(to right, #ffc501, #ffb250)"
        :loading="paying"
        loading-text="上传中..."
        block
        @click="submit(1)"
      >
        免费生成（剩余{{ data.free_num || 0 }}次）
      </dx-button>
      <dx-button
        class="h-[40px]"
        style="border-radius: 2.5rem;"
        block
        @click="submit(0)"
      >
        需要消耗{{ data.ai_ty_coins }}金币 （当前余额{{ u.coins }}）
      </dx-button>
    </div>
    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:paying="paying"
      v-model:show="show_buy"
      api="api/ai/strip"
      :params="options"
      :coins="Number(data.ai_ty_coins)"
      :show-success-alert="false"
      :free-num="Number(data.free_num)"
      :pay-type="data.free_num > 0 ? 0 : 1"
      success-text="上传成功,等待处理"
      :success-handler="res => res.status === 1"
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
  :deep(.van-uploader__preview-delete) {
    top: 4px;
    right: 4px;
  }
  :deep(.van-image__img) {
    object-fit: contain !important;
  }

}
</style>
