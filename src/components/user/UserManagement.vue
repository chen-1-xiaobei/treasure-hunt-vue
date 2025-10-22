<template>
  <div class="user-management">
    <h2>用户管理</h2>
    
    <div v-if="!currentUser">
      <div class="tab-navigation">
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'login' }"
          @click="activeTab = 'login'"
        >
          登录
        </button>
        <button 
          class="tab-btn" 
          :class="{ active: activeTab === 'register' }"
          @click="activeTab = 'register'"
        >
          注册
        </button>
      </div>
      
      <LoginForm v-if="activeTab === 'login'" @login="handleLogin" />
      <RegisterForm v-if="activeTab === 'register'" @register="handleRegister" />
    </div>
    
    <UserProfile 
      v-else 
      :user="currentUser" 
      :users="allUsers"
      @logout="handleLogout"
      @delete-user="handleDeleteUser"
    />
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import LoginForm from './LoginForm.vue'
import RegisterForm from './RegisterForm.vue'
import UserProfile from './UserProfile.vue'

export default {
  name: 'UserManagement',
  components: {
    LoginForm,
    RegisterForm,
    UserProfile
  },
  setup() {
    const store = useStore()
    const activeTab = ref('login')
    
    const currentUser = computed(() => store.getters['user/currentUser'])
    const allUsers = computed(() => store.getters['user/allUsers'])
    
    const handleLogin = (credentials) => {
      const success = store.dispatch('user/login', credentials)
      if (!success) {
        alert('用户名或密码错误')
      }
    }
    
    const handleRegister = (userData) => {
      const success = store.dispatch('user/register', userData)
      if (!success) {
        alert('用户名已存在')
      }
    }
    
    const handleLogout = () => {
      store.dispatch('user/logout')
    }
    
    const handleDeleteUser = (userId) => {
      if (confirm('确定要删除这个用户吗？')) {
        store.dispatch('user/deleteUser', userId)
      }
    }
    
    return {
      activeTab,
      currentUser,
      allUsers,
      handleLogin,
      handleRegister,
      handleLogout,
      handleDeleteUser
    }
  }
}
</script>

<style scoped>
.tab-navigation {
  display: flex;
  margin-bottom: 20px;
}

.tab-btn {
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid #f39c12;
  border-radius: 5px 5px 0 0;
  color: white;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-btn.active {
  background: rgba(243, 156, 18, 0.3);
}
</style>