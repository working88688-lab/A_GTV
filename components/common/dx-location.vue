<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    items?: any[]
    hots?: any[]
    char?: string
    titleKey?: string
  }>(),
  {
    items: () => [],
    hots: () => [],
    char: 'pinyin',
    titleKey: 'areaname',
  },
)

const emit = defineEmits<{
  'update:show': [e: boolean]
  'change': [e: string]
}>()

const [name, bem] = createNamespace('location')

const __ = useNuxtApp()

const classs = computed(() => {
  return [name]
})

const groups = computed(() => {
  return props.items?.reduce((acc, cur) => {
    const word = cur[props.char].charAt(0).toUpperCase()
    if (acc[word]) {
      acc[word].items.push(cur)
    }
    else {
      acc[word] = {
        items: [cur],
      }
    }
    return acc
  }, {})
})

const indexList = computed(() => {
  return Object.keys(groups.value ?? {})
})

function onClose() {
  emit('update:show', false)
}

function onChange(message: string) {
  __.$Toast({
    message,
    class: bem({ toast: true }),
    duration: 500,
  })
}

function select(val: string) {
  emit('change', val)
  onClose()
}

useDeactivated(onClose)
</script>

<template>
  <van-popup
    close-on-click-overlay
    position="bottom"
    :style="{ height: '100%', width: '100% !important' }"
    :lock-scroll="false"
    title="切换城市"
    teleport="body"
    v-bind="$attrs"
  >
    <div class="container" :class="classs">
      <van-nav-bar
        title="切换城市"
        :border="false"
        left-arrow
        @click-left="onClose"
      />
      <div class="hot-city-title">
        热门城市
      </div>
      <div class="hot-city-item-container">
        <div
          v-for="(item, index) in hots"
          :key="index"
          class="hot-city-item-value"
          @click="select(item[titleKey])"
        >
          {{ item[titleKey] }}
        </div>
      </div>
      <van-index-bar :sticky="false" :index-list="indexList" @select="onChange">
        <template v-for="(item, index) in groups" :key="index">
          <van-index-anchor :index="index" />
          <van-cell
            v-for="(jItem, _index) in item.items"
            :key="_index + index"
            :border="false"
            :title="jItem[titleKey]"
            @click="select(jItem[titleKey])"
          />
        </template>
      </van-index-bar>
    </div>
  </van-popup>
</template>

<style lang="less">
.dx-location--toast {
  height: 80px !important;
  width: 40px !important;
  box-sizing: border-box;
}
</style>

<style lang="less" scoped>
:deep(.van-nav-bar) {
  background-color: transparent;
}

:deep(.van-icon),
:deep(.van-nav-bar__title),
:deep(.van-index-anchor),
:deep(.van-cell) {
  background-color: transparent;
  color: #fff;
}
.container {
  background-color: #242424;
  color: #fff;
}
.hot-city-title {
  padding: 0 0.4rem;
  color: #fff;
  text-align: left;
}
.hot-city-item-container {
  display: flex;
  flex-flow: row wrap;
  justify-content: space-between;
  padding: 0.4rem;
  .hot-city-item-value {
    flex: 0 0 18%;
    max-width: 0 0 18%;
    color: #c5c5c5;
    font-size: 0.4rem;
    padding: 0.15rem 0;
    background-color: #343434;
    border-radius: 15px;
    margin-bottom: 0.4rem;
    text-align: center;
  }
}
</style>
