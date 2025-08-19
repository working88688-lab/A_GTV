<script setup lang="ts">
import type { VideoGroup } from '~/types'

type Action = '编辑' | '新增' | '删除'

const name = ref('')
const type = ref<Action>('新增')
const selectItem = ref<VideoGroup>()
const __ = useNuxtApp()
const { value: layer, open: showLayer, close: closeLayer } = useBoolean()

const userStore = useUserStore()
const { videoGroups } = storeToRefs(userStore)

function onOpen(_type: Action, _item?: VideoGroup) {
  type.value = _type
  selectItem.value = _item
  showLayer()
}
const { loading, runTask } = useAsync({
  asyncTask: userStore.getVideoGroups,
})

const delete_like_group = __.$Api.createApi({
  url: 'api/mvdetail/delete_like_group',
  axiosConfig: {
    successCode: 251,
  },
})

const update_like_group = __.$Api.createApi({
  url: 'api/mvdetail/update_like_group',
  axiosConfig: {
    successCode: 251,
  },
})

const create_like_group = __.$Api.createApi({
  url: 'api/mvdetail/create_like_group',
})
async function onSubmit() {
  const title = name.value
  closeLayer()
  name.value = ''
  try {
    if (type.value === '删除') {
      await delete_like_group({
        group_id: selectItem.value!.id,
      })
    }

    if (type.value === '新增') {
      if (!title) {
        return __.$Toast('分组名称不能为空')
      }
      await create_like_group({
        title,
      })
    }

    if (type.value === '编辑') {
      if (!title) {
        return __.$Toast('分组名称不能为空')
      }
      await update_like_group({
        group_id: selectItem.value!.id,
        title,
      })
    }
    runTask()
  }
  catch (error) {
    console.log('error: ', error)
  }
}

const { key } = useKeepAlive({
  active() {
    runTask()
  },
})
</script>

<template>
  <div :key="key" class="container">
    <dx-navbar title="标签管理" :border="false">
      <template #right>
        <div class="font-bold text-primary" @click="onOpen('新增')">
          添加分组
        </div>
      </template>
    </dx-navbar>

    <div class="scroll-container overflow-auto px-2 py-1">
      <dx-list
        :loading="loading"
        :is-empty="videoGroups.length === 0"
        :pull-down-refresh="runTask"
        :show-end="false"
        empty-tip="暂无分组"
      >
        <div v-for="(item, index) in videoGroups" :key="index" class="mb-2 flex items-center justify-between">
          <span class="flex-1 truncate">{{ item.name }}</span>
          <div>
            <span class="ml-1 !h-3.5" @click="onOpen('编辑', item)">
              <van-icon name="edit" />
              编辑
            </span>
            <span class="!ml-1 !h-3.5" @click="onOpen('删除', item)">
              <van-icon name="delete" />
              删除
            </span>
          </div>
        </div>
      </dx-list>
    </div>
  </div>

  <van-dialog v-model:show="layer" :close-on-click-overlay="true" :title="type">
    <div class="flex justify-center px-2 py-3">
      <van-field
        ref="inputRef"
        v-model="name"
        v-focus="'.van-field__control'"
        :disabled="type === '删除'"
        class="invite-code rounded-sm"
        :placeholder="selectItem ? selectItem.name : '请输入名称'"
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

<style lang="postcss" scoped>
.invite-code {
  --van-cell-background: var(--dx-bg-color);
  :deep(.van-field__control) {
    text-align: center;
  }
}
</style>
