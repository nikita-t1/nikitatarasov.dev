<template>
    <div id="main">
        <div>Hi there 👋</div>
        <div class="max-w-screen-sm">
            I'm <span>Nikita Tarasov</span>, a self-taught developer from Germany with experience in Full-Stack Development using Java and JavaScript.
        </div>
        <div></div>
        <div></div>
    </div>

</template>

<script setup lang="ts">

</script>

<style scoped>
#main {
    @apply h-screen flex flex-col justify-evenly px-4 sm:px-24 py-36 sm:text-xl mx-auto max-w-screen-xl leading-10 justify-self-center content-center bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-50
}
span {
    @apply font-bold
}
</style>
