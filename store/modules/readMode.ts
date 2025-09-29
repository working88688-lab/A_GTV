import { defineStore } from 'pinia'

interface ReadModeState {
  manualMode: boolean  // true=手动, false=自动
  speed: number        // 阅读速度，单位秒
}

function getLocalStorage<T>(key: string, defaultValue: T): T {
  const val = localStorage.getItem(key)
  return val !== null ? (JSON.parse(val) as T) : defaultValue
}

const readModeStore = defineStore('readMode', {
  state: (): ReadModeState => ({
    manualMode: getLocalStorage<boolean>('manualMode', true),
    speed: getLocalStorage<number>('speed', 5),
  }),

  actions: {
    setManualMode(val: boolean) {
      this.manualMode = val
      localStorage.setItem('manualMode', JSON.stringify(val))
    },

    setSpeed(val: number) {
      this.speed = val
      localStorage.setItem('speed', JSON.stringify(val))
    },
  },
})

export default readModeStore
