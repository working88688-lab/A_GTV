<script setup lang="ts">
import type { FormInstance } from 'vant'

const __ = useNuxtApp()
const route = useRoute()

const router = useRouter()

const formState = reactive({
  name: '',
  month: undefined,
  quarter: undefined,
  year: undefined,
  notice: '',
})

const { validate } = useValidator(
  {
    name: {
      type: 'string',
      required: true,
      message: '请填写粉丝团名称',
    },
    month: {
      type: 'number',
      asyncValidator: (rule, value) => {
        return new Promise((resolve, reject) => {
          if (!value || value < 31) {
            reject('月票价格最小为31')
          }
          else {
            resolve()
          }
        })
      },
    },
    quarter: {
      type: 'number',
      asyncValidator: (rule, value) => {
        return new Promise((resolve, reject) => {
          if (!value || value < 81) {
            reject('季票价格最小为81')
          }
          else {
            resolve()
          }
        })
      },
    },
    year: {
      type: 'number',
      asyncValidator: (rule, value) => {
        return new Promise((resolve, reject) => {
          if (!value || value < 110) {
            reject('年票价格最小为110')
          }
          else {
            resolve()
          }
        })
      },
    },
  },
)

const createPost = __.$Api.createApi({
  url: 'api/club/update',
  axiosConfig: {
    showError: true,
    showSuccess: true,
  },
})

const submiting = ref(false)
async function onSubmit() {
  try {
    submiting.value = true
    const { name, month, quarter, year, notice } = formState
    console.log('formState: ', formState)

    await validate({
      id: route.query.id,
      name,
      month,
      quarter,
      year,
    })

    await createPost({
      name,
      month,
      quarter,
      year,
      notice,
    })
    reset()
    __.$Alert({
      message: `粉丝团创建成功`,
    }).then(() => {
      router.back()
    })
  }
  catch (error) {
    // ignore
  }
  finally {
    submiting.value = false
  }
}

function reset() {
  formState.name = ''
  formState.month = undefined
  formState.quarter = undefined
  formState.year = undefined
  formState.notice = ''
}

const formRef = useTemplateRef<FormInstance>('form')
function submit() {
  formRef.value?.submit()
}

const { data, execute } = useMyFetch<any>({
  api: 'api/club/edit',
})
onBeforeMount(() => {
  execute({
    id: route.query.id,
  }).then(() => {
    const { name, notice, month, quarter, year } = data.value
    formState.name = name
    formState.month = month
    formState.quarter = quarter
    formState.year = year
    formState.notice = notice
  })
})
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <dx-list>
        <van-form ref="form" @submit="onSubmit">
          <van-cell-group inset :border="false">
            <van-field
              v-model="formState.name"
              :border="false"
              label-align="top"
              class="dx-form-input"
              label="粉丝团名称"
              autocomplete="off"
              placeholder="为您的粉丝团取一个昵称"
              clearable
            />
            <van-field
              v-model.number="formState.month"
              :border="false"
              type="number"
              class="dx-form-input"
              label-align="top"
              placeholder="月票价格，最小31"
              label="月票价格"
              autocomplete="off"
              clearable
            />
            <van-field
              v-model.number="formState.quarter"
              :border="false"
              type="number"
              class="dx-form-input"
              label-align="top"
              placeholder="季票价格,最小81"
              label="季票价格"
              autocomplete="off"
              clearable
            />
            <van-field
              v-model.number="formState.year"
              :border="false"
              type="number"
              class="dx-form-input"
              label-align="top"
              placeholder="年票价格,最小110"
              label="年票价格"
              autocomplete="off"
              clearable
            />

            <van-field
              v-model="formState.notice"
              rows="5"
              :border="false"
              label-align="top"
              type="textarea"
              label="公告通知"
              autocomplete="off"
              class="my-textarea dx-form-input"
              placeholder="请输入内容"
            />
          </van-cell-group>
        </van-form>
      </dx-list>
    </div>
    <div class="my-1 mx-1.5">
      <dx-button
        block
        :loading="submiting"
        loading-text="创建中"
        native-type="button"
        @click="submit"
      >
        保存改动
      </dx-button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@assets/styles/publish.css';
</style>
