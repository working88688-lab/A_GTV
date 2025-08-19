<script setup lang="ts">
interface IConfig {
  name: string
  share_title: string
  share: string[]
  rule: Array<{
    image: string
    reached: number
    reached_image: string
    title: string
  }>
  type: string
}

const { data } = useMyFetch<IConfig[]>({
  api: 'api/creator/preCheck',
  immediate: true,
})

const __ = useNuxtApp()

const applyApi = __.$Api.createApi({
  url: 'api/creator/apply',
})

const have_all_reached = computed(() => {
  return data.value?.[0]?.rule?.every?.(item => item.reached === 1) ?? false
})

const items = computed(() => {
  return data.value?.filter?.(item => item.type === '1') ?? []
})

const formState = reactive({
  tag: '',
  description: '',
  contact: '',
})

const { validate } = useValidator(
  {

    description: {
      type: 'string',
      required: true,
      message: '请填写签名',
    },

    tag: {
      type: 'string',
      required: true,
      message: '请选择标签',
    },

    // contact: {
    //   type: 'string',
    //   required: true,
    //   message: '请填写您的联系方式',
    // },
  },
)

const submiting = ref(false)
async function apply() {
  if (have_all_reached.value) {
    try {
      const { tag, description, contact } = formState
      await validate({
        tag,
        description,
        contact,
      })
      submiting.value = true
      await applyApi({
        tag,
        description,
        contact,
        type: '1',
      })
    }
    catch (error) {

    }
    finally {
      submiting.value = false
    }
  }
  else {
    __.$Toast('申请创作者条件有未达标！')
  }
}

const { data: tags } = useMyFetch<Array<{ tag_name: string, id: number }>>({
  api: 'api/user/getCreatorTag',
  immediate: true,
})

function selectTag(tag: string) {
  formState.tag = tag
}

const { u: user } = storeToRefs(useUserStore())

const submitText = computed(() => {
  const { creator } = user.value
  let text = '申请认证'
  switch (creator) {
    case 0:
    case 2:
      text = '申请认证'
      break
    case 1:
      text = '待审核'
      break
    case 3:
      text = '已禁用'
      break
    case 4:
      text = '已通过'
      break
    default:
      break
  }

  return text
})
</script>

<template>
  <div class="container">
    <div class="px-1 scroll-container !overflow-auto">
      <div v-for="item in items" :key="item.type" class="mb-1.5">
        <div class="mb-1 text-xl">
          {{ item.name }}
        </div>
        <div class="grid grid-cols-1 gap-1">
          <div v-for="(_r, index) in item.rule" :key="index" class="relative h-[72px]">
            <!-- <div>{{ _r.title }}</div> -->
            <dx-image :src="_r.image" />
            <div class="absolute right-0 bottom-0 w-8">
              <dx-image :src="_r.reached_image" />
            </div>
          </div>
        </div>
        <div class="my-1 text-xl">
          {{ item.share_title }}
        </div>
        <div v-for="(_s, index) in item.share" :key="index" class="text-base">
          <van-icon class="text-green-500 text-xl mr-0.5" name="passed" />{{ _s }}
        </div>
      </div>

      <div v-if="have_all_reached">
        <van-field
          v-model="formState.description"
          :border="false"
          type="textarea"
          rows="3"
          label-align="top"
          class="dx-form-input"
          placeholder="请用简单的语言，介绍你的认证宣言，打造你的专属黄IP"
          autocomplete="off"
        >
          <template #label>
            <div>
              <div class="text-xl">
                设置简介
              </div>
              <div class="text-sm text-base3">
                平台将会严格审核，请认真填写
              </div>
            </div>
          </template>
        </van-field>
        <van-field
          v-model="formState.tag"
          :border="false"
          class="dx-form-input"
          placeholder="设置标签"
          autocomplete="off"
          label-align="top"
        >
          <template #label>
            <div>
              <div class="text-xl">
                你的风格
              </div>
              <div class="text-sm text-base3">
                选择风格标签
              </div>
            </div>
          </template>
          <template #input>
            <div class="grid grid-cols-4 flex-1">
              <div
                v-for="tag in tags"
                :key="tag.id"
                :class="{
                  'topic-list_item-active': formState.tag === tag.tag_name,
                }"
                class="topic-list_item"
                @click="selectTag(tag.tag_name)"
              >
                {{ tag.tag_name }}
              </div>
            </div>
          </template>
        </van-field>
      </div>
    </div>
    <div class="px-1 mb-2">
      <div v-if="user.creator === 2" class="text-center text-myellow mb-1">
        您的认证申请未通过：{{ user.creator_detail?.refuse_reason }}
      </div>
      <dx-button
        block
        :loading="submiting"
        :disabled="user.creator === 1 || user.creator === 3 || user.creator === 4"
        @click="apply"
      >
        {{
          submitText
        }}
      </dx-button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@assets/styles/publish.css';
.container {
  --van-cell-horizontal-padding: 0;
  --van-field-label-width: 44px;
}
</style>
