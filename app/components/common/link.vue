<template>
  <NuxtLink :to="to" class="link">
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps({
  to: String,
});
</script>

<style scoped>
.link {
  color: white;
  position: relative;
}
.link:after{
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  background-color: white;
  height: 2px;
  transition: width ease 0.2s;
}
.link:hover:after{
  width: 100%;
}

</style>