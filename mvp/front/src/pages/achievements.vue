<template>
  <div class="page"
  :style="{ backgroundImage: `url(${background})` }">
    <header class="header">
      <router-link to="/home" class="logo-link">
        <img :src='lg' alt='Logo' class='logo'/>
      </router-link>
      <span>Quest Network</span>
      <h1>Achievements</h1>
    </header>

    <div class="box">
    <div
  v-for="achievement in achievements"
  :key="achievement.mission_id"
  class="achievement-box"
  :class="{ locked: !unlocked.includes(achievement.mission_id) }"
>
 <strong>{{ achievement.title }}</strong>
  <span>{{ achievement.description }}</span>
</div>
  </div>
    </div>
</template>

<script>
import { fetchMissions } from '../achievements/achivements.mjs'
import { achievementsState } from '../achievements/achievementsState'
import { ref, computed, onMounted } from 'vue'
import '../pages/styles/main.css'
import bg from '../assets/photo-background.png'
import lg from '../assets/logo-social-network.png'

export default {
  name: 'Achievements',

  setup() {
    const achievements = ref([])

    onMounted(async () => {
      const data = await fetchMissions()
      achievements.value = data
    })

    return {
      achievements,
      unlocked: computed(() => achievementsState.unlocked),
      background: bg,
      lg
    }
  }
}

console.log("Débloqués :", achievementsState.unlocked)
</script>

<style scoped>

.header {
  position: fixed;    
  height: 125px; 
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
  font-family: "Orbitron";
  font-size: 2rem;
  z-index: 1000; 
}

.header span {
  color: #FFDE21;
}

.header h1 {
  line-height: 1;
  color: #FFDE21;
  margin-left: auto;
  margin-right: auto;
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
  background-attachment: fixed;
  display: flex;
  flex-direction: column;
}

.box {
  flex: 1;
  width: 100%;
  height: 100%;
  max-width: none;
  border-radius: 0;
  background-color: #e6e8f02d;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  border-left: 6px solid #FFDE21;
  padding-top: 100px;
  padding-left: 40px;
  padding-right: 40px;
  overflow-y: auto;
  box-sizing: border-box;
}

.achievement-box {
  margin: 10px 0;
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
  border-radius: 6px;
}

.achievement-box.locked {
  background-color: #999;
  opacity: 0.5;
}

.logo {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 6px;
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
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: center;
    height: auto;
    padding: 8px 12px;
    font-size: 1.5rem;
  }

  .header h1 {
    margin: 5px 0;
  }

.achievement-box {
  margin-left: 40px;
  width: 80vw;
  background-color: #ffde21;

  display: flex;
  flex-direction: column;   
  align-items: flex-start;
  justify-content: center;

  font-family: "Rajdhani";
  font-size: 1.2rem;
  font-weight: 600;

  padding: 10px 20px;       
  gap: 4px;                 
}


.achievement-box.locked {
  background-color: #999;
  opacity: 0.5;
}

@media (max-width: 480px) {
  .header {
    font-size: 1.2rem;
    padding: 5px 10px;
  }

  .logo {
    width: 60px;
    height: 60px;
  }

  .achievement-box {
    font-size: 0.9rem;
    height: 2.5rem;
  }

  .box {
    padding-left: 5px;
    padding-right: 5px;
  }
}
</style>