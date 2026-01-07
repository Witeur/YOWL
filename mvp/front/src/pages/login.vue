<template>
  <div class="page"
  :style="{ backgroundImage: `url(${background})` }">
    <div class="box">
    <h2>Login (Clock - In)</h2>

    <form @submit.prevent="handleLogin">
      <input
        type="email"
        placeholder="Email"
        v-model="email"
        required
      />

      <input
        type="password"
        placeholder="Password"
        v-model="password"
        required
      />

      <button type="submit" :disabled="loading">
        {{ loading ? 'Logging in...' : 'Login' }}
      </button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script>
import '../pages/styles/main.css'
import bg from '../assets/photo-background.png'

export default {
  name: 'Login',

  data() {
    return {
      email: '',
      password: '',
      error: '',
      loading: false,
      background: bg
    }
  },

  methods: {
    async handleLogin() {
      this.error = ''
      this.loading = true

      try {
        const response = await fetch('https://api.example.com/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: this.email,
            password: this.password
          })
        })

        const data = await response.json()

        if (!response.ok) {
          this.error = data.message || 'Login failed'
          return
        }

        // Store authentication token (JWT)
        localStorage.setItem('token', data.token)

        // Redirect or update state here
        alert('Login successful')

      } catch (err) {
        this.error = 'Unable to connect to server'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>

.page {
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.box{
     width: 100%;
  max-width: 600px;

  background: white;
  border-radius: 12px;
  padding: 20px;

  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  border-left: 6px solid #FFDE21;

  display: flex;
  flex-direction: column;
  gap: 12px;
}

input {
  display: block;
  width: 95%;
  margin-bottom: 10px;
  padding: 8px;
  font-family: 'Rajdhani ';

}

button {
  width: 100%;
  padding: 8px;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: red;
  margin-top: 10px;
}
</style>

