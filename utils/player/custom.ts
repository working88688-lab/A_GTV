import { BasePlugin } from 'xgplayer'

export class CustomPlugin extends BasePlugin {
  public onClick: (e: Event) => void
  public _control: HTMLDivElement | null
  static get pluginName() {
    return 'custom'
  }

  constructor(args: any) {
    super(args)
    this._control = null

    this.onClick = (e: Event) => {
      if (this._control?.contains(e.target as HTMLDivElement)) {
        return
      }
      if (this.paused) {
        this.player.play()
      }
      else {
        this.player.pause()
      }
    }
  }

  get paused() {
    return this.player?.paused ?? false
  }

  afterCreate() {
    if (!this.player.root) {
      return
    }

    this._control = this.player.root.querySelector('.xgplayer-controls')

    this.player.root.addEventListener('click', this.onClick)
  }

  destroy() {
    this.player.root?.removeEventListener('click', this.onClick)
  }
}
