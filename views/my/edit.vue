<template>
  <div class="container">
    <dx-list>
      <!-- <div class="user-edit-head">
        <dx-avatar :item="user" :size="2.25" />
      </div>
      <div class="user-edit-line"></div> -->
      <!-- <div class="user-edit-item">
        <div class="title-box">昵称</div>
        <div class="input-box">
          <van-field
            v-model="localState.nickname"
            :formatter="formatter"
            maxlength="10"
            type="text"
            placeholder="请输入昵称"
          />
        </div>
      </div> -->
      <div class="user-edit-item vertical">
        <!-- <div class="title-box">昵称</div> -->
        <div class="input-box">
          <van-field
            v-model="localState.nickname"
            rows="3"
            :formatter="formatter"
            autosize
            type="textarea"
            maxlength="15"
            placeholder="请设置昵称(不超过15字)"
            show-word-limit
          />
        </div>
      </div>
      <dx-button class="user-public-btn" @click="handleSubmit">确定</dx-button>
    </dx-list>
  </div>
</template>

<script setup lang="ts">
const userStore = useUserStore()
// const { u: user } = storeToRefs(userStore)
const __ = useNuxtApp()
const formatter = (value: string) => value.replace(/^\s+|\s+$/g, '')

const localState = reactive({
  // nickname: userStore.u.nickname
  nickname: ''
})

const { validate } = useValidator({
  nickname: {
    type: 'string',
    required: true,
    message: '昵称不能为空'
  }
  // person_signnatrue: {
  //   type: 'string',
  //   required: true,
  //   message: '简介不能为空'
  // }
})

const handleSubmit = async () => {
  try {
    await validate(localState)
    await userStore.update({
      data: {
        update: localState
      }
    })
    __.$Toast('更新成功')
    __.$Back()
  } catch (error) {
    console.log('error: ', error)
  }
}
</script>

<style lang="less" scoped>
:deep(.van-cell) {
  padding: 0;
  background: transparent;
}
// 编辑资料
.user-edit-head {
  padding: 0.25rem 0 0.5rem 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-edit-line {
  height: 0.325rem;
  background: #f4f5f6;
}

// :deep(.van-field__control) {
//   &::placeholder {
//     color: var(--dx-title-color);
//   }
// }
.user-edit-item {
  padding: 0.4rem;
  display: flex;
  align-items: center;

  &.vertical {
    padding-top: 0;
    flex-direction: column;
    align-items: flex-start;

    .input-box {
      margin-top: 0.25rem;
      width: 100%;

      textarea {
        height: 3rem;
        background-color: var(--dx-search-tag-bg-color);
      }
    }
  }

  .title-box {
    padding-right: 0.4rem;
    font-size: 0.4rem;
    white-space: nowrap;
    color: #000;
  }

  .input-box {
    padding: 0.3rem;
    background-color: var(--dx-search-tag-bg-color);
    // border: 1px solid rgb(118, 118, 118);
    border-radius: 0.2rem;
    color: #fff;
    textarea {
      width: 100%;
    }
  }
}
.user-public-btn {
  width: 340px;
  display: block;
  margin: 12px auto;
}
</style>
