<template>
  <div class="page"
  :style="{ backgroundImage: `url(${background})` }">
    <h2>Login</h2>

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
</template>

<script>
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

<style>
html, body, #app {
  height: 100%;
  margin: 0;
}

.page {
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

input {
  display: block;
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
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

