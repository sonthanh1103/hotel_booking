<template>
  <nav class="navbar">
    <div class="navbar-inner">
      <div class="navbar-brand">
        <router-link to="/bookings">飯店訂房管理系統</router-link>
      </div>
      <div class="navbar-menu" v-if="isLoggedIn">
        <span class="user-name">{{ userName }}</span>
        <button class="btn btn-danger btn-sm" @click="logout">登出</button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const isLoggedIn = computed(() => {
  return !!localStorage.getItem('token');
});

const userName = computed(() => {
  const user = localStorage.getItem('user');
  if (user) {
    return JSON.parse(user).name;
  }
  return '';
});

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  router.push('/login');
}
</script>

<style scoped>
.navbar {
  background-color: #2c3e50;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.navbar-inner {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 56px;
}

.navbar-brand a {
  color: white;
  text-decoration: none;
  font-size: 18px;
  font-weight: bold;
}

.navbar-menu {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-name {
  color: #ecf0f1;
  font-size: 14px;
}

.btn-sm {
  padding: 6px 14px;
  font-size: 13px;
}
</style>
