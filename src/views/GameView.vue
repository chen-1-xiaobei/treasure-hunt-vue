<template>
  <div class="game-view">
    <PanoramaMap />
    <TreasureFound v-if="gameProgress >= 100" />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'
import PanoramaMap from '../components/game/PanoramaMap.vue'
import TreasureFound from '../components/ui/TreasureFound.vue'

export default {
  name: 'GameView',
  components: {
    PanoramaMap,
    TreasureFound
  },
  setup() {
    const store = useStore()
    
    const gameProgress = computed(() => store.getters['game/gameProgress'])
    
    return {
      gameProgress
    }
  }
}
</script>