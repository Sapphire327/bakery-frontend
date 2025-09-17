<script setup lang="ts">
import { motion } from "motion-v"
</script>

<template>
  <section class="perks">
    <ul class="perks-list">
      <motion.li :initial="{ opacity: 0 }" :whileInView="{opacity:1,transition: {duration: 2}}"  class="perks-list__item perk">
        <h3 class="perk__title">Только свежие и натуральные ингредиенты</h3>
        <p class="perk__text">Мы используем отборные местные продукты и следуем традиционным рецептам приготовления.</p>
        <NuxtImg class="perk__icon" src="/images/icons/groceries.svg"></NuxtImg>
      </motion.li>
      <motion.li class="perks-list__item perk" :initial="{ opacity: 0 }" :whileInView="{opacity:1,transition: {duration: 2}}">
        <h3 class="perk__title">Индивидуальный подход к каждому клиенту</h3>
        <p class="perk__text">Хотите особый вид выпечки?
          Просто сообщите нам, и мы сделаем всё возможное, чтобы удовлетворить ваши желания.</p>
        <NuxtImg class="perk__icon" src="/images/icons/bread.svg"></NuxtImg>
      </motion.li>
      <motion.li class="perks-list__item perk" :initial="{ opacity: 0 }" :whileInView="{opacity:1,transition: {duration: 2}}">
        <h3 class="perk__title">Быстрая доставка по городу</h3>
        <p class="perk__text">Ваш заказ доставляется оперативно и бережно упакован, чтобы сохранить всю свежесть.</p>
        <NuxtImg class="perk__icon" src="/images/icons/delivery.svg"></NuxtImg>
      </motion.li>
    </ul>
  </section>
</template>

<style scoped>
  .perks{
    padding-top: 125px;
    padding-left: 125px;
    padding-right: 125px;
  }
  .perks-list{
    display: flex;
    flex-direction: column;
    gap: 100px;
  }
  .perks-list__item:nth-child(2n){
    margin-left: auto;
  }
  .perk{
    position: relative;
    max-width: 780px;
    min-width: 650px;
    min-height: 200px;
    padding-bottom: 50px;
    width: min-content;
  }
  .perk:after{
    content: '';
    background-color: var(--primary-color-2);
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 4px;
  }
  .perk__title{
    font-family: Amatic-SC_Regular;
    font-weight: 300;
    font-size: 60px;
    color: black;
    white-space: nowrap;
  }
  .perk__text{
    width: 529px;
    font-size: 26px;
    font-family: Nunito_Regular;
    font-weight: 400;
  }
  .perk__icon{
    position: absolute;
    bottom: 20px;
    right: 0;
    width: 150px;
  }
  @media (max-width: 1200px) {
    .perks-list__item:nth-child(2n){
      margin-left: unset;
    }
    .perks-list__item{
      width: 100%;
    }
    .perks-list{
      align-items: center;
    }
    .perks{
      padding-left: 20px;
      padding-right: 20px;
    }
    .perk{
      min-width: unset;
      width: 100%;
    }
    .perk__title{
      font-size: clamp(30px,5vw,54px);
      white-space: wrap;

    }
    .perk__text{
      font-size: clamp(10px,4vw,26px);
      width: 80%;
    }
    .perk__icon{
      width: 20%;
    }
  }
</style>