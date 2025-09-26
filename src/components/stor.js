import {ref} from 'vue'
export const itemList= ref([

    {
        id:1,
        name:'Home',
        sub:[
            "orange",
            "banana",
            "apple"
        ]
    },

    {
        id:2,
        name:'About',
        sub:[
            "orange",
            "banana",
            "apple"
        ]
    },
    {
        id:3,
        name:'Service',
        sub:[
            "orange",
            "banana",
            "apple"
        ]   
    },
    {
        id:4,
        name:'Contact',
        sub:[
            "orange",
            "banana",
            "apple"
        ]
    }



]);
export const isDrawer= ref(false);

export const store=ref([
    {
        id:1,
        name:'apple',
        sub:[
            "iphone 11",
            "iphone 12"
        ],
        isShow:false,
        img:"/src/assets/img/p1.gif"

    },
    {
        id:2,
        name:"samsung",
        sub:[
            "Galaxy s21",
            "Galaxy s22"
        ],
        isShow:false,
        img:"/src/assets/img/p2.gif"
    },
        {
        id:4,
        name:"oppo",
        sub:[
            "Galaxy s21",
            "Galaxy s22"
        ],
        isShow:false,
        img:"/src/assets/img/p3.gif"
    },

]);
