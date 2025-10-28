<script setup>
// 当前实例

const USER_NAME = '__USER_NAME__'
const __ = useNuxtApp()
const route = useRoute()
const userStore = useUserStore()
const formState = reactive({
  username: '',
  password: '',
  confirmPassword: '',
})
const state = ref({
  errorMsg: '',
  passwordEyes: true,
  confirmEyes: true,
})
const tips = ['用户名不少于6个字符', '请务必记住自己的账号密码', '不提供密码修改功能', '不提供密码找回功能']

// 确认密码验证器
function confirmPasswordValidator(val) {
  return formState.confirmPassword === formState.password
}
const { validate } = useValidator({
  username: [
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
  confirmPassword: [
    {
      type: 'string',
      required: true,
      message: '确认密码不能为空',
    },
    {
      validator: confirmPasswordValidator,
      message: '两次输入的密码不一致',
    },
  ],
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
    state.value.errorMsg = ''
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
      localStorage.setItem(USER_NAME, formState.username)
      __.$Replace(route.query.redirect || '/home')
    }
    catch (error) {
      console.log('error222: ', error)
      // console.log('error: ', error)
      // __.$Toast(error || error.msg || '请求失败')
    }
  }).catch((err) => {
    state.value.errorMsg = err.message
  })
}

function changeEyes(type) {
  if (type) {
    state.value.passwordEyes = !state.value.passwordEyes
  }
  else {
    state.value.confirmEyes = !state.value.confirmEyes
  }
}
</script>

<template>
  <div class="positioned-container login">
    <div class="wrapper-box">
      <van-form>
        <van-field
          v-model="formState.username"
          class="login-input-box"
          :border="false"
          name="username"
          placeholder="请输入账号"
          clearable
          autocomplete="off"
        />
        <van-field
          v-model="formState.password"
          class="login-input-box"
          :border="false"
          name="password"
          :type="state.passwordEyes ? 'password' : 'text'"
          placeholder="请输入密码"
          clearable
          autocomplete="off"
          @click-right-icon="changeEyes(1)"
        >
          <template #right-icon>
            <nuxt-icon v-if="state.passwordEyes" name="eyes" class="text-3xl"/>
            <nuxt-icon v-else name="eyes-close" class="text-3xl"/>
          </template>
        </van-field>
        <van-field
          v-model="formState.confirmPassword"
          class="login-input-box"
          :border="false"
          name="password"
          :type="state.confirmEyes ? 'password' : 'text'"
          placeholder="请再次输入密码"
          clearable
          autocomplete="off"
          @click-right-icon="changeEyes(0)"
        >
          <template #right-icon>
            <nuxt-icon v-if="state.confirmEyes" name="eyes" class="text-3xl" />
            <nuxt-icon v-else name="eyes-close" class="text-3xl" />
          </template>
        </van-field>
      </van-form>

      <div class="login-info flex items-center justify-between text-sm">
        <div class="error-text text-mini">
          {{ state.errorMsg }}
        </div>
        <div class="flex-center">
          <span class="account">有账号？</span>
          <dx-link class="!text-primary" to="/login">
            去登录>
          </dx-link>
        </div>
      </div>
    </div>

    <div class="tips">
      <p v-for="(item, index) in tips" :key="index">
        {{ `${index + 1}、${item}` }}
      </p>
    </div>

    <div class="btn-box">
      <dx-button
        :disabled="loginLoading || regLoadinng"
        :loading="regLoadinng"
        loading-text="注册"
        class="flex-1 w-full"
        round
        @click="onSubmit(0)"
      >
        注册
      </dx-button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/login.css';

.tips {
  padding: 13.5px 30px 0;
  color: #666;
  font-size: 12px;
  line-height: 20px;
}
</style>
