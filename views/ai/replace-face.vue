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
  execute()
  __.$Store.user.info()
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
            h('div', null, [h('span', null, '剩余金币：'), h('span', { class: 'text-primary' }, user_coins)]),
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
      cancelButtonText: '取消',
      beforeClose(action) {
        if (action === 'confirm') {
          router.push('/my/recharge?type=1')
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

// 生成
function produced() {
  if (data.value.free_num) {
    return submit(1)
  }
  submit(0)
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
    <div class="dx-grid-2 p-2.2 pb-0">
      <div v-if="is_custom_tpl" class="h-[220px] rounded-sm border border-[#444]">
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
                <img class="w-[64px]" src="@assets/images/ai/folder.png" alt="icon">
                <div class="mt-0.5 text-center leading-[1.4]">
                  <p class="text-2xl mb-2.2">
                    点击上传模板
                  </p>
                  <p class="text-sm text-base8 h-2.5" />
                </div>
              </div>

              <template #preview-delete>
                <nuxt-icon class="rounded-full bg-white text-4xl text-primary" name="minus" />
              </template>
            </van-uploader>
          </template>
        </van-field>
      </div>
      <div v-else class="aspect-h-4  aspect-w-3 h-[220px] overflow-hidden rounded-sm">
        <dx-image class="h-[220px]" :src="cache[CACHE_KEY.AI_FACE].thumb" />
        <div class="h-[220px]">
          <!-- <div class="flex justify-end">
            <nuxt-icon
              class="rounded-full bg-white text-4xl text-primary"
              name="minus"
              @click="delete_tpl_img"
            />
          </div> -->
        </div>
      </div>

      <div class="h-[220px] rounded-sm border border-[#444]">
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
                <img class="w-[64px]" src="@assets/images/ai/template.png" alt="icon">
                <div class="mt-0.5 text-center leading-[1.4]">
                  <p class="text-2xl mb-2.2">
                    上传人脸照片
                  </p>
                  <p class="text-sm text-base8">
                    图片大小不超过{{ data.max_size }}
                  </p>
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
    <div class="px-2.2">
      <div class="tips-title text-xl">
        脸部注意事项：
      </div>
      <div class="dx-grid-3 px-0 gap-[36px]">
        <div class="flex-col-center tips-item">
          <div class="w-full h-full">
            <dx-image :src="data.exp_correct_img" />
          </div>
          <span>正朝无遮挡</span>
        </div>
        <div class="flex-col-center tips-item">
          <div class="w-full h-full">
            <dx-image :src="data.exp_error1_img" />
          </div>
          <span>遮挡脸部</span>
        </div>
        <div class="flex-col-center tips-item">
          <div class="w-full h-full">
            <dx-image :src="data.exp_error2_img" />
          </div>
          <span>遮挡眼睛</span>
        </div>
      </div>
      <div class="text-base3 whitespace-pre-line mt-[41px]" v-html="data.ai_ht_tips" />
    </div>
    <div class="btn-box flex items-center justify-between">
      <div class="flex-center">
        <div class="text-center mr-2.2">
          <p class="text-base3 text-mini">
            消耗金币
          </p>
          <p class="text-default text-[#ffe8a2]">
            {{ is_custom_tpl ? data.ai_ht_coins : (cache[CACHE_KEY.AI_FACE].coins ?? 0) }}
          </p>
        </div>
        <div class="text-center">
          <p class="text-base3 text-mini">
            免费次数
          </p>
          <p class="text-default">
            {{ data.free_num || 0 }}
          </p>
        </div>
      </div>
      <dx-button class="w-[200px]" round @click="produced">
        立即生成
      </dx-button>
    </div>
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
    type="face"
    @pay:success="onPay"
  />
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

.container {
  --bottom-height: 75.8px;

  padding-bottom: var(--bottom-height);
}

.tips-title {
  position: relative;
  padding-left: 12px;
  margin: 24.5px 0 13px;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    top: 3px;
    width: 4px;
    height: 18px;
    border-radius: 1px;
    background-image: linear-gradient(174deg, #4577ff 0%, #4d3af9 99%);
  }
}

.tips-item {
  position: relative;
  height: 133.5px;

  & > span {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    text-align: center;
  }
  :deep(.dx-image--element) {
    object-fit: contain !important;

  }
}

.btn-box  {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 0 16px;
  height: var(--bottom-height);
  background-color: #000000;

  :deep(button) {
    height: 44px;
    border-radius: 32px;
    background-image: linear-gradient(to bottom, #36f, #4e3af9 200%);

    .van-button__text {
      font-size: 16px;
      font-weight: 500;
    }
  }

}
</style>
