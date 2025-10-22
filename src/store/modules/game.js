import { TREASURE_MAP_API } from '../../services/api'

// 创建初始游戏状态
const createInitialGameState = () => ({
  progress: 0,
  locations: {
    library: { explored: false, actions: {} },
    cave: { explored: false, actions: {} },
    temple: { explored: false, actions: {} },
    mountain: { explored: false, actions: {} }
  },
  logs: [],
  // 新增：当前探索状态
  currentExploration: {
    isExploring: false,
    currentLocation: null,
    explorationResult: null
  }
})

const state = {
  // 不再使用全局游戏状态，而是从当前用户加载
}

const getters = {
  // 从当前用户获取游戏进度
  gameProgress: (state, getters, rootState, rootGetters) => {
    const userGameState = rootGetters['user/currentUserGameState']
    return userGameState ? userGameState.progress : 0
  },
  
  exploredLocations: (state, getters, rootState, rootGetters) => {
    const userGameState = rootGetters['user/currentUserGameState']
    if (!userGameState) return []
    return Object.keys(userGameState.locations).filter(loc => userGameState.locations[loc].explored)
  },
  
  isLocationUnlocked: (state, getters, rootState, rootGetters) => (location) => {
    const userGameState = rootGetters['user/currentUserGameState']
    if (!userGameState) return false
    
    switch(location) {
      case 'library': return true
      case 'cave': return userGameState.locations.library.explored
      case 'temple': return userGameState.locations.cave.explored
      case 'mountain': return userGameState.locations.temple.explored
      default: return false
    }
  },
  
  gameLogs: (state, getters, rootState, rootGetters) => {
    const userGameState = rootGetters['user/currentUserGameState']
    return userGameState ? userGameState.logs : []
  },
  
  // 获取完整的用户游戏状态
  currentUserGameState: (state, getters, rootState, rootGetters) => {
    return rootGetters['user/currentUserGameState']
  },
  
  // 新增：获取当前探索状态
  currentExploration: (state, getters, rootState, rootGetters) => {
    const userGameState = rootGetters['user/currentUserGameState']
    return userGameState ? userGameState.currentExploration : {
      isExploring: false,
      currentLocation: null,
      explorationResult: null
    }
  }
}

const mutations = {
  // 这些mutation现在直接操作用户的游戏状态
  SET_PROGRESS(state, { progress, userId }) {
    // 这个mutation现在不直接修改state，而是通过action更新用户数据
  },
  
  MARK_LOCATION_EXPLORED(state, { location, userId }) {
    // 这个mutation现在不直接修改state，而是通过action更新用户数据
  },
  
  ADD_LOG(state, { log, userId }) {
    // 这个mutation现在不直接修改state，而是通过action更新用户数据
  },
  
  LOAD_GAME_STATE(state, savedState) {
    // 不再需要，状态从用户数据加载
  },
  
  // 新增：设置探索状态
  SET_EXPLORATION_STATE(state, { explorationState, userId }) {
    // 这个mutation现在不直接修改state，而是通过action更新用户数据
  }
}

