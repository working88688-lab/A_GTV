export const getCurrentTransform = (el: HTMLElement) => {
  const transform = window.getComputedStyle(el).transform

  return transform !== 'none'
    ? parseTransformMatrix(transform)
    : { scaleX: 1, scaleY: 1, rotate: 0, translateX: 0, translateY: 0 }
}

export const parseTransformMatrix = (matrix: string) => {
  const values = matrix.match(/matrix.*\((.+)\)/)
  const matrixValues = values ? values[1].split(', ').map(Number) : []

  if (matrixValues.length === 6) {
    return {
      scaleX: Math.sqrt(matrixValues[0] * matrixValues[0] + matrixValues[1] * matrixValues[1]),
      scaleY: Math.sqrt(matrixValues[2] * matrixValues[2] + matrixValues[3] * matrixValues[3]),
      rotate: Math.atan2(matrixValues[1], matrixValues[0]) * (180 / Math.PI),
      translateX: matrixValues[4],
      translateY: matrixValues[5]
    }
  }
  return { scaleX: 1, scaleY: 1, rotate: 0, translateX: 0, translateY: 0 }
}

export function objectCssToString(obj: any) {
  return Object.keys(obj)
    .map(key => {
      if (key.startsWith('translate')) {
        return `${key}(${obj[key]}px)`
      }
      return `${key}(${obj[key]})`
    })
    .join(' ')
}
