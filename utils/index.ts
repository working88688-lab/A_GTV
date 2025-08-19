import type { Local } from '~/types'

/**
 * @description: 数字格式化成 千 万
 * @param {number} num
 * @param {Local} local
 * @return {string | number}
 */
// 数字格式化成 千 万
export function formatNumber(num: number | string, local?: Local) {
  if (!num) {
    return '0'
  }
  num = Number(num)

  num = Number.isNaN(num) ? 0 : num
  local = local || 'en'
  const unitMap = {
    'zh-cn': formatNumberWithChineseUnit,
    'en': formatNumberWithUnit,
  }
  return unitMap[local](num)
}

function formatNumberWithChineseUnit(number: number) {
  if (number < 0) {
    return 0
  }
  // 定义中文单位和对应的数字范围
  const units = ['', '千', '万', '百万', '亿', '兆']
  const unitThresholds = [1, 10, 100, 1000, 10000, 100000000]

  // 初始化单位索引和初始值
  let unitIndex = 0
  let formattedNumber = number

  // 循环直到找到合适的单位
  while (formattedNumber >= unitThresholds[unitIndex + 1] && unitIndex < units.length - 1) {
    formattedNumber /= unitThresholds[unitIndex + 1]
    unitIndex++
  }

  // 保留一位小数，并且去掉多余的0
  formattedNumber = Number.parseFloat(formattedNumber.toFixed(1))

  // 返回带单位的格式化数字
  return `${formattedNumber}${units[unitIndex]}`
}
function formatNumberWithUnit(number: number) {
  if (number < 0) {
    return 0
  }
  // 定义单位和对应的数字范围
  const units = ['', 'k', 'M', 'G', 'T']
  const unitThreshold = 1000

  // 初始化单位索引和初始值
  let unitIndex = 0
  let formattedNumber = number

  // 循环直到找到合适的单位
  while (formattedNumber >= unitThreshold && unitIndex < units.length - 1) {
    formattedNumber /= unitThreshold
    unitIndex++
  }

  // 保留一位小数，并且去掉多余的0
  formattedNumber = Number.parseFloat(formattedNumber.toFixed(1))

  // 返回带单位的格式化数字
  return `${formattedNumber}${units[unitIndex]}`
}

/**
 * @description: 新开浏览器打开url
 * @param {string} url
 * @param {*} target
 * @return {*}
 */
export function onWinOpen(url?: string, target = '_blank') {
  url && window.open(url, target)
}
