<script setup lang="ts">
import type { ForumItem } from '@types'
import type { FormInstance, UploaderFileListItem } from 'vant'

const __ = useNuxtApp()
const route = useRoute()

const router = useRouter()

const formState = reactive({
  p_type: 0,
  title: '',
  contact: '',
  coins: undefined,
  content: '',
  images: [] as unknown as UploaderFileListItem[],
  videos: [] as unknown as UploaderFileListItem[],
})

const { validate } = useValidator(
  {
    topic_id: {
      type: 'string',
      required: true,
      message: '请选择话题',
    },
    title: [
      {
        type: 'string',
        required: true,
        message: '请输入标题',
      },
      { min: 8, message: '标题长度不小于8个字数' },
    ],
    content: {
      type: 'string',
      required: true,
      message: '请输入内容',
    },
    medias: {
      type: 'array',
      required: true,
      message: '请添加图片或者视频',
      min: 1,
    },
  },
)

const createPost = __.$Api.createApi({
  url: 'api/community/post',
  axiosConfig: {
    showError: true,
    showSuccess: true,
  },
})
const {
  onPick: onSelectTopic,
  picked: selectTopic,
  pickedValues: selectTopicIds,
  showPicker,
  openPicker: openTagPicker,
  clearPicked,
  pickedTitles: selectTopicTitles,
} = usePicker<ForumItem>('id', 'name', { max: 5 })

const submiting = ref(false)
async function onSubmit() {
  try {
    submiting.value = true
    const { content, coins, images, title, videos, p_type, contact } = formState
    const topic_id = selectTopicIds.value.join(',')
    const medias = [...images, ...videos].map(item => ({ media_url: item.url }))

    if (p_type === 2 && !contact) {
      return __.$Toast('请填写联系方式')
    }

    await validate({
      title,
      content,
      topic_id,
      medias,
    })

    await createPost({
      p_type,
      title,
      content,
      contact,
      coins: coins || 0,
      topic_id,
      medias: JSON.stringify(medias),
      video_type: 'r2',
    })
    reset()
    __.$Alert({
      message: '帖子发布成功，等待后台审核\n 您可以前往我的圈子查看审核状态',
      confirmButtonText: '继续发布',
      cancelButtonText: '我的圈子',
      showCancelButton: true,
    }).catch(() => {
      router.push('/my/post')
    })
  }
  catch (error) {
    // ignore
  }
  finally {
    submiting.value = false
  }
}

function onTypeChange() {
  selectTopic.value = []
}

function reset() {
  selectTopic.value = []
  formState.p_type = 0
  formState.title = ''
  formState.coins = undefined
  formState.images = []
  formState.videos = []
  submiting.value = false
  formState.content = ''
  clearPicked()
}

const {
  data: topics,
  execute,
  loading,
} = useMyFetch<ForumItem[]>({
  api: 'api/community/topic_opt',
})
function onOpen() {
  execute({
    p_type: formState.p_type,
  })
}
const { config } = storeToRefs(useGlobalStore())

const { key } = useKeepAlive({
  reset,
  active() {
    formState.p_type = Number(route.query.p_type || 0) || 0
  },
})

const formRef = useTemplateRef<FormInstance>('form')
function submit() {
  formRef.value?.submit()
}
</script>

<template>
  <div v-if="key" :key="key" class="container">
    <dx-navbar
      class="my-nav-bar"
      :border="false"
      title="发布帖子"
      left-arrow
      @click-left="$router.back"
      @click-right="$router.push('/post/rule')"
    >
      <template #right>
        <div class="text-normal text-base3">
          规则
        </div>
      </template>
    </dx-navbar>
    <div class="scroll-container">
      <dx-list>
        <van-form ref="form" @submit="onSubmit">
          <van-cell-group inset :border="false">
            <van-field
              class="dx-form-input"
              label-align="top"
              name="radio"
              label="类型"
              :border="false"
            >
              <template #input>
                <van-radio-group v-model="formState.p_type" direction="horizontal" @change="onTypeChange">
                  <van-radio
                    v-for="item in config.plaza"
                    :key="item.p_type"
                    class="!mr-3"
                    shape="dot"
                    :name="item.p_type"
                  >
                    {{ item.name }}
                  </van-radio>
                </van-radio-group>
              </template>
            </van-field>
            <van-field
              v-model="selectTopicTitles"
              class="dx-form-input topic-picker"
              is-link
              readonly
              name="picker"
              label="话题"
              label-align="top"
              :border="false"
              placeholder="请选择话题"
              :clickable="false"
              @click="openTagPicker"
            />

            <van-action-sheet
              v-model:show="showPicker"
              teleport="body"
              title="选择话题"
              @open="onOpen"
            >
              <div v-if="loading" class="flex-center my-1">
                <van-loading type="spinner" class="!text-primary" />
              </div>
              <div class="topic-list">
                <div class="grid grid-cols-4 gap-0.5 px-0.5">
                  <div
                    v-for="(topic, index) in topics"
                    :key="index"
                    class="topic-list_item"
                    :class="{
                      'topic-list_item-active': selectTopicIds.includes(topic.id),
                    }"
                    @click="onSelectTopic(topic)"
                  >
                    {{ topic.name }}
                  </div>
                </div>
              </div>
            </van-action-sheet>

            <van-field
              v-if="formState.p_type === 2"
              v-model="formState.contact"
              :border="false"
              class="dx-form-input"
              label-align="top"
              placeholder="请填写联系方式"
              label="联系方式"
              autocomplete="off"
              clearable
            />
            <van-field
              v-else
              v-model="formState.coins"
              :border="false"
              type="number"
              class="dx-form-input"
              label-align="top"
              placeholder="设置解锁金币，不设置则为免费"
              label="价格"
              autocomplete="off"
              clearable
            />
            <van-field
              v-model="formState.title"
              :border="false"
              label-align="top"
              class="dx-form-input"
              label="标题"
              autocomplete="off"
              placeholder="填写标题"
              clearable
            />
            <van-field
              v-model="formState.content"
              rows="5"
              :border="false"
              label-align="top"
              type="textarea"
              label="内容"
              autocomplete="off"
              class="my-textarea dx-form-input"
              placeholder="请输入内容"
            />

            <dx-input-image v-model="formState.images" :border="false" :limit="9" />

            <dx-input-video v-model="formState.videos" :border="false" />
          </van-cell-group>
        </van-form>
      </dx-list>
    </div>
    <div class="my-1 mx-1.5">
      <dx-button
        block
        :loading="submiting"
        loading-text="发布中"
        native-type="button"
        @click="submit"
      >
        发布
      </dx-button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@assets/styles/publish.css';
</style>
