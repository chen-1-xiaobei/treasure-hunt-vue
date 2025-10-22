<template>
  <nav class="navigation">
    <router-link 
      to="/" 
      class="nav-btn"
      :class="{ active: $route.name === 'Game' }"
    >
      探险地图
    </router-link>
    <router-link 
      to="/user" 
      class="nav-btn"
      :class="{ active: $route.name === 'User' }"
    >
      用户管理
    </router-link>
    <router-link 
      to="/ranking" 
      class="nav-btn"
      :class="{ active: $route.name === 'Ranking' }"
    >
      排行榜
    </router-link>
  </nav>
</template>

<script>
export default {
  name: 'Navigation'
}
</script>

<style scoped>
.navigation {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 20px;
}

.nav-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid #f39c12;
  border-radius: 5px;
  color: white;
  text-decoration: none;
  transition: all 0.3s;
}

.nav-btn:hover, .nav-btn.active {
  background: rgba(243, 156, 18, 0.3);
  transform: translateY(-2px);
}
</style>