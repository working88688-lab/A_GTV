<script setup lang="ts">
import type { MvData } from '~/types'

const props = defineProps<{
  data?: MvData['detail']
}>()

const emit = defineEmits<{
  'update:show': [e: boolean]
}>()

const __ = useNuxtApp()
const checked = ref(false)
const { value: ruleLayer, open: showRuleLayer } = useBoolean()
function onClose() {
  emit('update:show', false)
}

const formState = reactive({
  title: '',
  coins: '',
})

const { validate } = useValidator({
  title: [
    {
      type: 'string',
      required: true,
      message: '请输入内容',
    },
    {
      min: 10,
      message: '详细的描述更方便照片，不少于10个字哦～',
    },
  ],
})
async function onSubmit() {
  try {
    await validate(formState)
    if (!checked.value) {
      return __.$Toast('请确认已阅读汤头条发布规则')
    }
    await __.$Api.Video.create({
      vid: props.data?.id,
      images: [props.data?.thumb_cover],
      ...formState,
    })

    onClose()
  }
  catch (error) {
    console.log('error: ', error)
  }
}

useDeactivated(onClose)
</script>

<template>
  <van-popup
    close-on-click-overlay
    position="right"
    :style="{ height: '100%', width: '100% !important' }"
    :lock-scroll="false"
    close-on-popstate
    v-bind="$attrs"
    @click-overlay="onClose"
  >
    <div class="container">
      <van-nav-bar
        title="发布求片"
        :border="false"
        left-arrow
        @click-left="onClose"
      />

      <div class="scroll-container">
        <van-form @submit="onSubmit">
          <van-cell-group inset>
            <van-field
              v-model="formState.title"
              rows="5"
              :border="false"
              label-align="top"
              label="求片内容"
              type="textarea"
              max-length="200"
              class="my-textarea"
              placeholder="可以输入你对视频的玩法要求，也可输入想看的类型、片名、演员名称、番号..."
            />
            <video-item class="p-1.5" :item="data" />
            <van-field
              v-model="formState.coins"
              type="number"
              label-align="top"
              label="打赏金额（汤币/个）"
              placeholder="设置打赏推荐更积极收获多多"
            />
            <div class="thin-line" />
          </van-cell-group>
        </van-form>
      </div>
      <div class="mx-1 my-3">
        <div class="mb-2 flex justify-center">
          <van-checkbox v-model="checked">
            <span>
              请阅读并遵守
              <span class="text-blue-300" @click="showRuleLayer">《汤头条发布规则》</span>
            </span>
          </van-checkbox>
        </div>
        <dx-button round block @click="onSubmit">
          发布
        </dx-button>
      </div>
    </div>
    <rule-popup v-model:show="ruleLayer" />
  </van-popup>
</template>
