<template>
    <HeaderMenu />
    <HeroMenu />
    <Drawer />
    <Popup  v-if="isDrawer"/> 
    
  

</template>
<script setup>
import HeaderMenu from './components/headerMenu.vue'
import Drawer from './components/Drawer.vue'
import Popup from './components/popup.vue'
import { isDrawer } from './components/stor'


import HeroMenu from './components/HeroMenu.vue'
</script>