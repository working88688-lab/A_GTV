<script setup lang="ts">
import type { UploaderFileListItem } from 'vant'

import type { VideoItem } from '~/types'

const __ = useNuxtApp()
useNavbarTitle()
const formState = reactive<{
  title: string
  image: UploaderFileListItem[]
}>({
  title: '',
  image: [],
})

// 选择视频
const showPicker = ref(false)

const selects = ref<VideoItem[]>([])
const selectIds = computed(() => {
  return selects.value.map(item => item.id)
})

function onSelect(item: VideoItem) {
  const index = selectIds.value.indexOf(item.id)
  if (index >= 0) {
    selects.value.splice(index, 1)
  }
  else {
    if (selects.value.length >= 10) {
      return __.$Toast('最多只能选择10个')
    }
    selects.value.push(item)
  }
}

function onConfirm() {
  showPicker.value = false
}

// 提交
const { validate } = useValidator(
  {
    title: {
      type: 'string',
      required: true,
      message: '请填写合集名称',
    },
    image: {
      type: 'string',
      required: true,
      message: '请添加封面',
    },

    mv_ids: {
      type: 'string',
      required: true,
      message: '请选择要添加的视频',
    },
  },
)

const router = useRouter()
const loading = ref(false)

async function onSubmit() {
  try {
    const { title, image: _image } = formState
    const mv_ids = selectIds.value.join(',')
    const image = _image.map((item) => {
      return item._remote_url || item.url
    }).join(',')
    await validate({
      title,
      mv_ids,
      image,
    })
    loading.value = true
    const createApi = __.$Api.createApi({
      url: route.query.id ? 'api/compilation/update' : 'api/compilation/create',
      axiosConfig: {
        showSuccess: true,
      },
    })

    const params = route.query.id
      ? {
          title,
          image,
          mv_ids,
        }
      : {
          title,
          image,
          mv_ids,
          id: route.query.id,
        }
    await createApi(params)

    __.$Alert({
      message: '添加合集成功',
      confirmButtonText: '继续添加',
      showCancelButton: true,
      cancelButtonText: '返回',
    }).catch(() => {
      router.back()
    })
  }
  catch (error) {
  }
  finally {
    loading.value = false
  }
}

const route = useRoute()

const { listData, execute, loading: _loading } = useFetchList<VideoItem>({
  api: 'api/compilation/mvlist',
})
const dynamicStore = useDynamicStore()
const { cryptoImage } = useImageCrypto()
onBeforeMount(() => {
  const { id } = route.query
  if (id) {
    const { title, image_url } = dynamicStore.cache.COLLECT

    Promise.all([execute({
      id,
    }), cryptoImage(image_url)])
      .then(([_, url]) => {
        listData.value.forEach((item) => {
          selects.value.push(item)
        })

        formState.image = [
          {
            url,
            _remote_url: image_url,
            isImage: true,
          },
        ]

        formState.title = title
      })
  }
})
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <dx-spin v-if="route.query.id && _loading" />
      <template v-else>
        <van-field
          v-model="formState.title"
          :border="false"
          label-align="top"
          label="合集名称"
          class="dx-form-input"
          placeholder="请填写合集名称"
          autocomplete="off"
          clearable
        />

        <dx-input-image
          v-model="formState.image"
          :border="false"
          label="添加封面"
          :limit="1"
        />

        <van-field
          v-model="formState.title"
          :border="false"
          label-align="top"
          label="合集视频"
          class="dx-form-input video-list"
          autocomplete="off"
          clearable
        >
          <template #label>
            <div class="flex items-center text-xl mb-0.5">
              <span class="mr-1.5">视频</span>
              <dx-button size="mini" type="success" @click="showPicker = true">
                <van-icon name="plus" />
                添加视频
              </dx-button>
            </div>
          </template>
          <template #input>
            <dx-x-list v-if="selects.length" :key="selects.length" class="h-[110px]">
              <div v-for="(item) in selects" :key="item.id" class="inline-block w-14 mx-0.5">
                <div class="w-14">
                  <dx-cover class="aspect-w-16 aspect-h-11" :poster="item.thumb_cover">
                    <div class="absolute left-0 right-0 bottom-0 linear-bg flex text-sm px-[2px]">
                      <div>{{ $Utils.formatNumber(item.count_play) }}播放</div> <div class="ml-auto">
                        {{ item.duration_str }}
                      </div>
                    </div>

                    <div class="absolute right-0.5 top-0.5 text-4xl" @click="onSelect(item)">
                      <van-icon name="delete-o" />
                    </div>
                  </dx-cover>
                </div>
                <div class="truncate">
                  {{ item.title }}
                </div>
              </div>
            </dx-x-list>
            <div v-else class="h-[110px] flex justify-center w-full">
              <dx-empty :size="['3rem', '1.5rem']" description="请选择您要添加到合集的视频" />
            </div>
          </template>
        </van-field>
      </template>
    </div>
    <div class="px-1 my-1">
      <dx-button :loading="loading" block @click="onSubmit">
        添加
      </dx-button>
    </div>

    <van-action-sheet
      v-model:show="showPicker"
      teleport="body"
    >
      <template #description>
        <div class="flex justify-between">
          <dx-button type="default" class="!h-[32px]" @click="showPicker = false">
            取消
          </dx-button>
          <div>选择视频</div>
          <dx-button class="!h-[32px]" @click="onConfirm">
            保存
          </dx-button>
        </div>
      </template>

      <div class="p-1.5 video-container">
        <dx-hoc-list class="grid grid-cols-1 gap-1" api="api/Produce/releaseWorks">
          <template #item="{ item }">
            <select-video
              :key="item.id"
              :is-select="selectIds.includes(item.id)"
              type="select"
              :item="item"
              @select="onSelect(item)"
            />
          </template>
        </dx-hoc-list>
      </div>
    </van-action-sheet>
  </div>
</template>

<style lang="postcss" scoped>
.video-container {
  height: 60vh;
}

.video-list {
  :deep(.van-field__value) {
    width: 100%;
  }
}
</style>
