class AudioService {
  constructor() {
    this.audioElements = {}
    this.currentTrack = null
    this.init()
  }

  init() {
    // 使用相对路径或绝对路径
    const audioBasePath = process.env.NODE_ENV === 'production' 
      ? '/treasure-hunt-vue/audio/'
      : '/audio/'

    try {
      // 创建音频元素 - 使用动态路径
      const tracks = {
        background: new Audio(`${audioBasePath}background/main-theme.mp3`),
        library: new Audio(`${audioBasePath}background/library-ambience.mp3`),
        cave: new Audio(`${audioBasePath}background/cave-mystery.mp3`),
        temple: new Audio(`${audioBasePath}background/temple-ancient.mp3`),
        mountain: new Audio(`${audioBasePath}background/mountain-epic.mp3`)
      }

      Object.keys(tracks).forEach(track => {
        tracks[track].loop = true
        tracks[track].volume = 0.7
        this.audioElements[track] = tracks[track]
      })
    } catch (error) {
      console.error('音频文件加载失败:', error)
    }
  }

  play(track) {
    this.stopAll()
    
    if (this.audioElements[track]) {
      this.audioElements[track].play().catch(e => {
        console.log("自动播放被阻止:", e)
      })
      this.currentTrack = track
    }
  }

  stopAll() {
    Object.values(this.audioElements).forEach(audio => {
      if (audio) {
        audio.pause()
        audio.currentTime = 0
      }
    })
  }

  isPlaying() {
    return Object.values(this.audioElements).some(audio => 
      audio && !audio.paused && audio.currentTime > 0 && !audio.ended
    )
  }
}

// 创建并导出实例
export const audioService = new AudioService()