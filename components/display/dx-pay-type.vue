<script lang="tsx">
import iconCoin from '@assets/images/home/icon-gold.png'

export default defineComponent({
  props: {
    coins: {
      type: [Number, Boolean],
      default: 0,
    },
    showNum: {
      type: Boolean,
      default: true,
    },
  },

  setup(props, { slots }) {
    return () => (
      <span class={`flex-center dx-pay-type rounded-sm text-tiny text-white ${props.coins ? 'is-coin' : 'is-vip'}`}>
        { slots.default?.() }
        {props.coins
          ? (
              <b class="flex-center">
                <img src={iconCoin} alt="" />
                {props.showNum ? props.coins : '金币'}
              </b>
            )
          : 'VIP'}
      </span>
    )
  },
})
</script>

<style lang="postcss" scoped>
.dx-pay-type {
  right: 4px;
  top: 4px;
  min-width: 27px;
  height: 16px;
  padding: 3.5px 2.8px;
  border-radius: 10px;
  line-height: 16px;
  color: var(--dx-coin-color);
  z-index: 9;
}
.is-vip {
  background-image: linear-gradient(to right, #8dbdff, var(--dx-base14-color));
}

.is-coin {
  background-image: linear-gradient(to right, #fff 0%, #ffb47b 100%);
  b {
    font-weight: normal;
  }
  img {
    width: 9px;
    height: 9px;
    margin-right: 2px;
  }
}
</style>
