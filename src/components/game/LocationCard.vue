<template>
  <div 
    class="location-card" 
    :class="{ disabled: !unlocked || location.disabled }"
    @click="handleClick"
    :style="{ backgroundImage: `url(${locationImage})` }"
  >
    <div class="location-overlay">
      <div class="location-icon">{{ location.icon }}</div>
      <div class="location-name">{{ location.title }}</div>
      <div class="location-description">{{ location.description }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LocationCard',
  props: {
    location: {
      type: Object,
      required: true
    },
    unlocked: {
      type: Boolean,
      default: false
    }
  },
  emits: ['explore'],
computed: {
  locationImage() {
    const basePath = process.env.NODE_ENV === 'production' 
      ? '/treasure-hunt-vue/images/'
      : '/images/'
    
    const images = {
      library: `${basePath}scenes/library-interior.jpg`,
      cave: `${basePath}scenes/cave-entrance.jpg`,
      temple: `${basePath}scenes/temple-ruins.jpg`,
      mountain: `${basePath}scenes/mountain-range.jpg`
    }
    return images[this.location.name] || ''
  }
},
  methods: {
    handleClick() {
      if (this.unlocked && !this.location.disabled) {
        this.$emit('explore', this.location.name)
      }
    }
  }
}
</script>

<style scoped>
.location-card {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
  padding: 15px;
  text-align: center;
  background-size: cover;
  background-position: center;
  position: relative;
  overflow: hidden;
  min-height: 120px;
}

.location-card:hover {
  transform: translateY(-5px);
  border-color: #f39c12;
  box-shadow: 0 5px 15px rgba(243, 156, 18, 0.4);
}

.location-card.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.location-card.disabled:hover {
  transform: none;
  border-color: transparent;
  box-shadow: none;
}

.location-overlay {
  background: rgba(0, 0, 0, 0.7);
  padding: 15px;
  border-radius: 8px;
  width: 100%;
}

.location-icon {
  font-size: 2.5rem;
  margin-bottom: 8px;
}

.location-name {
  font-size: 1.1rem;
  font-weight: bold;
}

.location-description {
  font-size: 0.8rem;
  margin-top: 5px;
  opacity: 0.9;
}
</style>