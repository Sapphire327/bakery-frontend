<script setup lang="ts">

</script>

<template>
<footer class="footer container">
  <div class="footer__info-list">
    <div class="info">
      <p class="info__label">Адрес:</p>
      <p class="info__body">Краснодар, ул. Московская 3227</p>
    </div>
    <div class="info">
      <p class="info__label">Телефон:</p>
      <a class="info__body" href="tel:+79999999999">+7 (999) 999-99-99</a>
    </div>
    <div class="info">
      <p class="info__label">Почта:</p>
      <p class="info__body">info@pekarniakrasnodar.ru</p>
    </div>
    <div class="info">
      <p class="info__label">Время работы:</p>
      <p class="info__body">ежедневно с 8:00 до 23:00</p>
    </div>
  </div>
</footer>
</template>

<style scoped>
  .footer{
    background-color: var(--primary-color);
    padding: 50px 75px;
  }
  .footer__info-list{
    display: flex;
    flex-direction: column;
  }
  .info{
    color: white;
    font-size: 26px;
    display: flex;
    gap: 10px;
  }
  .info__body{
    color: white;
  }
  .info__label,.info__body{
    white-space: nowrap;
  }
  @media (max-width: 900px) {
    .info{
      font-size: clamp(10px,4vw,30px);
    }
    .footer{
      padding: 50px 30px ;
    }
  }
</style>