<template>
  <div class="user-view">
    <UserManagement />
  </div>
</template>

<script>
import UserManagement from '../components/user/UserManagement.vue'

export default {
  name: 'UserView',
  components: {
    UserManagement
  }
}
</script>