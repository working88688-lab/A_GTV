<script setup lang="ts">
import type { NudeConfig, NudeTag } from '@types'
import type { CheckboxInstance, UploaderFileListItem } from 'vant'

const __ = useNuxtApp()

const formState = reactive<any>({
  contact_type: 'phone',
  contact: '',
  title: '',
  package_minute: undefined,
  type: 1,
  extend: [],
  girl_weight: undefined,
  girl_age: undefined,
  girl_height: undefined,
  images: [] as unknown as UploaderFileListItem[],
  desc: '',
})

const isServiceIndeterminate = ref(false)
const isServiceCheckAll = ref(false)
const {
  onPick: selectTag,
  pickedValues: selectedTagValues,
  showPicker: showTagPicker,
  openPicker: openTagPicker,
  pickedTitles: pickedTagTitles,
  clearPicked: clearTagPicked,
  picked: pickedTag,
} = usePicker<NudeTag>('value', 'label', { max: 3 })

const {
  onPick: selectService,
  pickedValues: selectedServiceValues,
  showPicker: showServicePicker,
  openPicker: openServicePicker,
  pickedTitles: pickedServiceTitles,
  clearPicked: clearServicePicked,
  picked: pickedService,
} = usePicker<NudeTag>('value', 'label', {
  onChange: () => {
    const selectCount = selectedServiceValues.value.length
    const itemsCount = config.value?.girl_service_type?.tags?.length
    isServiceIndeterminate.value = selectCount > 0 && selectCount < itemsCount
  },
})

function checkServiceAllChange(val: boolean) {
  if (val) {
    pickedService.value = [...config.value?.girl_service_type?.tags]
  }
  else {
    pickedService.value = []
  }
  isServiceIndeterminate.value = false
  isServiceCheckAll.value = val
}

const {
  onPick: selectCup,
  picked: selectedCup,
  showPicker: showCupPicker,
  openPicker: openCupPicker,
  clearPicked,
} = useSinglePicker<{ name: string }>('name')

const dynamicStore = useDynamicStore()

const { cryptoImage } = useImageCrypto()

// 标签
const { data: config, loading } = useMyFetch<NudeConfig>({
  api: 'api/chat/chat_select',
  immediate: true,

  success() {
    const { contact_type, contact, girl_age, girl_tags, girl_service_type, title, girl_height, girl_weight, girl_cup, per_minute_price, desc, girl_pics_url } = dynamicStore.cache.CHAT_EDIT_ITEM
    pickedTag.value = girl_tags.split(',').map(item => ({ value: item, label: item }))
    pickedService.value = girl_service_type.split(',').map(item => ({ value: item, label: item }))
    selectedCup.value = girl_cup

    formState.title = title
    formState.girl_age = girl_age
    formState.girl_weight = girl_weight
    formState.girl_height = girl_height
    formState.package_minute = per_minute_price
    formState.contact = contact
    formState.contact_type = contact_type
    formState.extend = desc.split(',').map(item => Number(item))

    const pickedCount = pickedService.value.length
    const maxCount = config.value.girl_service_type.tags.length
    isServiceIndeterminate.value = pickedCount > 0 && pickedCount < maxCount
    isServiceCheckAll.value = pickedCount === maxCount
    Promise.all([...girl_pics_url].map(url => cryptoImage(url))).then((pics) => {
      formState.images = pics.map((url, index) => ({
        url,
        isImage: true,
        _remote_url: girl_pics_url[index],
      }))
    })
  },
})

const isIndeterminate = ref(false)
const isCheckAll = ref(false)
function checkExtendAllChange(val: boolean) {
  formState.extend = val ? config.value.extend_items.map(item => item.item_id) : []
  isIndeterminate.value = false
}
function checkedResultChange(value: number[]) {
  const checkedCount = value.length
  const listLength = config.value.extend_items.length
  isCheckAll.value = checkedCount === listLength
  isIndeterminate.value = checkedCount > 0 && checkedCount < listLength
}

const { validate } = useValidator(
  {
    girl_tags: {
      type: 'string',
      required: true,
      message: '请选择标签',
    },
    title: [
      {
        type: 'string',
        required: true,
        message: '请输入妹子花名或者编号',
      },
    ],
    // desc: {
    //   type: 'string',
    //   required: true,
    //   message: '请输入服务内容或介绍',
    // },
    contact: {
      type: 'string',
      required: true,
      message: '请填写联系方式',
    },
    package_minute: {
      type: 'number',
      required: true,
      message: '请设置每分钟价格',
    },
    girl_age: {
      type: 'number',
      required: true,
      message: '请输入女孩年龄',
    },
    girl_weight: {
      type: 'number',
      required: true,
      message: '请输入女孩体重',
    },
    girl_height: {
      type: 'number',
      required: true,
      message: '请输入女孩身高',
    },
    girl_cup: {
      type: 'string',
      required: true,
      message: '请选择女孩罩杯',
    },
    girl_service_type: {
      type: 'string',
      required: true,
      message: '请选择服务项目',
    },
  },
)

