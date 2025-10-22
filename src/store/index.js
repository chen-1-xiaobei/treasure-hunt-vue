import { createStore } from 'vuex'
import game from './modules/game'
import user from './modules/user'
import music from './modules/music'

export default createStore({
  modules: {
    game,
    user,
    music
  }
})