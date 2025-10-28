<script setup>
// 当前实例

const USER_NAME = '__USER_NAME__'
const __ = useNuxtApp()
const route = useRoute()
const userStore = useUserStore()
const formState = reactive({
  phone: localStorage.getItem(USER_NAME),
  password: '',
})
const errorMsg = ref('')
const showPassword = ref(true)

const { validate } = useValidator({
  phone: [
    {
      type: 'string',
      required: true,
      message: '账号不能为空',
    },
    {
      min: 6,
      message: '账号格式不对，6位数以上的字母或数字',
    },
  ],
  password: {
    type: 'string',
    required: true,
    message: '密码不能为空',
  },
}, { useToastWhenError: false })

const { execute: login, loading: loginLoading } = useMyFetch({
  api: userStore.login,
})

const { execute: register, loading: regLoadinng } = useMyFetch({
  api: userStore.register,
})
// 提交 {type: 类型{0/null: 登录, 1: 注册}}
async function onSubmit(type) {
  await validate(formState).then(async () => {
    errorMsg.value = ''
    try {
      let res

      switch (type) {
        case 1:
          res = await login({
            data: formState,
          })
          break
        default:
          res = await register({
            data: formState,
          })
          break
      }
      // __.$Toast('登录成功')
      localStorage.setItem(USER_NAME, formState.phone)
      __.$Replace(route.query.redirect || '/home')
    }
    catch (error) {
      console.log('error222: ', error)
      // console.log('error: ', error)
      // __.$Toast(error || error.msg || '请求失败')
    }
  }).catch((err) => {
    errorMsg.value = err.message
  })
}

function changeEyes() {
  showPassword.value = !showPassword.value
}
</script>

<template>
  <div class="positioned-container login">
    <div class="wrapper-box">
      <van-form>
        <van-field
          v-model="formState.phone"
          class="login-input-box"
          :border="false"
          name="phone"
          placeholder="请输入账号"
          clearable
          autocomplete="off"
        />
        <van-field
          v-model="formState.password"
          class="login-input-box"
          :border="false"
          name="password"
          :type="showPassword ? 'password' : 'text'"
          placeholder="请输入密码"
          clearable
          autocomplete="off"
          @click-right-icon="changeEyes"
        >
          <template #right-icon>
            <nuxt-icon v-if="showPassword" name="eyes" class="text-3xl"/>
            <nuxt-icon v-else name="eyes-close" class="text-3xl"/>
          </template>
        </van-field>
      </van-form>

      <div class="login-info flex items-center justify-between text-sm">
        <div class="error-text text-mini">{{ errorMsg }}</div>
        <div class="flex-center">
          <span class="account">还没有账号？</span>
          <dx-link class="!text-primary" to="/register">去注册></dx-link>
        </div>
      </div>
    </div>

    <div class="btn-box">
      <dx-button
        :disabled="loginLoading || regLoadinng"
        :loading="loginLoading"
        loading-text="登录"
        class="flex-1 w-full"
        round
        @click="onSubmit(1)"
      >
        登录
      </dx-button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/login.css';
</style>
