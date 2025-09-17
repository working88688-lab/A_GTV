<script setup lang="ts">
import type { CategoryItem } from '@types'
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
} = useMyFetch<CategoryItem[]>({
  api: 'api/MvSearch/getStyle',
  immediate: true,
})

// 自定义标签
const customTag = ref()
const customTags = ref<string[]>([])

const selectTopic = ref<CategoryItem[]>([])
const showPicker = ref(false)

const selectTopicIds = computed(() => {
  return selectTopic.value.map(item => item.id)
})
const selectTopicTitles = computed(() => {
  return [...selectTopic.value.map(item => item.name), ...customTags.value].join(',')
})
function clearPicked() {
  showPicker.value = false
  selectTopic.value = []
}

function openTagPicker() {
  showPicker.value = true
}

function onSelectTopic(tag: CategoryItem[]) {
  selectTopic.value = tag
}

function addCustomTag() {
  if (customTag.value?.length > 4) {
    return __.$Toast('最多4个字')
  }
  if (customTag.value) {
    if ((selectTopic.value.length + customTags.value.length) < 4) {
      customTags.value.push(customTag.value)
      customTag.value = ''
    }
    else {
      __.$Toast('最多可添加4个标签')
    }
  }
}

function onRemoveCustomTag(index: number) {
  customTags.value.splice(index, 1)
}

const checkApi = __.$Api.createApi({
  url: 'api/Produce/check',
})
// 提交
const submiting = ref(false)
const hasRed = ref(false)
const formRef = useTemplateRef<FormInstance>('form')
function submit() {
  formRef.value?.submit()
}
async function onSubmit() {
  // if (!hasRed.value) {
  //   return __.$Toast('请确认已经阅读【汤头条视频上传规范】')
  // }
  const createSubmit = __.$Api.createApi({
    url: formState.type === 'long' ? 'api/Produce/createFeatured' : 'api/Produce/createSmall',
    axiosConfig: {
    },
  })

  try {
    submiting.value = true
    const { coins: amount, images, title, videos } = formState
    const tags = [...selectTopicIds.value, ...customTags.value]
    const mv = videos.map(item => item.url).join(',')
    const cover = images[0]
    await validate({
      title,
      tags,
      mv,
      cover: cover.url,
      video_type: 'r2',
    })

    const result = await checkApi({}) as any
    const { can_release_fee, can_release, can_not_release_tips, can_not_release_fee_tips } = result.data
    if (amount && amount > 0 && can_release_fee === 0) {
      return __.$Toast(can_not_release_fee_tips)
    }

    if (!amount && can_release === 0) {
      return __.$Toast(can_not_release_tips)
    }
    const res = await createSubmit({
      title,
      tags: selectTopicIds.value,
      tagText: customTags.value.join(','),
      mv: {
        source: mv,
        amount,
        title,
      },
      cover: {
        url: cover.url,
        width: cover.width,
        height: cover.height,
      },
    })

    if (res.status === 200) {
      reset()

      if (user.value.creator === 0) {
        __.$Alert({
          title: '加入 创作者享有特权',
          message: () => h('div', { class: 'grid grid-cols-2 gap-0.5' }, [
            h('div', { class: 'rounded-sm bg-base1 p-1' }, [h('div', { style: { color: '#fff' } }, '千万平台分红'), h('div', { style: { fontSize: '0.32rem' } }, '视频你来发，平台帮你赚钱，月薪平均1W+')]),
            h('div', { class: 'rounded-sm bg-base1 p-1' }, [h('div', { style: { color: '#fff' } }, '全链路流量池'), h('div', { style: { fontSize: '0.32rem' } }, '平台旗下18款流量产品曝光机会，收益翻倍涨+')]),
            h('div', { class: 'rounded-sm bg-base1 p-1' }, [h('div', { style: { color: '#fff' } }, '汤精阁创作培训'), h('div', { style: { fontSize: '0.32rem' } }, '1部手机即可开始创作平台全程辅导+')]),
            h('div', { class: 'rounded-sm bg-base1 p-1' }, [h('div', { style: { color: '#fff' } }, '无限盈利空间'), h('div', { style: { fontSize: '0.32rem' } }, '平均一部剪辑过几分钟的短片，就变现几百元+')]),
          ]),
          confirmButtonText: '申请成为创作者',
          showCancelButton: true,
        }).then(() => {
          router.replace('/my/blogger')
        })
      }
      else {
        __.$Alert({
          message: '发布成功，等待后台审核',
          confirmButtonText: '确定',
        }).then(() => {
          router.replace('/my/creation')
        })
      }
    }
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
  clearPicked()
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
      <dx-list>
        <van-form ref="form" @submit="onSubmit">
          <van-cell-group inset :border="false">
            <!-- <van-field
              class="dx-form-input"
              label-align="top"
              name="radio"
              label="类型"
              :border="false"
            >
              <template #input>
                <van-radio-group v-model="formState.type" direction="horizontal">
                  <van-radio class="!mr-3" shape="dot" name="long">
                    长视频
                  </van-radio>
                  <van-radio class="!mr-3" shape="dot" name="small">
                    小视频
                  </van-radio>
                </van-radio-group>
              </template>
            </van-field> -->

            <van-field
              v-model="selectTopicTitles"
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
              clearable
            />

            <van-field
              v-model.number="formState.coins"
              :border="false"
              type="number"
              class="dx-form-input amount"
              placeholder="设置价格0-999 金币"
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

            <!-- <div class="flex justify-center mt-3">
              <van-checkbox v-model="hasRed" checked-color="#ee0a24">
                请阅读并遵守 <dx-link :to="`/webview?url=${config.upload_protocol}&title=视频上传协议`" class="text-blue-200" @click.stop>
                  《汤头条视频上传规范》
                </dx-link>
              </van-checkbox>
            </div> -->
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
    v-model:show="showPicker"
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
