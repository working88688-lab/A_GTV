<script lang="tsx">
import type { AdItem, BannerItem } from '@types'
import type { PropType } from 'vue'
import MySwiper from '@components/display/dx-swipe.vue'
import { vTouchStopHorizontal } from '@utils/directives/v-touch-stop-horizontal'

export default defineComponent({
  directives: {
    myTouch: vTouchStopHorizontal,
  },

  props: {
    list: {
      type: Array as PropType<BannerItem[] | AdItem[]>,
      default: () => [],
    },
  },
  setup(props, { slots }) {
    const col = computed(() => {
      if (props.list) {
        return Math.max(Math.ceil(props.list.length / 2), 5)
      }

      return 0
    })

    const rearrangeArray = computed(() => {
      const arr = [...props.list]
      const firstRow = []
      const secondRow = []
      for (let i = 0; i < arr.length; i++) {
        if (i % 2 === 0) {
          firstRow.push(arr[i])
        }
        else {
          secondRow.push(arr[i])
        }
      }
      // 修改原数组内容
      for (let i = 0; i < arr.length; i++) {
        if (i < firstRow.length) {
          arr[i] = firstRow[i]
        }
        else {
          arr[i] = secondRow[i - firstRow.length]
        }
      }
      return arr
    })

    const slideNum = 10
    const swiperList = computed(() => {
      const arr = []
      for (let i = 0; i < Math.ceil(props.list.length / slideNum); i++) {
        const item = props.list.slice(i * slideNum, (i + 1) * slideNum)
        arr.push(item)
      }
      return arr
    })

    const renderIconSwiper = () => {
      return (
        <div
          class="icon-container"
          style={{
            '--col-num': col.value,
            '--gap-num': col.value - 1,
          }}
          v-myTouch
        >
          <van-swipe>
            {
              swiperList.value.map((slide, index) => {
                return (
                  <van-swipe-item class="grid grid-rows-2 grid-cols-5 icon-container-scrollbar" key={index}>
                    {
                      slide.map((item) => {
                        return (
                          <dx-ad-link
                            key={item.id}
                            class="icon-ad-container"
                            data={item}
                          >
                            <div class="flex-col-center">
                              <div class="img-container rounded-sm overflow-hidden">
                                <dx-image fit="fill" src={item.img_url} alt={item.title} />
                              </div>
                              <span class="text-sm text-[#dddddd] truncate max-w-full mt-[8px]">{ item.title }</span>
                            </div>
                          </dx-ad-link>
                        )
                      })
                    }
                  </van-swipe-item>
                )
              })
            }
          </van-swipe>
        </div>
      )
    }

    const renderMySwiper = () => {
      return (
        <MySwiper list={props.list} v-slots={slots}></MySwiper>
      )
    }
    return () => {
      return props.list?.length > 0 ? renderIconSwiper() : null
    }
  },
})
</script>

<style lang="postcss" scoped>
.icon-container {
  --size: 54px;
  --gap: 16px;
  --gap-y: 10px;

  width: 100%;

  :deep(.van-swipe__indicators) {
    --van-swipe-indicator-size: 3px;
    --van-swipe-indicator-active-background: #36f;

    .van-swipe__indicator--active {
      width: 14px;
    }
  }

  .icon-container-scrollbar {
    padding-bottom: 12px;
    gap: 0 var(--gap);
    width: calc(var(--size) * var(--col-num) + var(--gap-num) * var(--gap));
  }
}
.img-container {
  width: var(--size);
  height: var(--size);
}
.icon-ad-container {
  width: var(--size);
  margin-bottom: var(--gap-y);
}
</style>
