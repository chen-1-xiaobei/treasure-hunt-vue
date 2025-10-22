<template>
  <div class="user-profile">
    <div class="card">
      <h3 class="card-title">当前用户信息</h3>
      <div class="user-info">
        <p><strong>用户名:</strong> {{ user.username }}</p>
        <p><strong>积分:</strong> {{ user.score }}</p>
        <p><strong>进度:</strong> {{ user.progress }}%</p>
        <p><strong>注册日期:</strong> {{ formatDate(user.joinDate) }}</p>
      </div>
      <button class="btn" @click="$emit('logout')" style="margin-top: 15px;">
        退出登录
      </button>
    </div>

    <div class="card" v-if="users.length > 1">
      <h3 class="card-title">用户列表</h3>
      <table class="table">
        <thead>
          <tr>
            <th>用户名</th>
            <th>积分</th>
            <th>进度</th>
            <th>注册日期</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="userItem in users" :key="userItem.id">
            <td>{{ userItem.username }}</td>
            <td>{{ userItem.score }}</td>
            <td>{{ userItem.progress }}%</td>
            <td>{{ formatDate(userItem.joinDate) }}</td>
            <td>
              <button 
                v-if="userItem.id !== user.id"
                class="btn delete-btn" 
                @click="$emit('delete-user', userItem.id)"
              >
                删除
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserProfile',
  props: {
    user: {
      type: Object,
      required: true
    },
    users: {
      type: Array,
      default: () => []
    }
  },
  emits: ['logout', 'delete-user'],
  methods: {
    formatDate(dateString) {
      return new Date(dateString).toLocaleDateString('zh-CN')
    }
  }
}
</script>

<style scoped>
.user-profile {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.card {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 20px;
}

.card-title {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #f39c12;
}

.user-info {
  margin-bottom: 15px;
}

.user-info p {
  margin-bottom: 8px;
  font-size: 1.1rem;
}

.table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.table th, .table td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.table th {
  background-color: rgba(243, 156, 18, 0.3);
  font-weight: bold;
}

.table tr:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.btn {
  padding: 12px 25px;
  background: linear-gradient(to right, #f39c12, #e74c3c);
  border: none;
  border-radius: 50px;
  color: white;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 7px 20px rgba(0, 0, 0, 0.3);
}

.delete-btn {
  padding: 8px 16px;
  font-size: 0.9rem;
  background: linear-gradient(to right, #e74c3c, #c0392b);
}
</style>