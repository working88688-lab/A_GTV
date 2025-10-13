<script setup lang="ts">
import type { Novel, StoryData } from '@types'

const props = defineProps<{
  data?: StoryData
  sid?: number
}>()
const emit = defineEmits<{
  'update:show': [e: boolean]
  'like': [e?: any]
  'select': [e: Novel, f: number]
  'update:history': [e?: any]
}>()

const showDirectory = ref(false)
const series = ref([...(props.data?.series ?? [])])
const sort = ref(0)
const loading = ref(false)
function onClose() {
  emit('update:show', false)
}

function onChangeFilter(type: 0 | 1) {
  sort.value = type
  series.value.sort((a, b) => {
    if (type === 0) {
      return a.series - b.series
    }
    return b.series - a.series
  })

  series.value = [...series.value]
}
async function onSelect(item: Novel, index: number) {
  showDirectory.value = false
  emit('select', item, index)
}
function onOpen() {
  sort.value = 0
  series.value = [...(props.data?.series ?? [])]
}
</script>

<template>
  <van-popup
    v-bind="$attrs"
    position="bottom"
    :lock-scroll="false"
    :style="{ width: '100%', height: '60%' }"
    @click-overlay="onClose"
    @open="onOpen"
  >
    <div class="container">
      <div class="directory-filter-new">
        <div class="flex items-center justify-between">
          <div class="flex text-3xl">
            {{ props.data!.title }}
          </div>
          <div class="sort">
            <div
              :class="{
                active: sort === 0,
              }"
              @click="onChangeFilter(0)"
            >
              正序
            </div>
            <div
              :class="{
                active: sort === 1,
              }"
              @click="onChangeFilter(1)"
            >
              倒序
            </div>
          </div>
        </div>
        <div class="flex items-center">
          <span v-if="props.data!.is_finish === 1" class="text-base3 text-tiny">
            完结 · 共{{ props.data?.now_total }}话
          </span>
          <span v-else class=" text-myellow text-tiny">连载中 · 更新{{ props.data?.now_total }}章</span>
        </div>
      </div>
      <div class="scroll-container">
        <dx-list v-model:loading="loading">
          <div class="reader-directory-list">
            <div class="dx-list">
              <novel-chapter-item
                v-for="(item, index) in series"
                :key="item.id"
                :data="data"
                :index="item.series"
                :item="item"
                @pay="onSelect(item, index)"
              />
            </div>
          </div>
        </dx-list>
      </div>
    </div>
  </van-popup>
</template>

<style lang="less" scoped>
.directory-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.dx-list {
  padding: 12px;
}

.directory-filter-new {
  padding: 0.4rem;
  .flex {
    flex: 1;
    font-size: 0.4rem;
    .decs {
      font-size: 0.35rem;
      color: #666666;
    }
  }
  .sort {
    display: flex;
    flex-direction: row;
    align-items: center;

    > div {
      padding: 0 0.15rem;
      color: #666;
      font-size: 11px;
      line-height: 1.09;
      &.active {
        color: #eee;
      }
      &:nth-child(1) {
        border-right: 1px solid #e3e4e5;
      }
    }
  }
}
</style>
