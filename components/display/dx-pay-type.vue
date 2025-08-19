<script lang="tsx">
export default defineComponent({
  props: {
    coins: {
      type: [Number, Boolean],
      default: 0,
    },
  },

  setup(props, { slots }) {
    return () => (
      <span class={`dx-pay-type rounded-sm px-0.5 text-mini text-white ${props.coins ? 'is-coin' : 'is-vip'}`}>
        { slots.default?.() }
        {props.coins ? '金币' : 'VIP'}
      </span>
    )
  },
})
</script>

<style lang="postcss" scoped>
.dx-pay-type {
  min-width: 30px;
  text-align: center;
}
.is-vip {
  background: linear-gradient(to right, #bae8ff, #fac3ff);
  color: #300c68;
}

.is-coin {
  background: linear-gradient(to right, #fffffe, #e5b87c);
  color: var(--dx-coin-color);
}
</style>
