<script setup lang="ts">
  import {Foods,Drinks} from "./types";
  import type {Food,Drink} from "./types"
  const foods:Food[] = [
    {type:Foods.cookies,imgName:'cookies.png',text:"Печеньки",width:"38%"},
    {type:Foods.croissant,imgName:'croissant.png',text:"Круассан",width:"38%"},
    {type:Foods.donat,imgName:'donat.png',text:"Пончик",width:"38%"},
    {type:Foods.eclair,imgName:'eclair.png',text:"Эклер",width:"38%"},
    {type:Foods.cake,imgName:'cake.png',text:"Торт",width:"38%"},
  ]
  const drinks:Drink[] = [
    {type:Drinks.coffee,imgName:'coffee.png',text:'Кофе',width:'18%'},
    {type:Drinks.tea,imgName:'tea.png',text:'Чай',width:'18%'},
    {type:Drinks.juice,imgName:'juice.png',text:'Сок',width:'15%'}
  ]
  const activeFood = ref<Foods>(Foods.cake)
  const activeDrink = ref<Drinks>(Drinks.coffee)
</script>

<template>
  <div class="wrap container">

    <div class="main container">
          <div class="main__info info">
            <h1 class="info__title">Пусть ваш день станет слаще</h1>
            <div class="info__about">
              <p>Добро пожаловать в нашу уютную кондитерскую в Краснодаре!</p>
              <p>Здесь вы найдете свежую выпечку
                пончики, тортики, печеньки,
                эклеры, пирожные и многое другое
              </p>
              <p style="margin-top: 20px">Ул. Московская 3227</p>
            </div>
          </div>
      <NuxtImg class="main__img" src="images/backgrounds/smallBakery.png"/>
      <NuxtImg v-for="food in foods" class="main__food-img" :class="{'active':activeFood==food.type}"       :src="'images/food/'+food.imgName"/>
      <NuxtImg v-for="drink in drinks" class="main__drink-img" :class="{'active':activeDrink==drink.type}"  :src="'images/food/'+drink.imgName"/>
    </div>
    <div class="main__food-button">
      <common-button v-for="food in foods" @click="()=>activeFood=food.type" >{{food.text}}</common-button>
    </div>
    <div class="main__drink-button">
      <common-button v-for="drink in drinks" @click="()=>activeDrink=drink.type">{{drink.text}}</common-button>
    </div>
  </div>

</template>

<style scoped>
  .main{
    position: relative;
    border-bottom: 10px solid var(--primary-color);
    overflow: hidden;
  }
  .wrap{
    position: relative;
  }
  .main__img{
    width: 100%;
    height: 100%;
    display: block;
    min-height: 960px;
  }
  .main__food-button{
    position: absolute;
    display: flex;
    gap: 10px;
    bottom: 5%;
    left: 4%;
    z-index: 1;
  }
  .main__drink-button{
    display: flex;
    flex-direction: column;
    gap: 10px;
    position: absolute;
    right: 2%;
    bottom: 25%;
    z-index: 1;

  }
  .main__food-img{
    position: absolute;
    bottom: 15%;
    left: -100%;
    width: 38%;
    transition: all 0.5s ease;
  }
  .main__food-img.active{
    left: 10%;
  }
  .main__drink-img{
    position: absolute;
    bottom: 21%;
    right: -100%;
    width: 15%;
    transition: all 0.5s ease;
  }
  .main__drink-img.active{
    right: 20%;
  }
  .main__info{
    position: absolute;
    top: 0;
    left: 0;
    width: 65%;
  }
  .info{
    background-color: rgba(13, 13, 13, 0.63);
    color: white;
    border-radius: 0 0 64px 0;
    padding-top: 80px;
    padding-left: 10%;

  }
  .info__title{
    font-size: 64px;
    font-family: 'Amatic-SC_Bold';
  }
  .info__about{
    margin-bottom: 20px;
  }
  .info__about>p{
    font-size: 24px;
    font-weight: 300;
    margin-bottom: 0px;
  }
  @media (max-width: 1400px) {
    .info{
      width: 80%;
    }
    .main__img{
      min-height: auto;
      aspect-ratio: 1440/960;
    }
    .info__title{
      font-size: clamp(40px,5vw,64px);
    }
    .info__about > p{
      font-size: clamp(14px,2vw,24px);
    }
  }
  @media (max-width: 900px) {
    .main__img{
      height: 600px;
      object-fit: cover;
    }
    .main__food-img{
      width: 320px;
    }
    .main__drink-img{
      width:150px;
    }
  }
  @media (max-width: 790px) {
    .main__food-button{
      bottom: -50px;
    }
    .main__img{
      height: 600px;
      object-fit: cover;
    }
    .main__food-img{
      bottom: 5%;
    }
    .main__drink-img{
      bottom: 30%;
    }
    .main__food-img.active{
      left: 1%;
    }
    .main__drink-img.active{
      right: 2%;
    }
    .main__food-button,.main__drink-button{
      display: flex;
      flex-direction: row;
      position: static;
      overflow-x:scroll;
      margin-top: 20px;
    }
    .main__food-button>*,.main__drink-button>*{
      width: 25%;
      min-width: 150px;
    }
  }
</style>