const editPost = __.$Api.createApi({
  url: 'api/chat/edit_girl',
  axiosConfig: {
    showError: true,
    showSuccess: true,
  },
})

const submiting = ref(false)
const route = useRoute()
async function onSubmit() {
  try {
    submiting.value = true
    const { package_minute, images, title, girl_age, girl_height, girl_weight, contact, contact_type } = formState
    const girl_tags = selectedTagValues.value.join(',')
    const girl_service_type = selectedServiceValues.value.join(',')
    const girl_cup = selectedCup.value
    const girl_pics = [...images].map((item) => {
      return item._remote_url || item.url
    })
    await validate({
      title,
      girl_tags,
      package_minute,
      girl_age,
      girl_height,
      girl_weight,
      girl_service_type,
      contact,
      girl_cup,
    })

    if (!girl_pics.length && config.value.min_image > 0) {
      return __.$Toast(`请上传至少${config.value.min_image}张图片`)
    }

    await editPost({
      id: route.query.id,
      title,
      package_minute,
      girl_tags,
      contact,
      girl_age,
      girl_height,
      girl_weight,
      girl_service_type,
      girl_cup,
      girl_pics: girl_pics.join(','),
      contact_type,
      desc: formState.extend.join(','),
    })
    reset()
    __.$Alert({
      message: '编辑成功',
    })
  }
  catch (error) {}
  finally {
    submiting.value = false
  }
}

function reset() {
  formState.type = 1
  formState.contact = ''
  formState.title = ''
  formState.contact_type = 'phone'
  formState.girl_weight = undefined
  formState.images = []
  formState.desc = ''
  formState.girl_weight = undefined
  formState.girl_age = undefined
  formState.girl_height = undefined
  formState.extend = []
  formState.package_minute = undefined
  clearTagPicked()
  clearServicePicked()
  clearPicked()
}

const checkboxRefs = ref<CheckboxInstance[]>([])
function toggle(index: number) {
  checkboxRefs.value[index].toggle()
}
onBeforeUpdate(() => {
  checkboxRefs.value = []
})
</script>

