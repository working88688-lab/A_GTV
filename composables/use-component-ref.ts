/*
 * @Author: Leo
 * @LastEditors: Leo
 * @LastEditTime: 2024-05-17 17:20:53
 * @Description: 获取组件类型
 */

export const useComRef = <T extends abstract new (...args: any) => any>(_comp: T) => {
  return ref<InstanceType<T>>()
}
