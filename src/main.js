import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// 确保音频服务在应用启动时初始化
import { audioService } from './services/audio'

const app = createApp(App)

app.use(store)
app.use(router)

app.mount('#app')