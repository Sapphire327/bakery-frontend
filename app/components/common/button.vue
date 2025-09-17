<script setup lang="ts">
interface Props {
  disabled?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  disabled: false,
})
const emit = defineEmits(['click']);

</script>

<template>
  <button
      :disabled="disabled"
      class="button"
      @click="(e)=>{$emit('click', e)}"
  >
    <slot></slot>
  </button>
</template>

<style scoped>
.button{
  font-size: 24px;
  background-color: var(--primary-color);
  padding: 12px 24px;
  color: white;
  border-radius: 25px;
  transition: all 0.2s ease-in-out;
  /*min-width: 150px;*/
}
.button:hover{
  background-color: var(--primary-color-light);
}
.button:active{
  /*padding: 10px 24px;*/
}
@media (max-width: 768px) {
  .button{
    font-size: 16px;
    padding: 10px 20px;
  }
}
</style>