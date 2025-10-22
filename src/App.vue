<template>
  <div id="app">
    <AppHeader />
    <Navigation />
    <main class="container">
      <router-view />
    </main>
    <MusicControls />
  </div>
</template>

<script>
import AppHeader from './components/ui/AppHeader.vue'
import Navigation from './components/ui/Navigation.vue'
import MusicControls from './components/ui/MusicControls.vue'

export default {
  name: 'App',
  components: {
    AppHeader,
    Navigation,
    MusicControls
  },
  mounted() {
    this.$store.dispatch('user/loadUsers')
    this.$store.dispatch('game/loadGameState')
  }
}
</script>

<style>
/* 全局样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
  background: linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d);
  color: #fff;
  min-height: 100vh;
  padding: 20px;
}

#app {
  max-width: 1200px;
  margin: 0 auto;
}

.container {
  background-color: rgba(0, 0, 0, 0.7);
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  margin-top: 20px;
}
</style>