<template>
  <div v-if="isExploring || explorationResult" class="exploration-detail">
    <div class="exploration-overlay" @click="closeExploration">
      <div class="exploration-content" @click.stop>
        <button class="close-btn" @click="closeExploration">×</button>
        
        <div class="location-image">
          <img :src="locationImage" :alt="currentLocation" class="scene-image">
          <div class="exploration-overlay-text">
            <div v-if="isExploring" class="exploring-message">
              <div class="spinner"></div>
              <h3>正在探索 {{ locationTitle }}...</h3>
              <p>请稍候，探险正在进行中</p>
            </div>
            
            <div v-else-if="explorationResult" class="result-message">
              <h3>{{ locationTitle }}探索结果</h3>
              <div class="result-content" :class="resultType">
                <p>{{ explorationResult }}</p>
              </div>
              <button class="continue-btn" @click="closeExploration">继续探险</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'ExplorationDetail',
  setup() {
    const store = useStore()
    
    const currentExploration = computed(() => store.getters['game/currentExploration'])
    const isExploring = computed(() => currentExploration.value.isExploring)
    const currentLocation = computed(() => currentExploration.value.currentLocation)
    const explorationResult = computed(() => currentExploration.value.explorationResult)
    
    const locationImage = computed(() => {
      const images = {
        library: require('@/assets/images/scenes/library-interior.jpg'),
        cave: require('@/assets/images/scenes/cave-entrance.jpg'),
        temple: require('@/assets/images/scenes/temple-ruins.jpg'),
        mountain: require('@/assets/images/scenes/mountain-range.jpg')
      }
      return images[currentLocation.value] || ''
    })
    
    const locationTitle = computed(() => {
      const titles = {
        library: '古老图书馆',
        cave: '神秘洞穴',
        temple: '古老神庙',
        mountain: '迷雾山脉'
      }
      return titles[currentLocation.value] || currentLocation.value
    })
    
    const resultType = computed(() => {
      if (!explorationResult.value) return ''
      // 简单的判断成功/失败
      const successIndicators = ['成功', '找到', '恭喜', '解码成功']
      const isSuccess = successIndicators.some(indicator => 
        explorationResult.value.includes(indicator)
      )
      return isSuccess ? 'success' : 'failure'
    })
    
    const closeExploration = () => {
      store.dispatch('game/endExploration')
    }
    
    return {
      isExploring,
      currentLocation,
      explorationResult,
      locationImage,
      locationTitle,
      resultType,
      closeExploration
    }
  }
}
</script>

<style scoped>
.exploration-detail {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
}

.exploration-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

.exploration-content {
  position: relative;
  max-width: 800px;
  width: 100%;
  background: rgba(0, 0, 0, 0.9);
  border-radius: 15px;
  border: 3px solid #f39c12;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: rgba(231, 76, 60, 0.8);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  z-index: 10;
  display: flex;
  justify-content: center;
  align-items: center;
}

.close-btn:hover {
  background: rgba(231, 76, 60, 1);
  transform: scale(1.1);
}

.location-image {
  position: relative;
  width: 100%;
  height: 400px;
}

.scene-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.exploration-overlay-text {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px;
  text-align: center;
}

.exploring-message h3 {
  color: #f39c12;
  font-size: 2rem;
  margin-bottom: 15px;
}

.exploring-message p {
  color: #ecf0f1;
  font-size: 1.2rem;
}

.spinner {
  width: 60px;
  height: 60px;
  border: 5px solid rgba(243, 156, 18, 0.3);
  border-radius: 50%;
  border-top-color: #f39c12;
  animation: spin 1s ease-in-out infinite;
  margin-bottom: 20px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.result-message h3 {
  color: #f39c12;
  font-size: 2rem;
  margin-bottom: 20px;
}

.result-content {
  background: rgba(255, 255, 255, 0.1);
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 25px;
  max-width: 500px;
}

.result-content p {
  font-size: 1.2rem;
  line-height: 1.5;
}

.result-content.success {
  border-left: 5px solid #2ecc71;
}

.result-content.failure {
  border-left: 5px solid #e74c3c;
}

.continue-btn {
  padding: 12px 30px;
  background: linear-gradient(to right, #f39c12, #e74c3c);
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.continue-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 20px rgba(0, 0, 0, 0.3);
}
</style>