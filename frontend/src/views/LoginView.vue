<template>
  <div class="auth-page">
    <div class="card auth-card">
      <h2>登入</h2>
      <div v-if="errorMsg" class="alert alert-error">{{ errorMsg }}</div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="username">帳號</label>
          <input
            id="username"
            v-model="form.username"
            type="text"
            placeholder="請輸入帳號"
            required
          />
        </div>
        <div class="form-group">
          <label for="password">密碼</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="請輸入密碼"
            required
          />
        </div>
        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          {{ loading ? '登入中...' : '登入' }}
        </button>
      </form>

      <p class="auth-link">
        還沒有帳號？
        <router-link to="/register">前往註冊</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import api from '../api';

const router = useRouter();
const loading = ref(false);
const errorMsg = ref('');

const form = reactive({
  username: '',
  password: '',
});

async function handleLogin() {
  errorMsg.value = '';
  loading.value = true;

  try {
    const { data } = await api.post('/auth/login', {
      username: form.username,
      password: form.password,
    });

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    router.push('/bookings');
  } catch (err) {
    errorMsg.value = err.response?.data?.message || '登入失敗，請稍後再試';
  } finally {
    loading.value = false;
  }
}
</script>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  margin-top: 60px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
}

.auth-card h2 {
  text-align: center;
  margin-bottom: 24px;
  color: #2c3e50;
}

.btn-block {
  width: 100%;
  padding: 12px;
  font-size: 16px;
}

.auth-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}

.auth-link a {
  color: #4a90d9;
  text-decoration: none;
}

.auth-link a:hover {
  text-decoration: underline;
}
</style>
