<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    type?: number
  }>(),
  {
    type: 1,
  },
)
const emit = defineEmits<{
  'update:show': [e: boolean]
  'submit': [e: any]
}>()

const __ = useNuxtApp()

const code = ref()
function onClose() {
  emit('update:show', false)
  nextTick(() => {
    code.value = ''
  })
}
async function onSubmit() {
  if (!code.value) {
    // onClose()
    return __.$Toast(props.type === 1 ? '请填写兑换码' : '请填写邀请码')
  }
  onClose()
  const api = props.type === 1
    ? __.$Api.createApi({
        url: 'api/user/exchangeCode',
        axiosConfig: {

        },
      })
    : __.$Api.createApi({
        url: 'api/user/invitation',
        axiosConfig: {
          successCode: 251,
        },
      })

  const params
    = props.type === 1
      ? {
          code: code.value,
        }
      : {
          aff_code: code.value,
        }
  await api(params)
  __.$Store.user.info()
}

const title = computed(() => {
  return props.type === 1 ? '兑换码' : '邀请码'
})

useDeactivated(onClose)
</script>

<template>
  <!-- 兑换码、邀请码 start -->
  <van-dialog
    v-bind="$attrs"
    :close-on-click-overlay="true"
    :title="title"
    @close="onClose"
  >
    <div class="flex justify-center px-2 py-3">
      <van-field
        v-if="type === 1"
        v-model="code"
        class="invite-code !bg-[#282828]"
        placeholder="请输入兑换码"
      />
      <van-field
        v-else
        v-model="code"
        class="invite-code rounded-sm !bg-[#282828]"
        placeholder="请输入邀请码"
      />
    </div>
    <template #footer>
      <div class="submit-container p-1">
        <dx-button block class="submit-button" @click="onSubmit">
          确定
        </dx-button>
      </div>
    </template>
  </van-dialog>
</template>

<style lang="less" scoped>
.invite-code {
  :deep(.van-field__control) {
    text-align: center;
  }
}
</style>
