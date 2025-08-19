<script lang="tsx">
import type { UserInfo } from '~/types'

export default defineComponent({
  props: {
    item: {
      type: Object as PropType<UserInfo>,
      default: () => ({})
    },
    desc: {
      type: String
    },
    avatarProps: {
      type: Object,
      default: () => ({})
    },
    isLink: {
      type: Boolean,
      default: true
    }
  },

  setup(props, { slots }) {
    const render_content = () => {
      return (
        <>
          <dx-avatar item={props.item} isLink={props.isLink} {...props.avatarProps}></dx-avatar>
          <div class='ml-1'>
            {slots.nickname ? (
              slots.nickname({ nickname: props.item?.nickname })
            ) : (
              <p class='max-w-12 truncate text-default text-white'>{props.item?.nickname}</p>
            )}

            <span class='text-sm text-base3'>{slots.desc ? slots.desc() : props.desc}</span>
          </div>
        </>
      )
    }

    return () =>
      props.item ? (
        props.isLink ? (
          <dx-link class='dx-avatar-info flex items-center' to={`/user?uuid=${props.item?.uuid}`}>
            {render_content()}
          </dx-link>
        ) : (
          <div class='dx-avatar-info flex items-center'>{render_content()}</div>
        )
      ) : null
  }
})
</script>

<style lang="postcss">
.dx-avatar-info {
  line-height: 1.1;
}
</style>
