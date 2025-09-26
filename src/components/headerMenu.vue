<template>
    <div class="">
    <div class="column">
        <div class="row ">
            <div class="col-12 menu ">
                <ul class="box-menu">
                    <button class="btn " @click="showDrawer" ><i class="fa-solid fa-bars"></i></button>

                    <li v-for="item in itemList" :key="item.id">
                        <a href="">{{ item.name }}</a>
                        <div class="sub-menu">
                            <ul>
                                <li v-for="value in item.sub" :key="value.id">
                                    <a href="">{{ value }}</a>
                                </li>
          
                         
                            </ul>
                        </div>
                    </li>

                </ul>
            </div>
        </div>
    </div>
    </div>
</template>

<style scoped>
@import '../assets/headerMenu.css';
</style>

<script setup>
import {itemList,isDrawer} from './stor.js'
const showDrawer=()=>{
    isDrawer.value=true
}
</script>