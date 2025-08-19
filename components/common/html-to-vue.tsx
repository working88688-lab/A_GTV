import type { CSSProperties } from 'vue'

import DxImage from '@components/display/dx-image.vue'
import DxIntersection from '@components/feedback/dx-intersection-observer.vue'
import DxLockMask from '@components/permissions/dx-lock-mask.vue'
import DxVideoMask from '@components/permissions/dx-video-mask.vue'
// @ts-nocheck
import HTML from 'html-parse-stringify'
import Player from '~/components/media/xg-player.vue'

interface MyNode {
  attrs: Record<string, CSSProperties>
  children: MyNode[]
  name: string
  type: 'tag' | 'text' | 'component'
  content: string
}
function gcd(a, b) {
  while (b !== 0) {
    let temp = b
    b = a % b
    a = temp
  }
  return a
}

export default defineComponent({
  inheritAttrs: false,
  props: {
    htmlString: {
      type: String,
      default: '',
    },
  },
  setup(props, ctx) {
    const _attrs = useAttrs()

    const dom_parser = () => {
      const html_json = HTML.parse(props.htmlString) as MyNode[]

      const vNodes = json_to_vNode(html_json)
      return vNodes
    }

    const json_to_vNode = (nodes: MyNode[]) => {
      const _renderNode = (node: MyNode) => {
        let { type, name, attrs, children, content } = node

        if (children && children.length) {
          children = children.map(_renderNode)
        }
        if (type === 'tag') {
          if (name === 'img') {
            return (
              <DxLockMask {..._attrs}>
                <DxImage class="my-0.5" {...attrs}></DxImage>
              </DxLockMask>
            )
          }

          if (name === 'video') {
            const { src, preview, pic: poster, showMask, alt, ...rest } = attrs

            const renderPlayer = (isIntersecting: boolean) => {
              return (
                <Player
                  {...rest}
                  active={isIntersecting}
                  disabled={_attrs.showMask}
                  src={src || preview}
                  poster={poster}
                  autoplay={false}
                  loop={false}
                  previewConfig={{ mode: 0 }}
                />
              )
            }

            const renderVideo = (isIntersecting: boolean) => {
              const aspectRatio = get_aspect_radio(alt)

              return is_support_aspect_radio
                ? (
                    <div style={{ aspectRatio }}>{renderPlayer(isIntersecting)}</div>
                  )
                : (
                    <div class={aspectRatio === '9 / 16' ? 'dx-video-container is-vertical' : 'dx-video-container'}>
                      <div>{renderPlayer(isIntersecting)}</div>
                    </div>
                  )
            }
            const slots = {
              default: ({ isIntersecting }) => {
                return <DxVideoMask {..._attrs}>{renderVideo(isIntersecting)}</DxVideoMask>
              },
            }
            return <DxIntersection v-slots={slots}></DxIntersection>
          }
        }
        else {
          return h('span', null, content)
        }

        return h(name, attrs, children)
      }

      nodes = nodes.map(_renderNode)

      return nodes
    }

    return () => <>{dom_parser()}</>
  },
})
