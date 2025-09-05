<script setup lang="ts">
import BurgerButton from "../common/burgerButton.vue";

const isOpen = ref(false)

</script>

<template>
  <header class="header" :class="{'active': isOpen }">
      <div class="header__body" :class="{'active': isOpen }">
        <common-link to="/" class="header__logo">
          <img src="/assets/icons/cupcake_mini.svg" alt=""/>
          <p>Выпечка счастья</p>
        </common-link>
        <common-burger-button class="header__burger" v-model="isOpen"></common-burger-button>
        <nav  class="header__menu" :class="{'active': isOpen }">
          <ul class="header__list">
            <li>
              <common-link to="/" class="header__link">Каталог</common-link>
            </li>
            <li>
              <common-link to="/" class="header__link">Доставка</common-link>
            </li>
            <li>
              <common-link to="/" class="header__link">Корзина</common-link>
            </li>
          </ul>
        </nav>
      </div>
  </header>
</template>

<style scoped>
.header{
  position: absolute;
  z-index: 50;
  margin:auto;
  height: 65px;
  left: 50%;
  transform: translate(-50%, 0);
  background-color: var(--primary-color);
  max-width: 840px;
  width: 98%;
  border-image: url("/assets/borders/header-border3.svg") 14 /22px /6px;
  overflow: hidden;
  transition: height ease 0.4s;
}
.header__body{
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  gap: 40px;
  padding: 0px 15px;
}
.header__logo{
  display: flex;
  align-items: center;
  justify-content: center;
}
.header__logo>img{
  width: 25px;
  height: 35px;
  margin-right: 10px;
}


.header__link,.header__logo>p{
  /*font-size: 40px;*/
  line-height: 1.2;
  font-size: 4rem;
  //font-size: 40px;
  font-weight: 400;
  color:white;
  font-family: 'Amatic-SC_Regular', sans-serif;
}
.header__list{
  display: flex;
  gap: 40px;
}

.header__burger {
  display: none;
}
@media (max-width: 870px) {
  header{
    width: 98%;
  }
}
@media (max-width: 700px) {
  .header{
    border-image-width: 30px;
  }
  .header__menu{
    display: none;
  }
  .header__menu.active{
    display: flex;
  }
  .header__burger {
    display:block;
  }
  .header.active{
    height: 300px;
  }
  .header__body{
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    margin-top: 10px;
  }
  .header__body.active{
    justify-content: flex-start;
    padding-bottom: 15px;
  }
  .header__list{
    flex-direction: column;
    gap: 10px;
    margin-bottom: 10px;
  }
}
@media (max-width: 400px) {
  .header{
    border-image-width: 40px;
    border-image-outset: 4px;
  }
}
</style>