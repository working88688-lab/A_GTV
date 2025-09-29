<script setup lang="ts">
import type {CartoonData, CartoonChapter} from '~/types'

const props = withDefaults(defineProps<{
  data: CartoonData
  episodes?: CartoonChapter[]
  viewedEpisodes?: number[],
  collapse?: boolean
  collapseNum?: number
  inPopup?: boolean
  defaultShowPopup?: boolean
}>(), {
  collapse: false,
  collapseNum: 8,
  inPopup: false,
  defaultShowPopup: false
})

const emit = defineEmits<{
  read: [e: CartoonChapter],
  closePopup:[]
}>()

const route = useRoute()
const showDirectory = ref(false)
const showExpandBtn = computed(() => (props.collapse && props?.episodes && props?.episodes?.length > props.collapseNum))
const showEpisodes = computed(() => props.collapse
    ? props?.episodes?.slice(0, props.collapseNum)
    : props?.episodes)

// 默认正序（false = 正序，true = 倒序）
const isReverse = ref(false)

const sortedEpisodes = computed(() => {
  return isReverse.value ? [...(props.episodes || [])].reverse() : props.episodes || []
})

function onRead(_item: CartoonChapter) {
  emit('read', _item)
}

onMounted(() => {
  showDirectory.value = props.defaultShowPopup
})
</script>

<template>
  <div>
    <div v-if="!defaultShowPopup">
      <div class="grid grid-cols-4 gap-[20px] pt-3" :class="showExpandBtn ? 'mb-3': ''">
        <div
          v-for="item in showEpisodes"
          :key="item.episode"
          :class="{ 'bg-base2' : Number(route.query.sid) === item.episode }"
          class="relative flex items-center py-[5.5px] justify-center border border-solid border-base3 rounded-[4px] text-sm text-white"
          @click="onRead(item)"
        >
          第{{ item.episode }}话
          <div class="absolute top-[-7.5px] right-0">
            <!-- 已购买就不显示角标了-->
            <template v-if="data.is_pay === 0">
              <span v-if="item.local_free" class="free-tips rounded-sm text-tiny flex-center">免费</span>
              <dx-pay-type
                v-else
                :coins="data?.coins"
              />
            </template>
          </div>
        </div>
      </div>
      <div v-if="showExpandBtn" class="show-all-btn text-xl text-dxblue" @click="showDirectory = true">
        查看全部章节
      </div>
    </div>
    <van-popup
      v-if="!inPopup"
      v-model:show="showDirectory"
      position="bottom"
      :lock-scroll="true"
      :style="{ width: '100%', height: '40%'}"
      teleport="body"
      safe-area-inset-bottom
      @close="emit('closePopup')"
    >
      <div class="flex flex-col w-full h-full px-3 py-2 rounded-tl-xl rounded-tr-xl bg-base2">
        <div class="flex items-center justify-between flex-shrink-0">
          <h2 class="w-[60%] text-2xl line-clamp-1">
            {{ data?.title }}
          </h2>
          <p>
            <span :class="['px-2 text-sm',isReverse ? 'text-base9': 'text-base13']" @click="isReverse=false">正序</span>
            <span class="text-base">|</span>
            <span :class="['pl-2 text-sm',isReverse? 'text-base13': 'text-base9']" @click="isReverse=true">倒序</span>
          </p>
        </div>
        <div class="text-base mt-0.5 flex-shrink-0" :class="['truncate', data?.is_finish === 1 ? 'text-base3': 'text-myellow']">
          {{`${data.is_finish === 1 ?'已完结': '连载中'}·${data.sub_tips}` }}
        </div>
        <div class="w-full overflow-y-auto flex-grow">
          <cartoon-directory
            in-popup
            :data="data"
            :episodes="sortedEpisodes"
            @read="onRead"
          >
          </cartoon-directory>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<style lang="postcss" scoped>
.free-tips {
  width: 31px;
  height: 15px;
  color: var(--dx-coin-color);
  background-image: linear-gradient(to right, #b0fcad, #53ed94);
}
.show-all-btn{
  width: max-content;
  padding: 10px 35px;
  border-radius: 32px;
  margin: 0 auto;
  border: 1px solid var(--dx-blue-color);
}
</style>
