<template>
    <section>
        <div id="name">Skills</div>
        <div id="skills">
            <div id="skills2">
                <div class="card">
                    <p class="my-underline">Languages</p>
                    <ul>
                        <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript">JavaScript</a></li>
                        <li><a href="https://www.typescriptlang.org/">TypeScript</a></li>
                        <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTML?retiredLocale=de">HTML</a></li>
                        <li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS?retiredLocale=de">CSS</a></li>
                        <li>
                            <hr>
                        </li>
                        <li><a href="https://www.oracle.com/java/">Java</a></li>
                        <li><a href="https://kotlinlang.org/">Kotlin</a></li>
                        <li>
                            <hr>
                        </li>
                        <li><a href="https://www.python.org/">Python</a></li>
                        <li><a href="https://www.postgresql.org/">SQL</a></li>
                    </ul>
                </div>
                <div class="card">
                    <p class="my-underline">Frameworks</p>
                    <ul>
                        <li><a href="https://vuejs.org/">Vue</a></li>
                        <li><a href="https://nodejs.org/en/">Node.js</a></li>
                        <li><a href="https://nuxt.com/">Nuxt</a></li>
                        <li><a href="https://www.prisma.io/">Prisma</a></li>
                        <li>
                            <hr>
                        </li>
                        <li><a href="https://spring.io/projects/spring-boot">Spring Boot</a></li>
                        <li><a href="https://ktor.io/">Ktor</a></li>
                        <li><a href="https://www.jetbrains.com/lp/compose-multiplatform/">Compose Multiplatform</a></li>
                        <li><a href="https://openjfx.io/">JavaFX</a></li>
                        <li><a href="https://hibernate.org/">Hibernate</a></li>
                    </ul>
                </div>
                <div class="card">
                    <p class="my-underline">Tools</p>
                    <ul>
                        <li><a href="https://code.visualstudio.com/">VS Code</a></li>
                        <li><a href="https://www.jetbrains.com/de-de/webstorm/">WebStorm</a></li>
                        <li>
                            <hr>
                        </li>
                        <li><a href="https://gradle.org/">Gradle</a></li>
                        <li><a href="https://maven.apache.org/">Maven</a></li>
                        <li><a href="https://www.jetbrains.com/de-de/idea/">IntelliJ IDEA</a></li>
                        <li><a href="https://www.eclipse.org/ide/">Eclipse IDE</a></li>
                        <li>
                            <hr>
                        </li>
                        <li><a href="https://git-scm.com/">Git</a></li>
                        <li><a href="https://www.gnu.org/software/bash/">Bash</a></li>
                        <li><a href="https://www.docker.com/">Docker</a></li>
                    </ul>
                </div>
            </div>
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

section.animate {
    opacity: 1;
    transform: translateY(0);
}

#name {
    @apply md:pr-24 place-self-start basis-1/3 tracking-widest font-bold
}

#skills {
    @apply text-sm max-w-md basis-2/3 w-full mt-6 md:mt-0
}

#skills2 {
    @apply flex flex-col sm:flex-row justify-between
}

p {
    @apply font-semibold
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
    transform: scaleX(0);
    transition: transform 0.3s ease;
}

a:hover::before {
    transform: scaleX(1);
}


li {
    @apply text-xs my-1 ml-6 sm:ml-0
}

hr {
    @apply border border-[#00000000] rounded-full ;
    /*border: 2px solid green;*/
}

.card {
    @apply border p-1.5 rounded w-full mx-1 my-1 sm:my-0 hover:border-blue-500
}

.my-underline {
    @apply border-b w-full border-double sm:border-0 mb-4 dark:border-gray-700
    /*border-bottom: 1px solid #c03;*/
    /*width: 100%;*/
    /*display: block;*/
}
</style>
