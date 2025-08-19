<script setup lang="ts">
const __ = useNuxtApp()

const tpl_images = ref([])
const images = ref([])
const is_custom_tpl = ref(false)
const options = ref({} as any)
const route = useRoute()

const { value: paying } = useBoolean()
const { value: show_buy, open: open_buy } = useBoolean()
const { setMetaTitle, setNavbarTitle } = useNavbarTitle()

const { cache } = storeToRefs(useDynamicStore())

const { data, execute } = useMyFetch<any>({
  api: 'api/ai/pre_face',
})

async function upload_tpl_image(_file: any) {
  try {
    const res = await onImageUpload(_file, 'ground')

    options.value = {
      ...options.value,
      ...res,
    }
  }
  catch (error) {}
}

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

function delete_custom_tpl() {
  // is_custom_tpl.value = false

  options.value.ground = ''
}
function delete_tpl_img() {
  is_custom_tpl.value = true
}

function delete_target_image() {
  options.value.thumb = ''
}

function onPay() {
  options.value = {}
  tpl_images.value = []
  images.value = []
  is_custom_tpl.value = false
  __.$Alert({
    title: '支付成功',
    message: '提交成功，稍后请前往【AI换脸-记录】中查看！',
  })
}

const { key } = useKeepAlive({
  active: () => {
    execute()
    if (!route.query.id) {
      is_custom_tpl.value = true
    }
  },

  effect() {
    if (is_custom_tpl.value) {
      setTimeout(() => {
        setNavbarTitle('定制模板')
      }, 0)
    }
    else {
      setMetaTitle()
    }
  },

  reset() {
    options.value = {}
    is_custom_tpl.value = false
    images.value = []
    tpl_images.value = []
  },
})
const router = useRouter()
function submit(type: number) {
  if (is_custom_tpl.value) {
    if (!options.value.ground) {
      return __.$Alert('请上传模板')
    }
  }
  if (!options.value.thumb) {
    return __.$Alert('请上传图片')
  }
  const user_coins = data.value.coins
  const message
    = type === 1
      ? '免费次数不足'
      : () =>
          h('div', null, [
            h('div', null, '您的余额不足，请充值'),
            h('div', null, [h('span', null, '剩余汤币：'), h('span', { class: 'text-primary' }, user_coins)]),
          ])
  if (
    (type === 0
      && (is_custom_tpl.value
        ? data.value.ai_ht_coins > user_coins
        : cache.value[CACHE_KEY.AI_FACE].coins > user_coins))
      || (type === 1 && Number(data.value.free_num) === 0)
  ) {
    return __.$Alert({
      message,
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

  options.value = {
    ...options.value,
    type,
    material_id: is_custom_tpl.value ? undefined : cache.value[CACHE_KEY.AI_FACE].id,
  }
  open_buy()
}

watch(is_custom_tpl, (val) => {
  if (val) {
    setNavbarTitle('定制模板')
  }
  else {
    setMetaTitle()
  }
})
</script>

<template>
  <div :key="key" class="container">
    <div class="text-center text-normal mb-1 bg-base2 mx-1.5 py-0.5">
      处理一张照片的费用是
      <span class="text-myellow">{{ is_custom_tpl ? data.ai_ht_coins : (cache[CACHE_KEY.AI_FACE].coins ?? 0) }}汤币</span>
      ， 您有免费次数
      <span class="text-myellow">{{ data.free_num || 0 }}</span>
    </div>
    <div class="dx-grid-2 h-[230px]">
      <div v-if="is_custom_tpl" class="h-[230px] rounded-sm border border-dashed border-white bg-base2">
        <van-field class="my-upload h-full w-full" name="uploader" label-align="top">
          <template #input>
            <van-uploader
              v-model="tpl_images"
              :max-size="2 * 1024 * 1024"
              reupload
              :preview-full-image="false"
              :after-read="upload_tpl_image"
              accept="image/*"
              :max-count="1"
              @delete="delete_custom_tpl"
            >
              <div v-if="tpl_images.length < 1" class="flex-col-center h-full w-full px-3">
                <img class="w-[60px]" src="@assets/image-icons/upload.png" alt="icon">
                <div class="mt-0.5 text-center text-sm text-base3 leading-[1.4]">
                  <div>
                    点击上传人物信息
                  </div>
                  图片大小不超过{{ data.max_size }}
                </div>
              </div>

              <template #preview-delete>
                <nuxt-icon class="rounded-full bg-white text-4xl text-primary" name="minus" />
              </template>
            </van-uploader>
          </template>
        </van-field>
      </div>
      <div v-else class="aspect-h-4  aspect-w-3 h-[230px] overflow-hidden rounded-sm">
        <dx-image class="h-[230px]" :src="cache[CACHE_KEY.AI_FACE].thumb" />
        <div class="h-[230px]">
          <div class="flex justify-end">
            <nuxt-icon
              class="rounded-full bg-white text-4xl text-primary"
              name="minus"
              @click="delete_tpl_img"
            />
          </div>
        </div>
      </div>

      <div class="h-[230px] rounded-sm border border-dashed border-white  bg-base2">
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
                <div class="mt-0.5 text-center text-sm text-base3 leading-[1.4]">
                  <div>
                    点击上传人物信息
                  </div>
                  图片大小不超过{{ data.max_size }}
                </div>
              </div>

              <template #preview-delete>
                <nuxt-icon class="rounded-full bg-white text-4xl text-primary" name="minus" />
              </template>
            </van-uploader>
          </template>
        </van-field>
      </div>
    </div>
    <div>
      <div class="mb-1 mt-3 px-1">
        脸部注意事项：
      </div>
      <div class="dx-grid-3">
        <div class="flex-col-center">
          <div class="mb-1 h-6 w-6">
            <dx-image :src="data.exp_correct_img" />
          </div>
          <span>正确无遮挡</span>
        </div>
        <div class="flex-col-center">
          <div class="mb-1 h-6 w-6">
            <dx-image :src="data.exp_error1_img" />
          </div>
          <span>遮挡脸部</span>
        </div>
        <div class="flex-col-center">
          <div class="mb-1 h-6 w-6">
            <dx-image :src="data.exp_error2_img" />
          </div>
          <span>遮挡眼睛</span>
        </div>
      </div>
      <div class="my-1.5 px-1">
        注意事项：
      </div>
      <div class="text-base3 whitespace-pre-line px-1" v-html="data.ai_ht_tips" />
    </div>

    <div class="dx-grid-1 mt-3">
      <dx-button
        v-if="data.free_num"
        style="color: rgb(155, 62, 20)"
        color="linear-gradient(to right, #ffc501, #ffb250)"
        block
        @click="submit(1)"
      >
        免费解锁（剩余{{ data.free_num || 0 }}次）
      </dx-button>
      <dx-button class="text-white" @click="submit(0)">
        提交订单（{{ is_custom_tpl ? data.ai_ht_coins : (cache[CACHE_KEY.AI_FACE].coins ?? 0) }}汤币/次）
      </dx-button>
    </div>

    <!-- 购买提示弹框 -->
    <dx-buy-popup
      v-model:paying="paying"
      v-model:show="show_buy"
      :api="is_custom_tpl ? 'api/ai/customize_face' : 'api/ai/change_face'"
      :params="options"
      :show-success-alert="false"
      :coins="is_custom_tpl ? data.ai_ht_coins : cache[CACHE_KEY.AI_FACE].coins"
      :free-num="data.free_num"
      :pay-type="options.type ? 0 : 1"
      success-text="上传成功,等待处理"
      :success-handler="res => res.status === 200"
      type="face"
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
    height: 230px;
    margin: 0;
  }
}

:deep(.van-uploader__preview-delete) {
  background-color: #fff;
  border-radius: 50%;
}
</style>
