<template>
  <div class="music-controls">
    <button class="music-btn" @click="toggleMusic">
      {{ musicEnabled ? '🔊' : '🔇' }}
    </button>
    <button class="music-btn" @click="previousTrack">⏮️</button>
    <button class="music-btn" @click="nextTrack">⏭️</button>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'MusicControls',
  setup() {
    const store = useStore()
    
    const musicEnabled = computed(() => store.state.music.enabled)
    
    const toggleMusic = () => {
      store.dispatch('music/toggleMusic')
    }
    
    const nextTrack = () => {
      store.dispatch('music/nextTrack')
    }
    
    const previousTrack = () => {
      store.dispatch('music/previousTrack')
    }
    
    return {
      musicEnabled,
      toggleMusic,
      nextTrack,
      previousTrack
    }
  }
}
</script>

<style scoped>
.music-controls {
  position: fixed;
  bottom: 20px;
  right: 20px;
  display: flex;
  gap: 10px;
  background: rgba(0, 0, 0, 0.7);
  padding: 10px;
  border-radius: 50px;
  z-index: 100;
}

.music-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f39c12;
  border: none;
  color: white;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 1.2rem;
}
</style>