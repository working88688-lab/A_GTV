export const useDeactivated = (callback: (...args: any[]) => void) => {
  onDeactivated(() => {
    callback()
  })
}
