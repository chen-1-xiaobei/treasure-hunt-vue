<template>
  <header class="header">
    <h1>🏴‍☠️ Vue寻宝探险游戏 🗺️</h1>
    <div v-if="currentUser" class="user-info">
      欢迎, {{ currentUser.username }}! 积分: {{ currentUser.score }}
    </div>
  </header>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'AppHeader',
  setup() {
    const store = useStore()
    const currentUser = computed(() => store.getters['user/currentUser'])
    
    return {
      currentUser
    }
  }
}
</script>

<style scoped>
.header {
  text-align: center;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 2.5rem;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
  background: linear-gradient(to right, #f8ff00, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 10px;
}

.user-info {
  font-size: 1.2rem;
  color: #f39c12;
}
</style>