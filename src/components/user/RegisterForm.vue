<template>
  <div class="register-form card">
    <h3 class="card-title">用户注册</h3>
    <div class="form-group">
      <label class="form-label">用户名</label>
      <input 
        type="text" 
        class="form-input" 
        v-model="formData.username"
        placeholder="请输入用户名"
        @keyup.enter="handleRegister"
      >
    </div>
    <div class="form-group">
      <label class="form-label">密码</label>
      <input 
        type="password" 
        class="form-input" 
        v-model="formData.password"
        placeholder="请输入密码"
        @keyup.enter="handleRegister"
      >
    </div>
    <div class="form-group">
      <label class="form-label">确认密码</label>
      <input 
        type="password" 
        class="form-input" 
        v-model="formData.confirmPassword"
        placeholder="请再次输入密码"
        @keyup.enter="handleRegister"
      >
    </div>
    <button class="btn" @click="handleRegister" :disabled="!isFormValid">
      注册
    </button>
  </div>
</template>

<script>
import { reactive, computed } from 'vue'

export default {
  name: 'RegisterForm',
  emits: ['register'],
  setup(props, { emit }) {
    const formData = reactive({
      username: '',
      password: '',
      confirmPassword: ''
    })

    const isFormValid = computed(() => {
      return formData.username.trim() && 
             formData.password.trim() && 
             formData.confirmPassword.trim()
    })

    const handleRegister = () => {
      if (!isFormValid.value) {
        alert('请填写所有字段')
        return
      }

      if (formData.password !== formData.confirmPassword) {
        alert('两次输入的密码不一致')
        return
      }

      emit('register', {
        username: formData.username.trim(),
        password: formData.password.trim()
      })

      // 清空表单
      formData.username = ''
      formData.password = ''
      formData.confirmPassword = ''
    }

    return {
      formData,
      isFormValid,
      handleRegister
    }
  }
}
</script>

<style scoped>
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

.form-group {
  margin-bottom: 15px;
}

.form-label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.form-input {
  width: 100%;
  padding: 10px;
  border-radius: 5px;
  border: 1px solid #f39c12;
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.form-input:focus {
  outline: none;
  border-color: #e74c3c;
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
  width: 100%;
}

.btn:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 7px 20px rgba(0, 0, 0, 0.3);
}

.btn:disabled {
  background: linear-gradient(to right, #7f8c8d, #95a5a6);
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}
</style>