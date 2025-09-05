<script setup lang="ts">
  const isOpen = defineModel<boolean>()
</script>

<template>
  <button class="burger" :class="{'active': isOpen}" @click="isOpen = !isOpen">
    <span></span>
  </button>
</template>

<style scoped>
.burger{
  display: block;
  position: absolute;
  top: 20px;
  right: 20px;
  width: 30px;
  height: 20px;
  z-index: 13;
}
.burger:before,
.burger:after{
  content: '';
  background-color: white;
  position: absolute;
  width: 100%;
  height: 2px;
  left: 0;
  transition: all 0.3s ease 0s;
}
.burger span{
  position: absolute;
  background-color: white;
  left: 0;
  width: 100%;
  height: 2px;
  top: 9px;
  transition: all 0.3s ease 0s;
}
.burger:before{
  top: 0;
}
.burger:after{
  bottom: 1px;
}
.burger.active:before{transform:rotate(45deg); top: 9px;}
.burger.active:after{transform:rotate(-45deg); bottom: 9px;}
.burger.active span{transform:scale(0);}
</style>