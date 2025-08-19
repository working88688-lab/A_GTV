<script lang="tsx">
export default defineComponent({
  props: {
    hasRight: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { slots }) {
    return () => {
      return props.hasRight ? <div>{slots.show?.()}</div> : <div class="bg-base2 py-2.5 p-1 text-center rounded border border-dashed border-white">{slots?.hidden?.()}</div>
    }
  },
})
</script>

<style scoped>

</style>
