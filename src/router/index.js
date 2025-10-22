// src/router/index.js
import { createRouter, createWebHashHistory } from 'vue-router'
import GameView from '../views/GameView.vue'
import UserView from '../views/UserView.vue'
import RankingView from '../views/RankingView.vue'

const routes = [
  {
    path: '/',
    name: 'Game',
    component: GameView
  },
  {
    path: '/user',
    name: 'User',
    component: UserView
  },
  {
    path: '/ranking',
    name: 'Ranking',
    component: RankingView
  }
]

const router = createRouter({
  history: createWebHashHistory(), // 改为 Hash 模式
  routes
})

export default router