const actions = {
  updateProgress({ commit, dispatch, rootState, rootGetters }, progress) {
    const currentUser = rootState.user.currentUser
    if (!currentUser) return
    
    // 获取当前用户的游戏状态
    const userGameState = rootGetters['user/currentUserGameState']
    if (!userGameState) return
    
    // 更新游戏状态
    const updatedGameState = {
      ...userGameState,
      progress: Math.min(progress, 100)
    }
    
    // 保存到用户数据
    dispatch('user/updateUserGameState', {
      userId: currentUser.id,
      gameState: updatedGameState
    }, { root: true })
    
    // 同时更新用户进度（用于排行榜）
    dispatch('user/updateUserProgress', {
      userId: currentUser.id,
      progress: Math.min(progress, 100)
    }, { root: true })
  },
  
  // 新增：设置探索状态
  setExplorationState({ commit, dispatch, rootState }, explorationState) {
    const currentUser = rootState.user.currentUser
    if (!currentUser) return
    
    // 获取当前用户的游戏状态
    const userGameState = rootState.user.currentUser?.gameState
    if (!userGameState) return
    
    // 更新探索状态
    const updatedGameState = {
      ...userGameState,
      currentExploration: explorationState
    }
    
    // 保存到用户数据
    dispatch('user/updateUserGameState', {
      userId: currentUser.id,
      gameState: updatedGameState
    }, { root: true })
  },
  
  exploreLocation({ commit, dispatch, getters, rootState, rootGetters }, location) {
    const currentUser = rootState.user.currentUser
    if (!currentUser) return
    
    if (!getters.isLocationUnlocked(location)) return
    
    // 获取当前用户的游戏状态
    const userGameState = rootGetters['user/currentUserGameState']
    if (!userGameState) return
    
    // 开始探索 - 设置探索状态
    dispatch('setExplorationState', {
      isExploring: true,
      currentLocation: location,
      explorationResult: null
    })
    
    // 切换BGM
    dispatch('music/changeTrack', location, { root: true })
    
    // 添加日志
    const newLogs = [...userGameState.logs, { message: `开始探索${location}...`, type: 'info' }]
    
    dispatch('user/updateUserGameState', {
      userId: currentUser.id,
      gameState: {
        ...userGameState,
        logs: newLogs,
        currentExploration: {
          isExploring: true,
          currentLocation: location,
          explorationResult: null
        }
      }
    }, { root: true })
    
    // 使用导入的 TREASURE_MAP_API
    return TREASURE_MAP_API.explore(location)
      .then(result => {
        // 探索成功，更新状态
        const updatedLocations = {
          ...userGameState.locations,
          [location]: { explored: true, actions: {} }
        }
        
        const successLogs = [...newLogs, { message: result, type: 'success' }]
        
        // 根据探索的地点增加进度
        const progressIncrease = 25
        const newProgress = userGameState.progress + progressIncrease
        
        // 更新探索状态为完成
        dispatch('setExplorationState', {
          isExploring: false,
          currentLocation: location,
          explorationResult: result
        })
        
        dispatch('user/updateUserGameState', {
          userId: currentUser.id,
          gameState: {
            ...userGameState,
            progress: newProgress,
            locations: updatedLocations,
            logs: successLogs,
            currentExploration: {
              isExploring: false,
              currentLocation: location,
              explorationResult: result
            }
          }
        }, { root: true })
        
        // 同时更新用户进度（用于排行榜）
        dispatch('user/updateUserProgress', {
          userId: currentUser.id,
          progress: newProgress
        }, { root: true })
        
        return result
      })
      .catch(error => {
        // 探索失败，只记录日志
        const errorLogs = [...newLogs, { message: `探索失败: ${error}`, type: 'danger' }]
        
        // 更新探索状态为失败
        dispatch('setExplorationState', {
          isExploring: false,
          currentLocation: location,
          explorationResult: error
        })
        
        dispatch('user/updateUserGameState', {
          userId: currentUser.id,
          gameState: {
            ...userGameState,
            logs: errorLogs,
            currentExploration: {
              isExploring: false,
              currentLocation: location,
              explorationResult: error
            }
          }
        }, { root: true })
        
        throw error
      })
  },
  
  // 新增：结束探索
  endExploration({ dispatch, rootState }) {
    const currentUser = rootState.user.currentUser
    if (!currentUser) return
    
    // 重置探索状态
    dispatch('setExplorationState', {
      isExploring: false,
      currentLocation: null,
      explorationResult: null
    })
    
    // 切换回主背景音乐
    dispatch('music/changeTrack', 'background', { root: true })
  },
  
  // 不再需要全局保存游戏状态
  saveGameState() {
    // 状态现在保存在用户数据中
  },
  
  loadGameState({ commit, rootState }) {
    // 状态现在从用户数据中加载
    // 当用户登录时，会自动加载其游戏状态
  },
  
  // 新增：重置用户游戏状态
  resetGameState({ dispatch, rootState }) {
    const currentUser = rootState.user.currentUser
    if (!currentUser) return
    
    const initialGameState = createInitialGameState()
    
    dispatch('user/updateUserGameState', {
      userId: currentUser.id,
      gameState: initialGameState
    }, { root: true })
    
    dispatch('user/updateUserProgress', {
      userId: currentUser.id,
      progress: 0
    }, { root: true })
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}