<template>
  <div class="container">
    <dx-list :loading="loading">
      <van-form @submit="onSubmit">
        <van-cell-group inset :border="false">
          <van-field
            v-model="pickedTagTitles"
            class="dx-form-input topic-picker"
            is-link
            readonly
            name="picker"
            label="标签"
            label-align="top"
            :border="false"
            :clickable="false"
            placeholder="选择符合分类的标签"
            @click="openTagPicker"
          >
            <template #label>
              <span>标签</span>
              <span class="label-tips">(最多选择3个)</span>
            </template>
          </van-field>

          <van-action-sheet
            v-model:show="showTagPicker"
            teleport="body"
            title="选择标签"
          >
            <div class="topic-list">
              <div class="grid grid-cols-4 gap-0.5 px-0.5">
                <div
                  v-for="(topic, index) in config.tags?.tags"
                  :key="index"
                  class="topic-list_item"
                  :class="{
                    'topic-list_item-active': selectedTagValues.includes(topic.value),
                  }"
                  @click="selectTag(topic)"
                >
                  {{ topic.label }}
                </div>
              </div>
            </div>
          </van-action-sheet>
          <h3 class="px-1 text-xl mt-0.5">
            基本信息
          </h3>
          <van-field
            v-model="formState.title"
            class="dx-form-input"

            label="妹子花名"
            :border="false"
            placeholder="输入妹子花名或者编号"
            autocomplete="off"
            clearable
          />
          <van-field
            v-model.number="formState.girl_age"
            class="dx-form-input"
            type="number"
            label="年龄"
            :border="false"
            placeholder="请输入女孩年龄"
            autocomplete="off"
            clearable
          />

          <van-field
            v-model.number="formState.girl_weight"
            class="dx-form-input"
            type="number"
            label="体重"
            :border="false"
            placeholder="请输入女孩体重"
            autocomplete="off"
            clearable
          />

          <van-field
            v-model.number="formState.girl_height"
            class="dx-form-input"
            type="number"
            label="身高"
            :border="false"
            placeholder="请输入女孩身高"
            autocomplete="off"
            clearable
          />

          <van-field
            v-model="selectedCup"
            class="dx-form-input left-picker"
            is-link
            readonly
            name="picker"
            label="罩杯"
            :border="false"
            :clickable="false"
            placeholder="请选择女孩罩杯"
            @click="openCupPicker"
          />

          <van-action-sheet
            v-model:show="showCupPicker"
            teleport="body"
            :closeable="false"
            :actions="config.cup?.map?.(name => ({ name }))"
            @select="selectCup"
          >
            <template #action="{ action, index }">
              <div
                :class="{
                  'text-primary': selectedCup === action.name,
                }"
              >
                {{ action.name }}罩杯
              </div>
            </template>
          </van-action-sheet>

          <h3 class="px-1 text-xl mt-0.5">
            消费情况
          </h3>
          <van-field
            v-model.number="formState.package_minute"
            :border="false"
            type="number"
            class="dx-form-input"
            placeholder="请设置每分钟价格，如30金币/分钟"
            label="套餐费用"
            autocomplete="off"
            clearable
          />

          <van-field
            :border="false"
            class="dx-form-input"
            label="是否露脸"
          >
            <template #input>
              <van-radio-group v-model="formState.type" class="flex-shrink-0 chatset" direction="horizontal" shape="square">
                <van-radio :name="1">
                  是
                </van-radio>
                <van-radio :name="0">
                  否
                </van-radio>
              </van-radio-group>
            </template>
          </van-field>

          <van-field
            type="number"
            :border="false"
            label-align="top"
            label="联系方式"
          >
            <template #input>
              <div class="flex">
                <van-radio-group v-model="formState.contact_type" class="flex-shrink-0 chatset" direction="horizontal" shape="square">
                  <van-radio v-for="item in CONTACT_TYPES" :key="item.value" :name="item.value">
                    {{ item.name }}
                  </van-radio>
                </van-radio-group>
                <van-field v-model="formState.contact" autocomplete="off" name="contact" class="contact_type" clearable placeholder="输入联系电话" />
              </div>
            </template>
          </van-field>

          <van-field
            v-model="pickedServiceTitles"
            class="dx-form-input topic-picker"
            is-link
            readonly
            name="picker"
            label-align="top"
            :border="false"
            :clickable="false"
            placeholder="选择服务项目"
            @click="openServicePicker"
          >
            <template #label>
              <span>服务项目</span>
              <span class="label-tips">(可多选)</span>
            </template>
          </van-field>

          <van-action-sheet
            v-model:show="showServicePicker"
            teleport="body"
            title="选择服务项目"
          >
            <template #description>
              <van-checkbox
                v-model="isServiceCheckAll"
                :indeterminate="isServiceIndeterminate"
                @change="checkServiceAllChange"
              >
                全选
              </van-checkbox>
            </template>
            <div class="topic-list">
              <div class="grid grid-cols-4 gap-0.5 px-0.5">
                <div
                  v-for="(topic, index) in config.girl_service_type?.tags"
                  :key="index"
                  class="topic-list_item"
                  :class="{
                    'topic-list_item-active': selectedServiceValues.includes(topic.value),
                  }"
                  @click="selectService(topic)"
                >
                  {{ topic.label }}
                </div>
              </div>
            </div>
          </van-action-sheet>

          <van-field
            :border="false"
            label-align="top"
            name="extend"
            class="chatset"
          >
            <template #label>
              <span>选择是否开通附加项目</span>
              <span class="label-tips text-sm text-base3 ml-0.5 mr-auto">(可多选)</span>
              <van-checkbox
                v-model="isCheckAll"
                :indeterminate="isIndeterminate"
                @change="checkExtendAllChange"
              >
                全选
              </van-checkbox>
            </template>
            <template #input>
              <van-checkbox-group v-model="formState.extend" class="flex-1" @change="checkedResultChange">
                <van-cell-group class="!mx-0" inset>
                  <van-cell
                    v-for="(item, index) in config.extend_items"
                    :key="item.item_id"
                    :border="false"
                    :title="item.name"
                    @click="toggle(index)"
                  >
                    <template #title>
                      <div class="flex">
                        {{ item.name }}

                        <span class="ml-auto mr-1">{{ item.value }}汤币</span>
                      </div>
                    </template>
                    <template #right-icon>
                      <van-checkbox
                        :ref="el => checkboxRefs[index] = el"
                        shape="square"
                        :name="item.item_id"
                        @click.stop
                      />
                    </template>
                  </van-cell>
                </van-cell-group>
              </van-checkbox-group>
            </template>
          </van-field>

          <dx-input-image v-model="formState.images" :border="false" label="照片" :limit="config.max_image" />
        </van-cell-group>
        <div class="my-3 mx-1.5">
          <dx-button block :loading="submiting" loading-text="发布中" native-type="submit">
            立即发布
          </dx-button>
        </div>
      </van-form>
    </dx-list>
  </div>
</template>

<style lang="postcss" scoped>
@import '@assets/styles/publish.css';
@import '@assets/styles/nude.css';
.container {
  --van-field-label-width: 52px;
}
</style>
