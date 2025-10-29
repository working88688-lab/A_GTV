interface PickerOption {
  max?: number
  onChange?: () => void
}

export function usePicker<T>(key: keyof T, title: keyof T, options: PickerOption = {}) {
  const __ = useNuxtApp()

  const picked = ref<Array<T>>([])

  const pickedValues = computed(() => {
    return picked.value.map(item => (item as T)[key])
  })
  const pickedTitles = computed(() => {
    return picked.value.map(item => (item as T)[title]).join(',')
  })
  const { value, open, close } = useBoolean()

  const { max, onChange } = options
  function onPick(tag: T) {
    debugger
    const index = pickedValues.value.indexOf(tag[key])
    if (index >= 0) {
      picked.value.splice(index, 1)
    }
    else {
      if (max && max >= 1 && pickedValues.value.length >= max) {
        return __.$Toast(`最多可选择${max}个`)
      }
      picked.value.push(tag as any)
    }

    if (max === pickedValues.value.length) {
      close()
    }

    onChange?.()
  }

  function clearPicked() {
    picked.value = []
    close()
  }

  return {
    onPick,
    picked,
    pickedValues,
    showPicker: value,
    openPicker: open,
    closePicker: close,
    clearPicked,
    pickedTitles,
  }
}

export function useSinglePicker<T>(key: keyof T) {
  const picked = ref()

  const { value, open, close } = useBoolean()
  function onPick(tag: T) {
    picked.value = tag[key]
    close()
  }

  function clearPicked() {
    picked.value = undefined
    close()
  }

  return {
    onPick,
    picked,
    showPicker: value,
    openPicker: open,
    closePicker: close,
    clearPicked,
  }
}
