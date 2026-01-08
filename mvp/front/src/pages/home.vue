<template>
  <div class="container">
    <div class="headband">
      <img :src="logo" alt="Mon image" class="mon-image" />
      <span>Quest Network</span>
    </div>
    <div class="bottom-row">
      <div class="left-box"></div>
      <div class="middle-space"></div>
      <div class="right-box"></div>
    </div>
  </div>
  <img :src="bg" alt="Mon image" class="bg" />
</template>

<script>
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
.headband span {
  color: #FFDE21;
}
.bg{
  background-size: cover;
  height: 100%;
  width: 100%;
}
.mon-image {
  width: 95px;
  height: auto;
}
.container {
  position: fixed;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
}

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

  font-family:"Orbitron";
  font-size: 2.0rem;

  z-index: 1000; 
}

.bottom-row {
  display: flex;
  flex-direction: row;
  height: 100%;
  width: 100%;
  background-color: transparent;
}

.left-box {
  width: 14%;
  background-color: transparent;
  border: 1px solid white;
}

.middle-space {
  width: 18%;
  background-color: transparent;
}

.right-box {
  width: 50%;
  background-color: transparent;
  border: 1px solid black;
}
</style>
