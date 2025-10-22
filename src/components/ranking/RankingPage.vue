<template>
  <div class="ranking-page">
    <h2>排行榜</h2>
    
    <div v-if="ranking.length === 0" class="card">
      <p>暂无用户数据</p>
    </div>
    
    <div v-else>
      <div class="card">
        <h3 class="card-title">TOP 10 玩家</h3>
        <div class="ranking-list">
          <div 
            v-for="(user, index) in ranking" 
            :key="user.id" 
            class="ranking-item"
            :style="{ background: user.id === currentUser?.id ? 'rgba(243, 156, 18, 0.3)' : '' }"
          >
            <div class="ranking-position">#{{ index + 1 }}</div>
            <div class="ranking-user">
              <div>{{ user.username }}</div>
              <div class="user-details">
                进度: {{ user.progress }}% | 注册: {{ formatDate(user.joinDate) }}
              </div>
            </div>
            <div class="ranking-score">{{ user.score }} 分</div>
          </div>
        </div>
      </div>
      
      <div v-if="currentUserRank && currentUserRank > 10" class="card">
        <h3 class="card-title">我的排名</h3>
        <div class="ranking-item" style="background: rgba(243, 156, 18, 0.3);">
          <div class="ranking-position">#{{ currentUserRank }}</div>
          <div class="ranking-user">
            <div>{{ currentUser.username }}</div>
            <div class="user-details">
              进度: {{ currentUser.progress }}% | 注册: {{ formatDate(currentUser.joinDate) }}
            </div>
          </div>
          <div class="ranking-score">{{ currentUser.score }} 分</div>
        </div>
      </div>
      
      <div v-else-if="currentUser" class="card">
        <h3 class="card-title">我的排名</h3>
        <p>您尚未进入前十名，继续努力！</p>
      </div>
      
      <div v-else class="card">
        <p>请登录后查看您的排名</p>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  name: 'RankingPage',
  setup() {
    const store = useStore()
    
    const currentUser = computed(() => store.getters['user/currentUser'])
    const ranking = computed(() => store.getters['user/ranking'])
    const currentUserRank = computed(() => store.getters['user/currentUserRank'])
    
    const formatDate = (dateString) => {
      return new Date(dateString).toLocaleDateString('zh-CN')
    }
    
    return {
      currentUser,
      ranking,
      currentUserRank,
      formatDate
    }
  }
}
</script>

<style scoped>
.card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
}

.card-title {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #f39c12;
}

.ranking-item {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  margin-bottom: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.ranking-position {
  font-size: 1.5rem;
  font-weight: bold;
  color: #f39c12;
}

.ranking-user {
  flex-grow: 1;
  margin-left: 15px;
}

.user-details {
  font-size: 0.9rem;
  opacity: 0.7;
}

.ranking-score {
  font-weight: bold;
  font-size: 1.2rem;
}
</style>