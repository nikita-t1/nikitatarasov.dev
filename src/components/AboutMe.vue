<template>
    <section class="animate">
        <div id="name">About Me</div>
        <div id="description">Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor
            invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo
            dolores et ea rebum.<br><br> Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit
            amet.
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et
            dolore magna aliquyam erat, sed diam voluptua.<br><br> At vero eos et accusam et justo duo dolores et ea
            rebum. Stet
            clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
        </div>
    </section>
</template>

<script setup>

</script>

<style scoped>
section {
    @apply flex flex-col md:flex-row items-center py-20 max-w-screen-xl leading-10 mx-auto justify-center px-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-50
}

section {
    opacity: 0;
    transform: translateY(50px);
    transition: opacity 2.5s, transform 0.5s;
}
section.animate{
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
