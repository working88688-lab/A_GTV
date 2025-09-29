<script lang="tsx">
export default defineComponent({
  props: {
    text: {
      type: String,
      default: '',
    },
    symbol: {
      type: String,
      default: '#',
    },
    to: {
      type: String,
      default: undefined,
    },
  },
  setup(props, { slots, attrs }) {
    const render_content = () => {
      return (
        <>
          {slots.symbol ? slots.symbol() : props.symbol}
          {props.text}
        </>
      )
    }

    return () =>
      props.to
        ? (
            <dx-link to={props.to} {...attrs} class="tag-item">
              {render_content()}
            </dx-link>
          )
        : (
            <div class="tag-item" {...attrs}>
              {render_content()}
            </div>
          )
  },
})
</script>

<style lang="postcss" scoped>
.tag-item {
  display: flex;
  height: 25px;
  line-height: 25px;
  color: var(--dx-base8-color);
  font-size: 12px;
  background-color: var(--dx-base10-color);
  padding: 0 18px;
  margin-right: 10px;
  margin-bottom: 10px;
  border-radius: 3px;
}
</style>
