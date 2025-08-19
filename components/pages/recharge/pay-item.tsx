/**
 *
 *  纯布局函数式组件
 *  flex 主轴x 上下左右居中对齐
 */
import type { SetupContext } from 'vue'

export default function FComponent(props: unknown, context: SetupContext) {
  return (
    <div class='flex-col-center relative  flex-1 rounded-md border-[2px] border-[#ffe7d9] bg-[#fffbf8] py-1'>
      {context.slots.default?.()}
    </div>
  )
}
