<script setup lang="ts">
import type { UploaderFileListItem } from 'vant'
import type { FeedbackType } from '~/types/my-type'

interface MyUploaderFileListItem extends UploaderFileListItem {
  width: number
  height: number
}
const __ = useNuxtApp()
const isValid = ref(false)
const formState = reactive({
  type: '',
  content: '',
  images: [] as unknown as MyUploaderFileListItem[],
})

const typeList = ref<FeedbackType[]>([])
const { validate } = useValidator(
  {
    type: { required: true },
    content: { required: true },
    images: { required: true },
  },
  {
    useToastWhenError: false,
  },
)
const addFeeback = __.$Api.createGtvApi({
  url: '/api/system/feedback_reward',
})
async function onSubmit() {
  try {
    const params = {
      type: formState.type,
      content: formState.content,
      images: formState.images[0].url,
    }

    const res = await addFeeback(params) as any

    __.$Confirm({
      message: res.data.msg,
      showCancelButton: false,
    })
  }
  catch (err) { }
}

// 获取类型
function getType() {
  __.$Api.gtvMy.getFeedbackTypes().then((res) => {
    const { list } = res.data
    typeList.value = list
    // formState.type = list[0]?.id || ''
  })
}

watch(
  () => formState,
  () => {
    validate(formState).then(() => isValid.value = true).catch(() => isValid.value = false)
  },
  { deep: true },
)

onMounted(() => {
  getType()
})
</script>

<template>
  <div class="container">
    <dx-list class="px-2.2">
      <van-form>
        <van-cell-group inset>
          <van-field
            name="type"
            label="问题类型"
            label-width="100%"
            required
            :border="false"
          >
            <template #input>
              <van-radio-group v-model="formState.type" direction="horizontal" class="type-check">
                <van-radio
                  v-for="item in typeList"
                  :key="item.id"
                  :name="item.id"
                  class="bg-base2"
                >
                  {{ item.name }}
                  <template #icon />
                </van-radio>
              </van-radio-group>
            </template>
          </van-field>
          <van-field
            v-model="formState.content"
            name="content"
            label="问题描述"
            label-width="100%"
            placeholder="文字不超过2000个，图片不得大于5MB，数量不得超过9张"
            type="textarea"
            rows="4"
            required
            :border="false"
            class="dx-form-input"
          />
          <div class="grid grid-cols-1">
            <dx-input-image
              v-model="formState.images"
              :border="false"
              size
              :show-tips="false"
              :limit="1"
              :custom-label="true"
            />
          </div>
        </van-cell-group>
      </van-form>
    </dx-list>
    <div class="btn-group">
      <dx-button
        class="w-full"
        round
        :disabled="!isValid"
        @click="onSubmit"
      >
        立即提交
      </dx-button>
    </div>
  </div>
</template>

<style lang="less" scoped>
.container {
  :deep(.van-cell-group) {
    margin: 0;

    .van-cell {
      padding: 0;
      margin-bottom: 10px;

      .van-cell__title {
        margin-bottom: 15px;

        label {
          font-size: 15px;
        }
      }

      textarea::placeholder {
        font-size: 12px;
        color: var(--dx-base6-color);
      }
    }

    .my-uploader-field {
      margin-top: 12px;
      .van-cell__title {
        margin: 0;
      }

      .van-field__value {
        padding: 0;
      }
    }
  }
  .dx-form-input :deep(.van-field__value) {
    padding: 11px 12px;
  }
}

.type-check {

  :deep(.van-radio) {
    width: max-content;
    margin-right: 15px;
    margin-bottom: 10px;
    padding: 10px;
    border-radius: 8px;

    &[aria-checked="true"] {
      background-color: var(--dx-primary-color);

      .van-radio__label {
        color: #fff;
      }
    }

    .van-radio__icon {
      display: none;
    }

    .van-radio__label {
      margin-left: 0;
      color: #8dbdff;
      line-height: 18px;
    }
  }
}

.btn-group {
  padding: 20px 16px 50px;

  :deep(.van-button) {
    border: none;
    height: 44px;
    background-image: var(--btn-linear-gradient-bg);

    .van-button__text {
      font-size: 16px;
    }

    &.van-button--disabled {
      opacity: 1;
      background: #444;

      .van-button__text {
        opacity: 0.5;
      }
    }
  }
}
</style>
