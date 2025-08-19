const to_be_refresh_Map = new Map()

export function useRefresh() {
  const set = (key: string | symbol) => {
    to_be_refresh_Map.set(key, 1)
  }

  const remove = (key: string | symbol) => {
    to_be_refresh_Map.delete(key)
  }

  const get = (key: string | symbol, clear = false) => {
    const has_value = to_be_refresh_Map.get(key)
    if (clear) {
      remove(key)
    }
    return has_value
  }
  const clear = () => {
    to_be_refresh_Map.clear()
  }

  return {
    set,
    remove,
    get,
    clear,
  }
}
