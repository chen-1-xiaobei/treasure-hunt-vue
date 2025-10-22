// src/store/modules/music.js
import { audioService } from '../../services/audio'

const state = {
  enabled: true,
  currentTrack: 'background'
}

const mutations = {
  SET_MUSIC_ENABLED(state, enabled) {
    state.enabled = enabled
  },
  SET_CURRENT_TRACK(state, track) {
    state.currentTrack = track
  }
}

const actions = {
  toggleMusic({ commit, state }) {
    const enabled = !state.enabled
    commit('SET_MUSIC_ENABLED', enabled)
    
    if (enabled) {
      audioService.play(state.currentTrack)
    } else {
      audioService.stopAll()
    }
  },
  
  changeTrack({ commit, state }, track) {
    commit('SET_CURRENT_TRACK', track)
    if (state.enabled) {
      audioService.play(track)
    }
  },
  
  nextTrack({ commit, state, dispatch }) {
    const tracks = ['background', 'library', 'cave', 'temple', 'mountain']
    const currentIndex = tracks.indexOf(state.currentTrack)
    const nextIndex = (currentIndex + 1) % tracks.length
    dispatch('changeTrack', tracks[nextIndex])
  },
  
  previousTrack({ commit, state, dispatch }) {
    const tracks = ['background', 'library', 'cave', 'temple', 'mountain']
    const currentIndex = tracks.indexOf(state.currentTrack)
    const prevIndex = (currentIndex - 1 + tracks.length) % tracks.length
    dispatch('changeTrack', tracks[prevIndex])
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}