<script setup lang="ts">
import type { CategoryItem, VideoPreUpload } from '@types'
import type { FormInstance, UploaderFileListItem } from 'vant'

interface MyUploaderFileListItem extends UploaderFileListItem {
  width: number
  height: number
}

const __ = useNuxtApp()
const route = useRoute()

const router = useRouter()
const { config } = storeToRefs(useGlobalStore())

const { u: user } = storeToRefs(useUserStore())

const formState = reactive({
  type: 'long',
  title: '',
  coins: undefined,
  toClub: true,
  images: [] as unknown as MyUploaderFileListItem[],
  videos: [] as unknown as MyUploaderFileListItem[],
})

const { validate } = useValidator(
  {
    mv: {
      type: 'string',
      required: true,
      message: '请上传视频',
    },
    title: [
      {
        type: 'string',
        required: true,
        message: '请输入标题',
      },
      { min: 10, message: '标题长度不小于10个字数' },
      { max: 20, message: '标题长度不多于20个字数' }
    ],
    cover: {
      type: 'string',
      required: true,
      message: '请上传封面',
    },
    tags: {
      type: 'array',
      required: true,
      message: '请添加标签',
      min: 1,
    },
  },
)

const {
  data: topics,
  loading,
} = useMyFetch<VideoPreUpload>({
  api: '/api/mv/preUpload',
  immediate: true,
  success() { },
})

const selectTopic = ref<CategoryItem[]>([])
const showPicker = ref(false)

// 标签回显
const selectTopicIds = computed(() => {
  return selectTopic.value.join(',')
})

function openTagPicker() {
  showPicker.value = true
}
// 选择标签
function onSelectTopic(tag: CategoryItem[]) {
  selectTopic.value = tag
}

// 提交
const submiting = ref(false)
const formRef = useTemplateRef<FormInstance>('form')

// 提交
function submit() {
  formRef.value?.submit()
}
async function onSubmit() {
  const createSubmit = __.$Api.createApi({
    url: '/api/mv/upload',
    axiosConfig: {
      showSuccess: true,
    },
  })
  try {
    submiting.value = true
    const { coins, images, title, videos } = formState
    const tags = [...selectTopicIds.value]
    const mv = videos.map(item => item.url).join(',')
    const cover = images[0]
    await validate({
      title,
      tags,
      mv,
      cover: cover.url,
      video_type: 'r2',
    })

    const params = {
      title,
      tags: selectTopicIds.value,
      coins,
      img_url: cover.url,
      url: mv,
      thumb_width: cover.width,
      thumb_height: cover.height,
    }
    const res = await createSubmit(params)
    reset()
  }
  catch (error) {
    // ignore
  }
  finally {
    submiting.value = false
  }
}

function reset() {
  selectTopic.value = []
  formState.type = 'long'
  formState.title = ''
  formState.toClub = true
  formState.coins = undefined
  formState.images = []
  formState.videos = []
  submiting.value = false
}
const { key } = useKeepAlive({
  reset,
  active() {
    if (route.query.type) {
      formState.type = route.query.type as string
    }
  },
})
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <div class="scroll-container">
      <dx-list :loading="loading">
        <van-form ref="form" @submit="onSubmit">
          <van-cell-group inset :border="false">
            <van-field
              v-model="selectTopicIds"
              class="dx-form-input topic-picker"
              is-link
              readonly
              name="picker"
              label-align="top"
              :border="false"
              placeholder="请选择标签，最多选择3个"
              :clickable="false"
              @click="openTagPicker"
            />

            <van-field
              v-model="formState.title"
              :border="false"
              class="dx-form-input"
              autocomplete="off"
              placeholder="输入标题，最多20字"
              maxlength="20"
              clearable
            />

            <van-field
              v-model.number="formState.coins"
              :border="false"
              type="number"
              class="dx-form-input amount"
              :max="topics.price_max"
              :placeholder="`设置价格0-${topics.price_max || 0} 金币`"
              autocomplete="off"
              clearable
            >
              <template #left-icon>
                <img class="w-[18px]" src="~/assets/images/video/icon-gold.png" alt="">
              </template>
              <template #right-icon>
                <span class="text-sm text-base6">不设置则免费</span>
              </template>
            </van-field>

            <div class="grid grid-cols-1">
              <dx-input-image
                v-model="formState.images"
                :border="false"
                size
                :show-tips="false"
                :limit="1"
                :custom-label="true"
              >
                <template #label>
                  <span class="text-normal text-white mr-0.5">最多上传 1 张，最大每张1M以内</span>
                  <span class="text-sm text-base6">第一张默认为封面</span>
                </template>
              </dx-input-image>
            </div>

            <dx-input-video
              v-model="formState.videos"
              :border="false"
              label="上传视频 最大800M以内"
              tips=""
            />
          </van-cell-group>
        </van-form>
      </dx-list>
    </div>
    <div class="mx-2.2 mb-[50px] btn-group">
      <dx-button
        block
        round
        :loading="submiting"
        loading-text="发布中"
        @click="submit"
      >
        确认发布
      </dx-button>
    </div>
  </div>

  <tag-list
    v-if="topics.tags?.length"
    v-model:show="showPicker"
    :list="topics.tags"
    @sure="onSelectTopic"
  />
</template>

<style lang="postcss" scoped>
@import '@assets/styles/publish.css';

.btn-group {

  :deep(.van-button) {
    border: none;
    height: 44px;
    background-image: var(--btn-linear-gradient-bg);

    .van-button__text {
      font-size: 16px;
    }
  }
}
</style>
