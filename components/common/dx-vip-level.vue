<script lang="tsx">
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    const { u: user } = useUserStore()
    const { vip_level, vip: isVip } = user

    const tips = computed(() => {
      let text = '开通会员无限看片'
      if (isVip) {
        switch (vip_level) {
          case 1:
            text = `月卡会员`
            break
          case 2:
            text = `季卡会员`
            break
          case 3:
            text = `年卡会员`
            break
          case 4:
            text = `永久会员`
            break
          default:
            text = `临时会员`
            break
        }
      }
      return text
    })

    return () => <span>{tips.value}</span>
  },
})
</script>
