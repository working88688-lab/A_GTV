<script setup lang="ts">
import type { CollectItem } from '~/types'

const __ = useNuxtApp()
const { listData, loading, execute, refresh, isEmpty, isEnd } = useFetchList<CollectItem>({
  api: 'api/compilation/own',
  immediate: true,
})

function onChange(val: boolean) {
  if (!val) {
    checked.value = []
  }
}

const checked = ref([])
const editable = ref(false)
const delApi = __.$Api.createApi({
  url: 'api/compilation/del',
  axiosConfig: {
    showSuccess: true,
  },
})
function onDelete() {
  if (!checked.value.length) {
    return __.$Toast('请选择要删除的合集')
  }
  console.log('删除', checked.value.join(','))
  __.$Alert({
    message: '确定要删除所选的合集吗？删除后无法回复！',
    showCancelButton: true,
  }).then(() => {
    delApi({
      ids: checked.value.join(','),
    }).then(() => {
      checked.value = []
    }).catch(() => {

    })
  })
}

watch(editable, onChange)

const { u } = useUserStore()
const router = useRouter()
function onAdd() {
  if (u.creator !== 4) {
    return __.$Toast('只有创作者可添加合集')
  }
  router.push('/user/add-collect?title=新增合集')
}
</script>

<template>
  <div class="container">
    <div class="scroll-container">
      <dx-list
        :loading="loading"
        :is-empty
        :is-end
        :pullup="execute"
        :pull-down-refresh="refresh"
      >
        <van-checkbox-group
          v-if="editable"
          v-model="checked"
          class="grid grid-cols-1 gap-1 pl-1"
          direction="horizontal"
        >
          <van-checkbox
            v-for="item in listData"
            :key="item.id"
            class="w-full"
            :name="item.id"
          >
            <collect-edit :key="item.id" is-edit :item="item" />
          </van-checkbox>
        </van-checkbox-group>
        <div v-else class="dx-grid-1">
          <div v-for="item in listData" :key="item.id">
            <collect-edit :key="item.id" :item="item" />
          </div>
        </div>
      </dx-list>
    </div>
    <div class="grid grid-cols-2 gap-2 px-1 mt-1 mb-1 bg-base2">
      <dx-button plain type="default" @click="editable = !editable">
        {{ editable ? '取消' : '编辑' }}
      </dx-button>
      <dx-button v-if="editable" @click="onDelete">
        删除
      </dx-button>
      <dx-button v-else @click="onAdd">
        添加
      </dx-button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
:deep(.van-checkbox__label) {
  flex: 1;
}
</style>
