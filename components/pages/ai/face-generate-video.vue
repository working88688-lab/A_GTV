<script setup lang="ts">
import type { Ai } from '~/types'

const props = defineProps<{
  cache: Ai
}>()

const emit = defineEmits<{
  'clear': []
  'update:show': [e: boolean]
}>()

const __ = useNuxtApp()

const tpl_images = ref([])
const images = ref([])

const options = ref({} as any)

const { u } = storeToRefs(useUserStore())
const { value: paying } = useBoolean()
const { value: show_buy, open: open_buy } = useBoolean()

const { data, execute } = useMyFetch<any>({
  api: 'api/aimagic/pre_magic',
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

function onClose() {
  emit('update:show', false)
  emit('clear')
}

function delete_target_image() {
  options.value.thumb = ''
}

function onPay() {
  options.value = {}
  tpl_images.value = []
  images.value = []
  emit('clear')
  const message = () =>
    h('div', null, [
      h('div', null, [h('span', '提交成功,稍后前往（我的记录）中查看')]),
    ])
  return __.$Alert({
    title: '支付成功',
    message,
    showCancelButton: false,
    confirmButtonColor: 'var(--dx-primary-color)',
    cancelButtonText: '确定',
  }).then(() => {
    onClose()
  })
}

const router = useRouter()
function nav() {
  router.push('/my/recharge')
}

const aimagicApi = __.$Api.createApi({
  url: '/api/aimagic/generate_video',
})

function submit(type:number) {
  if (!options.value.thumb) {
    return __.$Alert({
      message: '请上传图片',
      confirmButtonColor: 'var(--dx-primary-color)',
    })
  }
  const user_coins = u.value.coins
  const message = () =>
      h('div', null, [
        h('div', { class: 'flex items-center justify-between mb-1' }, [h('span', `金币余额：${u.value.coins}`), h('span', { style: 'color:var(--dx-primary-color);text-decoration:underline', onClick: nav }, { default: () => `立即充值` })]),
        h('div', { class: 'flex items-center justify-between' }, [h('span', '支付金额'), h('span', `${props.cache.coins}金币`)]),
      ])
  if (
    (type === 0
      && (props.cache.coins > user_coins))
    || (type === 1 && Number(data.value.free_num) === 0)
  ) {
    return __.$Alert({
      title: '购买金币',
      message,
      confirmButtonColor: 'var(--dx-primary-color)',
      confirmButtonText: '立即购买',
      beforeClose(action) {
        if (action === 'confirm') {
          router.push('/my/recharge')
        }

        return true
      },
    })
  }

  options.value = {
    ...options.value,
    type,
    material_id: props.cache.id,
  }
  if(type === 0) {
    open_buy()
  } else {
    paying.value = true
    aimagicApi(options.value).then(res => {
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

function handleSuccess(res: any) {
  if (res.status === 1) {
    return true
  } else {
    __.$Alert(res.msg)
    return 'notAlert'
  }
}

const playing = ref(false)
const playerRef = useTemplateRef('player')

function onPlay() {
  playerRef.value?.proxy_player?.('play')
}
</script>

<template>
  <van-popup
    v-bind="$attrs"
    close-on-click-overlay
    position="bottom"
    :style="{ height: 'auto', maxHeight: '98%', width: '100%' }"
    :lock-scroll="false"
    teleport="body"
    safe-area-inset-bottom
    close-on-popstate
    round
    @click-overlay="onClose"
    @open="execute"
    @closed="onClose"
  >
    <div class="container bg-[#070202]">
      <div class="flex items-center justify-center text-normal  mx-1.5 py-1 relative">
        <span class="max-w-[180px] truncate">{{ props.cache?.title ?? '上传模板' }}</span>
        <nuxt-icon name="close" class="text-white text-2xl absolute top-1/2 -translate-y-1/2 right-0" @click="onClose" />
      </div>
      <div class="dx-grid-1 pl-2.1 pr-2.1">
        <div class=" h-[200px] overflow-hidden rounded-sm relative">
          <div class="h-[200px] w-[200px] mx-auto">
            <!-- <dx-image fit="cover" :src="props.cache.thumb" /> -->
            <xg-player
              :key="props.cache.id"
              ref="player"
              v-model:playing="playing"
              class="player"
              :src="props.cache.video"
              :controls="false"
              :poster="props.cache.thumb"
              :autoplay="false"
            />
          </div>

          <img
            v-show="!playing"
            class="preview-play"
            src="~/assets/image-icons/ai/play2.png"
            alt=""
            @click="onPlay"
          >
        </div>
        <div class="h-[150px] rounded  bg-[#FFFFFF0D] mt-1">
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
                  <img class="w-[47px]" src="@assets/image-icons/upload.png" alt="icon">
                  <div class="mt-1 text-center text-sm text-base3 leading-[1.4]">
                    <div>
                      点击上传人脸照片
                    </div>
                    图片大小不超过{{ data.max_size }}
                  </div>
                </div>

                <template #preview-delete>
                  <nuxt-icon class="rounded-full bg-white text-2xl text-primary" name="delete" />
                </template>
              </van-uploader>
            </template>
          </van-field>
        </div>
      </div>
      <div class="mt-3">
        <!-- <div class="mb-1 px-1">
          脸部注意事项：
        </div> -->
        <div class="dx-grid-4">
          <div class="flex-col-center">
            <div class="mb-1 h-6 w-6 relative">
              <dx-image :src="data.exp_correct_img" class="rounded" />
              <img class="absolute !size-2.5 right-0 bottom-0" src="~assets/image-icons/ai/success.png" alt="">
            </div>
            <span>近身照</span>
          </div>
          <div class="flex-col-center">
            <div class="mb-1 h-6 w-6 relative">
              <dx-image :src="data.exp_error1_img" class="rounded" />
              <img class="absolute !size-2.5 right-0 bottom-0" src="~assets/image-icons/ai/fail.png" alt="">
            </div>
            <span>上身有遮挡</span>
          </div>
          <div class="flex-col-center ">
            <div class="mb-1 h-6 w-6 relative">
              <dx-image :src="data.exp_error2_img" class="rounded" />
              <img class="absolute !size-2.5 right-0 bottom-0" src="~assets/image-icons/ai/fail.png" alt="">
            </div>
            <span>不是正面</span>
          </div>
          <div class="flex-col-center ">
            <div class="mb-1 h-6 w-6 relative">
              <dx-image :src="data.exp_error3_img" class="rounded" />
              <img class="absolute !size-2.5 right-0 bottom-0" src="~assets/image-icons/ai/fail.png" alt="">
            </div>
            <span>过于模糊</span>
          </div>
        </div>
        <!-- <div class="mt-1.5 px-1">
          注意事项：
        </div>
        <div class="text-base3 whitespace-pre-line px-1" v-html="data.ai_magic_tips" /> -->
      </div>

      <div class="dx-grid-1 mt-3 mb-1.5">
        <dx-button
          v-if="Number(data.free_num)"
          loading-text="上传中..."
          :loading="paying"
          style="color: rgb(155, 62, 20); border-radius: 2.5rem;"
          color="linear-gradient(to right, #ffc501, #ffb250)"
          block
          @click="submit(1)"
        >
          免费生成（剩余{{ data.free_num || 0 }}次）
        </dx-button>
        <dx-button  style="border-radius: 2.5rem;" class="text-white" @click="submit(0)">
          需要消耗{{ cache.coins ?? 0 }}金币 （当前余额{{ u.coins }}）
        </dx-button>
      </div>

      <!-- 购买提示弹框 -->
      <dx-buy-popup
        v-model:paying="paying"
        v-model:show="show_buy"
        api="api/aimagic/generate_video"
        :params="options"
        :show-success-alert="false"
        :coins="cache.coins"
        :free-num="Number(data.free_num)"
        :pay-type="options.type ? 0 : 1"
        success-text="上传成功,等待处理"
        :success-handler="handleSuccess"
        type="face"
        @pay:success="onPay"
      />
    </div>
  </van-popup>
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
    height: 100%;
    margin: 0;
    justify-content: center;
  }
  :deep(.van-image__img) {
    object-fit: contain !important;
  }
  :deep(.van-uploader__preview-delete) {
    top: 4px;
    right: 4px;
  }
}

.preview-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%,-50%);
  width: 40px;
  height: 40px;
  z-index: 2;
}

.player {
  :deep(.xgplayer-start) {
    display: none;
  }

  :deep(.dx-xg-player--placeholder) {
    &.xgplayer-nostart {

      --mask-color: rgba(0, 0, 0, 0.5);
      position: relative;
      &::before {
        content: '';
        display: block;
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.4);
        z-index: 1;
      }
    }
  }

}
</style>
