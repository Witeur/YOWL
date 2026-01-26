<template>
  <div class="page"
  :style="{ backgroundImage: `url(${background})` }">
    <header class="header">
      <router-link to="/" class="logo-link">
        <img :src='lg' alt='Logo' class='logo'/>
      </router-link>
      <span>Quest Network</span>
      <router-link to="/register" class="logo-link">
        <span>Register</span>
      </router-link>
      <router-link to="/login" class="logo-link">
        <span>Login</span>
      </router-link>
    </header>

    <div class="box">
      <h1>All Achievements</h1>
    <div
  v-for="achievement in achievements"
  :key="achievement.id"
  class="achievement-box"
  :class="{ locked: !unlocked.includes(achievement.id) }"
>
  {{ achievement.title }}
</div>
  </div>
    </div>
</template>

<script>
import { achievements } from '../achievements/achievements'
import { achievementsState } from '../achievements/achievementsState'
import '../pages/styles/main.css'
import bg from '../assets/photo-background.png'
import lg from '../assets/logo-social-network.png'

    export default {
  name: 'Achievements',

    
  data() {
    return {
      achievements,
      unlocked: achievementsState.unlocked,
      background: bg,
      lg : lg
    }
  }
}


</script>

<style scoped>
    .header { 
  position: fixed;
  top: 0;
  left: 0;
  right: 0;

  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: flex-start;

  padding: 12px 24px;
  background: rgba(10, 16, 40, 0.85);
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
  color: #E6E8F0;
  backdrop-filter: blur(6px);

  font-family:"Orbitron";
  font-size: 2.0rem;

  z-index: 1000; }

.header a:nth-last-child(2) {
  margin-left: auto;
  display: flex;  
}

.header a:last-child {
  margin-left: 20px;
}


.header span {
  color: #FFDE21;
}

.logo-link {
  display: flex;
  align-items: center;
}

.logo-link:hover {
  opacity: 0.85;
}

.page {
  padding-top: 125px;
   min-height: 100vh;
  background-size: cover;
  background-position: center;

  display: flex;
  flex-direction: column;
}

h1 {
  font-family : "Rajdhani";
  font-size: 2.5rem;
  color: #FFDE21;
}

h2 {
  font-family: "Rajdhani";
  font-size: 1.2rem;
}

.box{
  
    flex: 1;
  width: 100%;
  max-width: none;

  border-radius: 0;
  background-color: #e6e8f02d;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  border-left: 6px solid #FFDE21;

  width: 100vw;
}

.box h1 {
  text-align: center;
}

input {
  display: block;
  width: 95%;
  margin-bottom: 10px;
  padding: 8px;
  font-family: 'Rajdhani';
  font-size: 1.2rem;

}

button {
  width: 98%;
  padding: 8px;
}

button:disabled {
  width: 98%;
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: red;
  margin-top: 10px;
}

.logo {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 6px;
}

.achievement-box {
  margin-left: 40px;
  width: 80vw;
  height: 2.5rem;
  background-color: #ffde21;

  display: flex;
  align-items: center;
  justify-content: flex-start;

  font-family: "Rajdhani";
  font-size: 1.2rem;
  font-weight: 600;
  padding-left: 20px;
}

.achievement-box.locked {
  background-color: #999;
  opacity: 0.5;
}


</style>