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

const { validate } = useValidator({
  phone: [
    {
      type: 'string',
      required: true,
      message: '账号/手机号不能为空',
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
})

const { execute: login, loading: loginLoading } = useMyFetch({
  api: userStore.login,
})

const { execute: register, loading: regLoadinng } = useMyFetch({
  api: userStore.register,
})
// 提交 {type: 类型{0/null: 登录, 1: 注册}}
async function onSubmit(type) {
  await validate(formState)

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
}
</script>

<template>
  <div class="positioned-container login">
    <div class="login-swiper-box">
      <div class="login-back" @click="__.$Back">
        <van-icon name="arrow-left" />
      </div>
      <div class="login-head-title">
        登录或注册
      </div>
      <van-form>
        <van-field
          v-model="formState.phone"
          class="login-input-box"
          :border="false"
          name="phone"
          placeholder="账号/手机号"
          clearable
          autocomplete="off"
        >
          <template #label>
            <span>账号/手机</span>
          </template>
        </van-field>
        <van-field
          v-model="formState.password"
          class="login-input-box"
          :border="false"
          name="phone"
          type="password"
          placeholder="请输入账号密码"
          clearable
          autocomplete="off"
        >
          <template #label>
            <span>账号密码</span>
          </template>
        </van-field>

        <div class="login-active-box">
          <dx-button :disabled="loginLoading || regLoadinng" color="var(--dx-red-color)" class="flex-1" @click="onSubmit(0)">
            注册
          </dx-button>
          <dx-button :disabled="loginLoading || regLoadinng" class="flex-1" @click="onSubmit(1)">
            登录
          </dx-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/login.css';
</style>
