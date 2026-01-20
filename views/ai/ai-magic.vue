<script setup lang="ts">
import type { Ai } from '~/types'

const showPopup = ref(false)

const selectItem = ref<Ai>({} as unknown as Ai)
function beforeReplace(item?: Ai) {
  console.log('item: ', item)
  if (item) {
    selectItem.value = {
      ...item,
      thumb: item.cover,
    }
  }
  else {
    selectItem.value = {} as Ai
  }
  showPopup.value = true
}

function onClear() {
  selectItem.value = {} as unknown as Ai
}

const { key } = useKeepAlive({

})

const target = useTemplateRef('target')
</script>

<template>
  <div
    v-if="key"
    :key="key"
    ref="target"
    class="container"
  >
    <dx-hoc-list class="dx-grid-2" api="api/aimagic/list_material">
      <template #item="{ item }">
        <div @click="beforeReplace(item)">
          <dx-cover class="aspect-h-5 aspect-w-4 cursor-pointer" :poster="item.cover">
            <dx-pay-type :coins="true" class="absolute left-0.5 top-0.5 text-tiny">
              {{ item.coins }}
            </dx-pay-type>
          </dx-cover>
          <div class="text-center my-0.5 truncate">
            {{ item.title }}
          </div>
        </div>
      </template>
    </dx-hoc-list>

    <face-generate-video
      v-if="target"
      v-model:show="showPopup"
      :teleport="target"
      :cache="selectItem"
      @clear="onClear"
    />
  </div>
</template>

<style lang="postcss" scoped>
.custom-face-bubble {
  position:absolute;
  --w: 64px;
  width: var(--w);
  height: 34px;
  right: 12px;
  bottom: 64px;
}
</style>
