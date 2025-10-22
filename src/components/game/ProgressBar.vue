<template>
  <div class="progress-container">
    <div class="progress-bar">
      <div class="progress" :style="{ width: progress + '%' }"></div>
    </div>
    <div style="text-align: center; margin-top: 5px;">
      寻宝进度: {{ progress }}%
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProgressBar',
  props: {
    progress: {
      type: Number,
      default: 0,
      validator: value => value >= 0 && value <= 100
    }
  }
}
</script>

<style scoped>
.progress-container {
  margin: 20px 0;
}

.progress-bar {
  height: 10px;
  background-color: #34495e;
  border-radius: 5px;
  overflow: hidden;
}

.progress {
  height: 100%;
  background: linear-gradient(to right, #f39c12, #e74c3c);
  transition: width 1s;
}
</style>