<template>
    <section class="animate">
        <div id="name">Background</div>
        <div id="description">
            Hi! <br><br>
            I'm a Software Developer and Electronics Technician based in Germany<br><br>
            During the final year of my training as an Electronics Technician for Devices and Systems, I was introduced
            to modern software development. I created a "Cocktail Machine" using Java on a Raspberry Pi 4, controlling
            pumps via GPIO pins, guided by an experienced developer who offered insights and best practices.
            <br><br>
            After completing my training, I started working as a Test Field Technician. However,
            a portion of my time I contributed to improving and further developing the company's internal
            error database. This project involved a JavaEE server, a Spring MVC web interface, and a JavaFX Client.
            <br><br>
            After switching to a different company, I didn't have the opportunity to work on any software projects so I
            decided to start learning on my own.
            During free time, I started learning web development. I started with HTML, CSS, and JavaScript, and later I
            moved on to Vue.js. I also started learning Kotlin for Backend and Android development and Python for small scripts.
        </div>
    </section>
</template>

<script setup>

</script>

<style scoped>
@reference "../styles/global.css";

section {
    @apply flex flex-col md:flex-row items-center py-20 max-w-screen-xl leading-10 mx-auto justify-center px-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-50
}

section {
    opacity: 0;
    transform: translateY(50px);
    transition: opacity 2.5s, transform 0.5s;
}

section.animate {
    opacity: 1;
    transform: translateY(0);
}

#name {
    @apply md:pr-24 place-self-start basis-1/3 tracking-widest font-bold
}

#description {
    @apply text-sm max-w-md basis-2/3
}
</style>
