<script setup lang="ts">
const __ = useNuxtApp()
const route = useRoute()
const router = useRouter()
const globalStore = useGlobalStore()

const code = ref('')

const pageType = computed(() => Number(route.query.type))

async function onSubmit() {
  if (!code.value) {
    // onClose()
    return __.$Toast(pageType.value === 1 ? '请填写兑换码' : '请填写邀请码')
  }
  const api = pageType.value === 1
    ? __.$Api.createGtvApi({
        url: 'api/system/exchange',
        axiosConfig: {
          successCode: 1,
        },
      })
    : __.$Api.createGtvApi({
        url: 'api/users/invitation',
        axiosConfig: {
          successCode: 1,
        },
      })

  const params
    = pageType.value === 1
      ? {
          code: code.value,
        }
      : {
          aff: code.value,
        }
  await api(params)
  router.back()
  __.$Store.user.info()
}

onMounted(() => {
  globalStore.setNavbarTitle(pageType.value === 1 ? '请填写兑换码' : '请填写邀请码')
})

onUnmounted(() => {
  globalStore.setNavbarTitle('')
})
</script>

<template>
  <div>
    <div class="flex justify-center px-2 py-3">
      <van-field
        v-if="pageType === 1"
        v-model="code"
        class="invite-code rounded-sm !bg-[#282828]"
        placeholder="请输入兑换码"
      />
      <van-field
        v-else
        v-model="code"
        class="invite-code rounded-sm !bg-[#282828]"
        placeholder="请输入邀请码"
      />
    </div>
    <div class="px-2 mt-[112px]">
      <dx-button
        block
        round
        class="submit-button"
        @click="onSubmit"
      >
        确定
      </dx-button>
    </div>
  </div>
</template>

<style lang="less" scoped>
</style>
