<script lang="tsx">
import type { PropType } from 'vue'
import type { Novel } from '~/types'
import iconCoin from '@assets/images/home/icon-gold.png'

export default defineComponent({
  props: {
    item: {
      type: Object as PropType<Novel>,
      default: () => ({}),
    },
    data: {
      type: Object,
      default: () => ({})
    },
    index: {
      type: Number,
      default: undefined
    },
  },
  emits: ['pay'],
  setup(props, { emit }) {
    const __ = useNuxtApp()
    const item = props.item
    const check_pay = () => {
      emit('pay')
    }

    const renderCoins = (conin: number) => {
      return <dx-pay-type coins={conin} />
    }
    const renderVip = () => {
      return <dx-pay-type coins={0} />
    }
    const renderFree = () => {
      return <div></div>
    }

    const renderIcon = () => {
      const { data, index = 0 } = props
      const seriesList = data.series
      const coins = data.coins

      if (seriesList.length == 1 || (seriesList.length > 1 && seriesList.length <= 5)) {
        if (coins > 0) {
          return renderCoins(coins)
        } else {
          return renderVip()
        }
      }

      if (seriesList.length > 5 && seriesList.length < 10) {
        if (index > 0 && index <= 1) {
          return renderFree()
        } else {
          if (coins > 0) {
            return renderCoins(coins)
          } else {
            return renderVip()
          }
        }
      }

      if (seriesList.length >= 10) {
        if (index > 0 && index <= 2) {
          return renderFree()
        } else {
          if (coins > 0) {
            return renderCoins(coins)
          } else {
            return renderVip()
          }
        }
      }

      return null
    }

    const render_content = () => {
      return (
        <>
          <span class="mr-1 flex-1 truncate text-base">第{item.series}话{item.title}</span>
          {renderIcon()}
        </>
      )
    }

    return () =>
      (
        <div class="flex items-center py-1 text-normal text-[#eeeeee] border-b border-[#444]" onClick={check_pay}>
          {render_content()}
        </div>
      )
  },
})
</script>

<style scoped lang="less">
</style>
