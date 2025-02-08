<template>
    <div id="main">
        <div>
            <span class="my-4">👋</span>
            <span class="m-4 italic font-bold tracking-wide text-blue-500 text-2xl">{{moin}}</span>
        </div>
        <div class="max-w-screen-sm">
            I'm <span>Nikita Tarasov</span>, a self-taught developer from Germany with experience in Full-Stack
            Development
            using Java and JavaScript.
        </div>
        <div class="text-sm ">
            Let's get in touch -> <a href="mailto:hi@nikitatarasov.dev">hi@nikitatarasov.dev</a>
            <div/>
        </div>
    </div>

</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";

const moin = ref("Moin!")
const weekday = new Date().getDay();
onMounted(() => {
    if(weekday === 3 && moin.value){
        moin.value = "It's Wednesday my dudes"
    }
})
</script>

<style scoped>
@reference "../styles/global.css";

#main {
    @apply h-screen flex flex-col justify-evenly px-4 py-36 sm:px-24  sm:text-xl mx-auto max-w-screen-xl leading-10 justify-self-center content-center bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-50
}

a {
    @apply relative before:bg-blue-500
}

a::before {
    content: "";
    position: absolute;
    display: block;
    width: 100%;
    height: 2px;
    bottom: 0;
    left: 0;
    transform: scaleX(1);
    transition: transform 0.3s ease;
}

span {
    @apply font-bold
}
</style>
