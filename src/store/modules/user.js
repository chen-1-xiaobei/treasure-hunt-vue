const state = {
  users: [],
  currentUser: null
}

const getters = {
  currentUser: state => state.currentUser,
  allUsers: state => state.users,
  ranking: state => [...state.users].sort((a, b) => b.score - a.score).slice(0, 10),
  currentUserRank: (state, getters) => {
    if (!state.currentUser) return null
    const sortedUsers = [...state.users].sort((a, b) => b.score - a.score)
    const rank = sortedUsers.findIndex(user => user.id === state.currentUser.id) + 1
    return rank > 10 ? rank : null
  },
  // 新增：获取当前用户的游戏进度
  currentUserGameState: (state) => {
    if (!state.currentUser) return null
    return state.currentUser.gameState || {
      progress: 0,
      locations: {
        library: { explored: false, actions: {} },
        cave: { explored: false, actions: {} },
        temple: { explored: false, actions: {} },
        mountain: { explored: false, actions: {} }
      },
      logs: []
    }
  }
}

const mutations = {
  SET_USERS(state, users) {
    state.users = users
  },
  SET_CURRENT_USER(state, user) {
    state.currentUser = user
  },
  ADD_USER(state, user) {
    state.users.push(user)
  },
  REMOVE_USER(state, userId) {
    state.users = state.users.filter(u => u.id !== userId)
  },
  UPDATE_USER_SCORE(state, { userId, score }) {
    const user = state.users.find(u => u.id === userId)
    if (user && score > user.score) {
      user.score = score
    }
  },
  UPDATE_USER_PROGRESS(state, { userId, progress }) {
    const user = state.users.find(u => u.id === userId)
    if (user) {
      user.progress = progress
    }
  },
  // 新增：更新用户游戏状态
  UPDATE_USER_GAME_STATE(state, { userId, gameState }) {
    const user = state.users.find(u => u.id === userId)
    if (user) {
      user.gameState = gameState
    }
  }
}

const actions = {
  loadUsers({ commit }) {
    const savedUsers = localStorage.getItem('treasureGameUsers')
    if (savedUsers) {
      commit('SET_USERS', JSON.parse(savedUsers))
    }
  },
  
  saveUsers({ state }) {
    localStorage.setItem('treasureGameUsers', JSON.stringify(state.users))
  },
  
  login({ commit, state }, { username, password }) {
    const user = state.users.find(u => u.username === username && u.password === password)
    if (user) {
      commit('SET_CURRENT_USER', user)
      return true
    }
    return false
  },
  
  register({ commit, state, dispatch }, { username, password }) {
    if (state.users.find(u => u.username === username)) {
      return false // 用户名已存在
    }
    
    const newUser = {
      id: Date.now().toString(),
      username,
      password,
      score: 0,
      progress: 0,
      joinDate: new Date().toISOString(),
      // 新增：为每个用户创建独立的游戏状态
      gameState: {
        progress: 0,
        locations: {
          library: { explored: false, actions: {} },
          cave: { explored: false, actions: {} },
          temple: { explored: false, actions: {} },
          mountain: { explored: false, actions: {} }
        },
        logs: []
      }
    }
    
    commit('ADD_USER', newUser)
    commit('SET_CURRENT_USER', newUser)
    dispatch('saveUsers')
    return true
  },
  
  logout({ commit }) {
    commit('SET_CURRENT_USER', null)
  },
  
  deleteUser({ commit, state, dispatch }, userId) {
    commit('REMOVE_USER', userId)
    if (state.currentUser && state.currentUser.id === userId) {
      commit('SET_CURRENT_USER', null)
    }
    dispatch('saveUsers')
  },
  
  updateUserScore({ commit, state, dispatch }, { userId, score }) {
    commit('UPDATE_USER_SCORE', { userId, score })
    dispatch('saveUsers')
  },
  
  updateUserProgress({ commit, dispatch }, { userId, progress }) {
    commit('UPDATE_USER_PROGRESS', { userId, progress })
    // 进度转换为分数（进度*10）
    dispatch('updateUserScore', { userId, score: progress * 10 })
  },
  
  // 新增：更新用户游戏状态
  updateUserGameState({ commit, state, dispatch }, { userId, gameState }) {
    commit('UPDATE_USER_GAME_STATE', { userId, gameState })
    dispatch('saveUsers')
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}