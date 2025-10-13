<script lang="tsx">
import vipIcon from '@assets/images/user/icon_vip.png'

export default defineComponent({
  props: {
    value: {
      type: Number,
      default: -1,
    },
  },

  setup(props) {
    const getVipIcon = () => {
      if (props.value > 0) {
        return vipIcon
      }
      return null
    }
    return () => <img class="vip-level" src={getVipIcon()} />
  },
})
</script>

<style lang="less" scoped>
.vip-level {
  width: 20px;
  height: auto;
}
</style>
