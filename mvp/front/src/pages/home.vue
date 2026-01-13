<template>
  <div class="container"
       :style="{ backgroundImage: `url(${bg})` }">
    <div class="headband">
      <img :src="logo" alt="Mon image" class="mon-image" />
      <span>Quest Network</span>
        <div class="search">
            <input type="text" name="search" placeholder="Search something" class="search-bar">
            <button>
                <label for="search">🔍</label>
                <div class="search-icon"></div>
            </button>
        </div>
    </div>
    <div class="bottom-row">
      <div class="left-box"></div>
      <div class="middle-space"></div>
      <div class="right-box"></div>
    </div>
  </div>
</template>


<script>
  import '../pages/styles/main.css'
import logo from '../assets/logo-social-network.png';
import bg from '../assets/photo-background.png';

export default {
  name: 'App',
  data() {
    return {
      logo: logo,
      bg: bg,
    };
  },
};
</script>

<style>
.container {
  position: relative;
  min-height: 100vh;
  width: 100%;
  
  /* Fond d'écran style "premier code" */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;

  display: flex;
  flex-direction: column;
}

/* Header fixe au-dessus du fond */
.headband {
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

  font-family: "Orbitron";
  font-size: 2rem;

  z-index: 1000;
}

.headband span {
  color: #FFDE21;
}

.mon-image {
  width: 95px;
  height: auto;
}

/* Bottom row */
.bottom-row {
  position: absolute;
  top: 90px;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
}

.left-box {
  margin-top: 30px;
  width: 14%;
  background-color: rgba(10, 16, 40, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.middle-space {
  width: 18%;
  background-color: transparent;
}

.right-box {
  margin-top: 30px;
  width: 50%;
  background-color: rgba(10, 16, 40, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
.search-bar{
height: 30px;
width: 400px;
border-radius: 50px;
position: center;
margin-left: auto;
}
.search-icon{
height: 10px;
width: 20px;
position: center;
font-size: 2.6rem;
placeholder: "negga;"
}
</style>
