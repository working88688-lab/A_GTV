<script setup lang="ts">
import type { UploaderFileListItem } from 'vant'

interface MyUploaderFileListItem extends UploaderFileListItem {
  width: number
  height: number
}

const userStore = useUserStore()
const { u: user } = storeToRefs(userStore)
const __ = useNuxtApp()
const formatter = (value: string) => value.replace(/^\s+|\s+$/g, '')

const localState = reactive({
  nickname: userStore.u.nickname,
  person_signnatrue: userStore.u.person_signnatrue,
})

const avatarSrc = ref(userStore.u.avatar_url)

const images = ref<MyUploaderFileListItem[]>([])

watch(
  () => images,
  (imgList) => {
    avatarSrc.value = imgList.value[0].objectUrl
  },
  { deep: true },
)

const { validate } = useValidator({
  nickname: {
    type: 'string',
    required: true,
    message: '昵称不能为空',
  },
  person_signnatrue: {
    type: 'string',
    required: true,
    message: '简介不能为空',
  },
})

async function handleSubmit() {
  try {
    await validate(localState)
    const data: any = {
      ...localState,
    }
    if (images.value.length) {
      data.thumb = images.value[0].url
    }
    await userStore.update({
      data,
    })
    __.$Toast('更新成功')
    __.$Back()
  }
  catch (error) {
    console.log('error: ', error)
  }
}
</script>

<template>
  <div class="container">
    <dx-list>
      <div class="user-edit-head">
        <img
          v-if="images.length"
          class="dx-image"
          :src="avatarSrc"
          alt=""
        >
        <dx-avatar v-else :item="user" :size="2.25" />
        <dx-upload-image
          v-model="images"
          size
          :limit="1"
          :preview-image="false"
          placeholder="修改头像"
          class="avatar"
        >
          <template #label>
            <span />
          </template>
        </dx-upload-image>
      </div>
      <div class="user-edit-item vertical">
        <div class="input-box">
          <van-field
            v-model="localState.nickname"
            :formatter="formatter"
            maxlength="10"
            type="text"
            placeholder="请输入昵称"
          />
        </div>
      </div>
      <div class="user-edit-item vertical">
        <div class="input-box">
          <van-field
            v-model="localState.person_signnatrue"
            rows="3"
            :formatter="formatter"
            autosize
            type="textarea"
            placeholder="请输入个性签名"
          />
        </div>
      </div>
      <dx-button class="user-public-btn" @click="handleSubmit">
        确定
      </dx-button>
    </dx-list>
  </div>
</template>

<style lang="less" scoped>
:deep(.van-cell) {
  padding: 0;
  background: transparent;
}
// 编辑资料
.user-edit-head {
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;

  .dx-image {
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    overflow: hidden;
    background: rgb(77, 77, 77);
    display: flex;
    justify-content: center;
    align-items: center;
    object-fit: cover;
    &--border {
      border: 2px solid #cbcbcb;
    }
    img {
      object-fit: cover;
      &.is-error {
        object-fit: contain;
        width: 60%;
      }
    }
  }
  .avatar {
    :deep(.van-field__value) {
      background: transparent;

      .van-field__control--custom {
        justify-content: center;
        color: var(--dx-primary-color);
      }
      .van-uploader__input-wrapper {
        display: block !important;
      }
    }
  }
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
