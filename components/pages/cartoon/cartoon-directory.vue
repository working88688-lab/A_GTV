<script setup lang="ts">
import type {CartoonData, CartoonChapter} from '~/types'

const props = withDefaults(defineProps<{
  data: CartoonData
  episodes?: CartoonChapter[]
  viewedEpisodes?: number[],
  collapse?: boolean
}>(), {
  collapse: false
})

const emit = defineEmits<{
  read: [e: CartoonChapter]
}>()

const {sort, sort_directory} = inject('sort_directory', {} as any)

const route = useRoute()

const collapseNum = 8
const expandFlag = ref(false)
const showEpisodes = computed(() => props.collapse
  ? expandFlag.value
    ? props?.episodes
    : props?.episodes?.slice(0, collapseNum)
  : props?.episodes)
const showExpandBtn = computed(() => (props.collapse && props?.episodes && props?.episodes?.length > collapseNum))

function isPaid(index:number) {
  return ((props.data?.is_free === 1 || props.data?.is_free === 2 && props.data?.coins) && !(props.data.series.length >= 10&& index < 2))
}

function onRead(_item: CartoonChapter, isPaid: boolean) {
  emit('read', _item, isPaid)
}
</script>

<template>
  <div class="scroll-container !overflow-auto">
    <div class="mb-2 flex items-center justify-between">
      <div class="flex items-center mt-1">
        <span class="text-xl text-white">{{ data?.is_finish === 0 ? '连载中' : '已完结' }}</span>
        <span class="text-sm">({{data.sub_tips}})</span>
      </div>
      <slot name="header"/>
      <div @click="sort_directory">
        <img class="!size-[20px]" src="~/assets/image-icons/sort.png" alt="icon">
      </div>
    </div>
    <div class="grid grid-cols-4 gap-[20px]" :class="showExpandBtn ? 'mb-1': ''">
      <div
        v-for="(item,index) in showEpisodes"
        :key="item.episode"
        :class="{ 'bg-base2' : Number(route.query.sid) === item.episode }"
        class="relative flex items-center py-[5.5px] justify-center border border-solid border-base3 rounded-[4px] text-sm text-white"
        @click="onRead(item, isPaid(index))"
      >
        第{{ item.episode }}话
        <div class="absolute top-[-7.5px] right-0">
          <dx-pay-type
            v-if="isPaid(index)"
            :coins="data?.coins"
          />
          <span v-else class="free-tips rounded-sm text-tiny flex-center">免费</span>
        </div>
      </div>
    </div>
    <div v-if="!expandFlag && showExpandBtn" class="show-all-btn text-xl text-dxblue" @click="expandFlag = true">
      查看全部章节
    </div>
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
