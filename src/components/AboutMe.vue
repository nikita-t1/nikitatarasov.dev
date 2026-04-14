<template>
    <section class="animate">
        <div id="name">About Me</div>
        <div id="description">
            Alongside my development work, I also have a solid foundation in electronics and hardware. I love tinkering
            with electronics and building small projects using microcontrollers like the Arduino and microcomputers like
            the Raspberry Pi.
            <br><br>

            I also enjoy watching movies and TV shows in my free time. My favorite genres are science fiction and
            superhero movies. You can follow my watch progress on <a href="https://trakt.tv/users/nikita-t1">Trakt</a>.
            <br><br>

            Also I'm really into reading books. I mostly read non-fiction books about social sciences, psychology, and
            politics, but occasionally I also read some science fiction or even romance novels. You can follow my
            reading progress on <a href="https://www.goodreads.com/user/show/143627750-nikita">Goodreads</a>.
            <br><br>
        </div>
    </section>
</template>

<script setup>

</script>

<style scoped>
@reference "../styles/global.css";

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
    @apply text-sm max-w-lg basis-2/3
}
</style>
