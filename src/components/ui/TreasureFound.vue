<template>
  <div class="treasure-found">
    🎉 恭喜！你找到了传说中的宝藏！ 🎉
  </div>
</template>

<script>
export default {
  name: 'TreasureFound'
}
</script>

<style scoped>
.treasure-found {
  text-align: center;
  font-size: 2rem;
  margin-top: 20px;
  animation: pulse 2s infinite;
  color: #f39c12;
  text-shadow: 0 2px 10px rgba(243, 156, 18, 0.5);
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}
</style>