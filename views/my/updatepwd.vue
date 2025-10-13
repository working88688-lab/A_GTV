<script setup>
// 当前实例

const __ = useNuxtApp()
const formState = reactive({
  oldPassword: '',
  phone: '',
  password: '',
})

const { validate } = useValidator({
  oldPassword: [
    {
      type: 'string',
      required: true,
      message: '旧密码不能为空',
    },
  ],
  phone: [
    {
      type: 'string',
      required: true,
      message: '新密码不能为空',
    },
    {
      min: 6,
      asyncValidator: (rule, value) => {
        return new Promise((resolve, reject) => {
          if (value === formState.oldPassword) {
            reject('新密码请勿与旧密码一致') // reject with error message
          }
          else {
            resolve()
          }
        })
      },
    },
  ],
  password: {
    type: 'string',
    required: true,
    asyncValidator: (rule, value) => {
      return new Promise((resolve, reject) => {
        if (value !== formState.phone) {
          reject('两次输入的密码不一致') // reject with error message
        }
        else {
          resolve()
        }
      })
    },
  },
})
const { value: loading, open: showLoading, close: hideLoading } = useBoolean()

const updatePwd = __.$Api.createGtvApi({
  url: 'api/users/changePassword',
})
async function onSubmit(type) {
  await validate(formState)

  showLoading()
  try {
    await updatePwd({
      oldPassword: formState.oldPassword,
      password: formState.password,
    })
    __.$Toast('密码修改成功"')
    __.$Back()
  }
  catch (error) {
    // console.log('error: ', error)
    // __.$Toast(error || error.msg || '请求失败')
  }
  finally {
    hideLoading()
  }
}
</script>

<template>
  <div class="positioned-container login">
    <div class="login-swiper-box">
      <van-form>
        <van-field
          v-model="formState.oldPassword"
          class="login-input-box"
          :border="false"
          name="oldPassword"
          type="password"
          placeholder="请输入旧密码"
        >
          <template #label>
            <span>旧密码</span>
          </template>
        </van-field>
        <van-field
          v-model="formState.phone"
          class="login-input-box"
          :border="false"
          name="phone"
          type="password"
          placeholder="请输入密码"
        >
          <template #label>
            <span>新密码</span>
          </template>
        </van-field>
        <van-field
          v-model="formState.password"
          class="login-input-box"
          :border="false"
          name="phone"
          type="password"
          placeholder="请输入密码"
        >
          <template #label>
            <span>确认密码</span>
          </template>
        </van-field>

        <div class="login-active-box">
          <dx-button
            :loading="loading"
            class="flex-1 w-full"
            round
            @click="onSubmit(1)"
          >
            确定
          </dx-button>
        </div>
      </van-form>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
@import '@styles/login.css';

.login-input-box {
  padding: 0;
}
</style>
