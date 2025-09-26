<script setup>
    import {store} from './stor'
    import {ref} from 'vue';
    const show =(item)=>{
        item.isShow=!item.isShow

    }
    const slideInd=ref(0);
    const nextSlide=()=>{
        slideInd.value++;
        if(slideInd.value>=store.value.length){
            slideInd.value=0;
        }
    }
    const backSlide=()=>{
        slideInd.value--;
        if(slideInd.value<0){
            slideInd.value=store.value.length-1
        }
    }
</script>
<template>
    <div class="container">

        
        <div class="row ">
            <!-- <LeftMenu />
            <Slide /> -->
        <div class="col-xxl-3 col-xl-3 LeftMenu ">
           <ul>
                <li v-for="(item,i) in store " :key="i">
                    <a @click="show(item)">
                        <span>{{ item.name }}</span>
                        <i class="fa-solid " :class="{'fa-plus':item.isShow==false,'fa-minus':item.isShow==true}"></i>
                    </a>
                    <div class="sub-left" v-if="item.isShow">
                        <ul>
                            <li v-for="(item2,j) in item.sub" :key="j">
                                <a href=""><span>{{ item2 }}</span></a>
                            </li>
                        </ul>
                    </div>
                    
                </li>
                

           </ul>
        </div>

        <div class="col-xxl-9 col-xl-9 ">
           <div class="slide-box">
            <div class="slide" v-for="(item3,k) in store" :key="k" v-show="k==slideInd">
                    <img :src="item3.img" alt="">
            </div>
            <div>
                <button class="btn-slide" @click="backSlide">back</button>                
            </div>            
            <div>
                <button class="btn-new" @click="nextSlide">next</button>
            </div>



          
           </div>
        </div>

        <!-- <slide /> -->
        </div>
        

    </div>
</template>



<style scoped>

.slide-box{
    width: 100%;
    height: 80vh;
    background-color: antiquewhite;
    display: flex;
    gap: 10px;
}
.slide-box .slide{
    width: 100%;
    height: 100%;
    /* display: flex; */
}
.slide-box.slide.img{
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.btn-slide{
    margin-top: 20%;
    position: absolute;
    width: 90px;
    height: 30px;
    background-color: red;
    left: 30%;
    border: none;
    border-radius: 20px;
}
.btn-new{
    margin-top: 20%;
    position: absolute;
    width: 90px;
    height: 30px;
    background-color: red;
    transform: translate(0%,-50%);
    right:10%;
    border: none;
    border-radius: 20px;
}

ul{
    list-style: none;
}
a{
    text-decoration: none;
}


.LeftMenu ul{
    background-color: rgb(166, 166, 166);
}

.LeftMenu ul li a{
    display: flex;
    justify-content: space-between;
    padding: 15px;
    align-items: center;
    
}

.LeftMenu ul li:hover{
    background-color: rgba(155, 154, 154, 0.504);
}
.sub-left{
    /* position: absolute; */
    width: 90%;
    margin-left: 5%;
    z-index: 10;
    background-color: beige;
    box-shadow: 1px 1px 6px darkblue;
    /* display: none; */

}
.sub-left:hover{
    cursor: pointer;
}
.sub-left::after{
    display: block;
}




.Slide {
    background-color: lightblue;
    
    /* height: 300px; */

}

</style>
