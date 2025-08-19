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

<style lang="postcss">
.tag-item {
  display: flex;
  color: var(--dx-base3-color);
  font-size: 12px;
  background-color: var(--dx-base2-color);
  padding: 2px 5px;
  margin-right: 10px;
  margin-bottom: 8px;
  border-radius: 4px;
}
</style>
