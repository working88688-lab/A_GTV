<script lang="tsx">
import iconLinshi from '@assets/images/user/icon_linshi_head.png'
import iconNianka from '@assets/images/user/icon_nianka_head.png'
import iconJika from '@assets/images/user/icon_nianka_jika.png'
import iconYueka from '@assets/images/user/icon_nianka_yueka.png'
import iconNohead from '@assets/images/user/icon_normal_head.png'

import iconYoingjiu from '@assets/images/user/icon_vip_yongjiu_head.png'

export default defineComponent({
  props: {
    value: {
      type: Number,
      default: -1,
    },
  },

  setup(props) {
    // 设置vip level
    const getVipIcon = () => {
      let userVip = iconNohead
      if (props.value > 0) {
        switch (props.value) {
          case 1:
            userVip = iconYueka
            break
          case 2:
            userVip = iconJika
            break
          case 3:
            userVip = iconNianka
            break
          case 9:
            userVip = iconLinshi
            break
          default:
            userVip = iconYoingjiu
            break
        }
      }
      return userVip
    }
    return () => <img class="vip-level" src={getVipIcon()} />
  },
})
</script>

<style lang="less">
.vip-level {
  width: 68px;
  height: auto;
  object-fit: cover;
}
</style>
