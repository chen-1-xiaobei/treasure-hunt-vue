<template>
  <div class="panorama-view">
    <h2>探险地图</h2>
    <p v-if="currentUser">欢迎, {{ currentUser.username }}！开始你的寻宝之旅！</p>
    <p v-else>请先登录以开始寻宝之旅！</p>
    
    <div class="status-indicator">
      <div 
        v-for="location in locationStatus" 
        :key="location.name"
        class="status-item"
      >
        <div class="status-icon">{{ location.icon }}</div>
        <div class="status-text" :class="location.explored ? 'completed' : 'incomplete'">
          {{ location.explored ? '已探索' : '未探索' }}
        </div>
      </div>
    </div>
    
    <div class="panorama-map" :style="{ backgroundImage: `url(${mapBackground})` }">
      <LocationCard
        v-for="location in locations"
        :key="location.name"
        :location="location"
        :unlocked="isLocationUnlocked(location.name)"
        @explore="exploreLocation"
      />
    </div>
    
    <div v-if="currentUser">
      <ProgressBar :progress="gameProgress" />
      <GameLog :logs="gameLogs" />
      
      <div class="reset-section" style="margin-top: 20px; text-align: center;">
        <button class="btn reset-btn" @click="resetGame">
          重置游戏进度
        </button>
      </div>
    </div>
    
    <div v-else class="login-prompt">
      <p>请先登录以查看游戏进度</p>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import LocationCard from './LocationCard.vue'
import ProgressBar from './ProgressBar.vue'
import GameLog from './GameLog.vue'

export default {
  name: 'PanoramaMap',
  components: {
    LocationCard,
    ProgressBar,
    GameLog
  },
  setup() {
    const store = useStore()
    
    const currentUser = computed(() => store.state.user.currentUser)
    const gameProgress = computed(() => store.getters['game/gameProgress'])
    const gameLogs = computed(() => store.getters['game/gameLogs'])
    const isLocationUnlocked = (location) => store.getters['game/isLocationUnlocked'](location)
    
    const locations = [
      { name: 'library', icon: '📚', title: '古老图书馆', description: '寻找初始线索' },
      { name: 'cave', icon: '🕳️', title: '神秘洞穴', description: '需要图书馆线索' },
      { name: 'temple', icon: '🛕', title: '古老神庙', description: '需要洞穴钥匙' },
      { name: 'mountain', icon: '⛰️', title: '迷雾山脉', description: '需要神庙线索' },
      { name: 'bay', icon: '🌊', title: '沉船海湾', description: '即将开放', disabled: true },
      { name: 'desert', icon: '🏜️', title: '遗忘沙漠', description: '即将开放', disabled: true },
      { name: 'volcano', icon: '🌋', title: '火山深处', description: '即将开放', disabled: true },
      { name: 'castle', icon: '🏰', title: '幽灵城堡', description: '即将开放', disabled: true },
      { name: 'stones', icon: '🗿', title: '巨石阵', description: '即将开放', disabled: true }
    ]
    
    const locationStatus = computed(() => {
      const userGameState = store.getters['game/currentUserGameState']
      if (!userGameState) return []
      
      return locations.filter(loc => !loc.disabled).map(loc => ({
        ...loc,
        explored: userGameState.locations[loc.name]?.explored || false
      }))
    })
    
    const mapBackground = require('@/assets/images/scenes/old-map-texture.jpg')
    
    const exploreLocation = (locationName) => {
      if (!currentUser.value) {
        alert('请先登录以开始游戏')
        return
      }
      store.dispatch('game/exploreLocation', locationName)
    }
    
    const resetGame = () => {
      if (confirm('确定要重置游戏进度吗？这将清除所有探索记录。')) {
        store.dispatch('game/resetGameState')
      }
    }
    
    return {
      currentUser,
      gameProgress,
      gameLogs,
      locations,
      locationStatus,
      mapBackground,
      isLocationUnlocked,
      exploreLocation,
      resetGame
    }
  }
}
</script>

<style scoped>
.panorama-view {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.status-indicator {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.status-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
}

.status-icon {
  font-size: 1.5rem;
}

.status-text {
  font-size: 0.9rem;
}

.completed {
  color: #2ecc71;
}

.incomplete {
  color: #e74c3c;
}

.panorama-map {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 20px;
  height: 500px;
  margin: 20px 0;
  background-size: cover;
  background-position: center;
  border-radius: 10px;
  padding: 20px;
  border: 3px solid #8B4513;
}

.reset-btn {
  background: linear-gradient(to right, #e74c3c, #c0392b);
}

.login-prompt {
  text-align: center;
  padding: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  margin: 20px 0;
}
</style>