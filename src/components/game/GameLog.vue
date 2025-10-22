<template>
  <div class="log-container">
    <div 
      v-for="(log, index) in logs" 
      :key="index" 
      class="log-entry" 
      :class="log.type"
    >
      {{ log.message }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'GameLog',
  props: {
    logs: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style scoped>
.log-container {
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 10px;
  padding: 15px;
  height: 200px;
  overflow-y: auto;
  margin-top: 20px;
  border: 1px solid #f39c12;
}

.log-entry {
  margin-bottom: 10px;
  padding: 8px;
  border-radius: 5px;
  animation: fadeIn 0.5s;
}

.success {
  background-color: rgba(46, 204, 113, 0.2);
  border-left: 4px solid #2ecc71;
}

.warning {
  background-color: rgba(243, 156, 18, 0.2);
  border-left: 4px solid #f39c12;
}

.danger {
  background-color: rgba(231, 76, 60, 0.2);
  border-left: 4px solid #e74c3c;
}

.info {
  background-color: rgba(52, 152, 219, 0.2);
  border-left: 4px solid #3498db;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>