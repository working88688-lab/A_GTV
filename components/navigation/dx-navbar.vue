<script lang="tsx">
import { defineComponent } from 'vue'

export default defineComponent({
  setup(props, { slots, attrs }) {
    const router = useRouter()
    return () => (
      <van-nav-bar v-slots={slots} {...attrs} border={false} left-arrow onClickLeft={router.back}></van-nav-bar>
    )
  }
})
</script>
