<template>
    <div class="Drawer-box" :class="{'isDrawer': isDrawer}">
            <div class="col-12 menu">
                <ul >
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
</template>


<script setup>
import {itemList,isDrawer} from './stor.js'
</script>
<style scoped>
@import '../assets/headerMenu.css';
</style>