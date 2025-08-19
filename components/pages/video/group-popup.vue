<script setup lang="ts">
const props = defineProps<{
  id: number | string
}>()
const emit = defineEmits<{
  'update:show': [e: boolean]
  'submit': []
}>()

function onClose() {
  emit('update:show', false)
}

const selectItem = ref<any>({})
const __ = useNuxtApp()

const { videoGroups } = storeToRefs(useUserStore())

function onOpen() {
  __.$Store.user.getVideoGroups()
}

function onSelect(_item?: any) {
  if (_item) {
    selectItem.value = {
      ..._item,
    }
  }
  else {
    selectItem.value = undefined
  }
}

const route = useRoute()
const router = useRouter()
function onAdd() {
  router.push(`/group/add?id=${route.query.id}`)
}

async function onSubmit() {
  onClose()
  __.$Api.Video.toggleLike({
    group_id: selectItem.value?.id,
    id: props.id,
  })
  emit('submit')
}

</script>

<template>
  <van-popup
    close-on-click-overlay
    :style="{ width: '8rem', height: '8rem' }"
    :lock-scroll="false"
    v-bind="$attrs"
    close-on-popstate
    @click-overlay="onClose"
    @open="onOpen"
  >
    <div class="container">
      <van-nav-bar title="选择分组" :border="false" />

      <div class="scroll-container max-h-20 !overflow-auto px-2 py-1">
        <div
          class="mb-2 flex flex-wrap gap-x-1 gap-y-1.5"
          :class="{
            'flex-center': videoGroups.length === 0,
          }"
        >
          <van-tag class="!px-1 !py-0.5" plain round :type="!selectItem ? 'primary' : undefined" @click="onSelect()">
            全部
          </van-tag>
          <van-tag
            v-for="(item, index) in videoGroups"
            :key="index"
            plain
            round
            class="!px-2 !py-0.5"
            :type="item.id === selectItem?.id ? 'primary' : undefined"
            @click="onSelect(item)"
          >
            {{ item.name }}
          </van-tag>

          <van-tag type="primary" plain round class="!px-1 !py-0.5" @click="onAdd">
            自定义标签
          </van-tag>
        </div>
      </div>

      <div class="p-2">
        <p class="mb-2 mt-1 text-center text-sm text-base4">
          <span @click="onAdd">
            前去管理分组
            <van-icon name="arrow" />
          </span>
        </p>
        <dx-button block @click="onSubmit">
          确定
        </dx-button>
      </div>
    </div>
  </van-popup>
</template>

<style lang="postcss" scoped>
.invite-code {
  :deep(.van-field__control) {
    text-align: center;
  }
}
</style>
