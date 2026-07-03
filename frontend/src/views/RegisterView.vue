<template>
  <div class="auth-page">
    <div class="card auth-card">
      <h2>註冊新帳號</h2>
      <div v-if="errorMsg" class="alert alert-error">{{ errorMsg }}</div>
      <div v-if="successMsg" class="alert alert-success">{{ successMsg }}</div>

      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="name">姓名</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            placeholder="請輸入姓名"
            required
          />
        </div>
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
            placeholder="請輸入密碼（至少 6 碼）"
            minlength="6"
            required
          />
        </div>
        <div class="form-group">
          <label for="confirmPassword">確認密碼</label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            placeholder="請再次輸入密碼"
            required
          />
        </div>
        <button type="submit" class="btn btn-primary btn-block" :disabled="loading">
          {{ loading ? '註冊中...' : '註冊' }}
        </button>
      </form>

      <p class="auth-link">
        已有帳號？
        <router-link to="/login">前往登入</router-link>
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
const successMsg = ref('');

const form = reactive({
  name: '',
  username: '',
  password: '',
  confirmPassword: '',
});

async function handleRegister() {
  errorMsg.value = '';
  successMsg.value = '';

  if (form.password !== form.confirmPassword) {
    errorMsg.value = '兩次密碼輸入不一致';
    return;
  }

  loading.value = true;

  try {
    await api.post('/auth/register', {
      name: form.name,
      username: form.username,
      password: form.password,
    });

    successMsg.value = '註冊成功！即將跳轉至登入頁面...';
    setTimeout(() => {
      router.push('/login');
    }, 1500);
  } catch (err) {
    errorMsg.value = err.response?.data?.message || '註冊失敗，請稍後再試';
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
