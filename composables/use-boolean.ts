/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-05-17 17:20:23
 * @Description:  布尔值
 */
export const useBoolean = (_value = false) => {
  const value = ref(_value)
  const open = () => {
    value.value = true
  }
  const close = () => {
    value.value = false
  }
  const toggle = () => {
    value.value = !value.value
  }
  return {
    value,
    open,
    close,
    toggle
  }
}
