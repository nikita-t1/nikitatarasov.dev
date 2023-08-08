<template>
  <section class="animate flex flex-col md:flex-row items-center py-20 max-w-screen-xl leading-10 mx-auto justify-center px-4 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-50">
    <div class="md:pr-24 place-self-start basis-1/3 tracking-widest font-bold">Skills</div>
    <div class="text-sm max-w-md basis-2/3 w-full mt-6 md:mt-0">
      <div class="flex flex-col sm:flex-row justify-between">
        <div v-for="skillTree in skillTrees" class="border p-1.5 rounded w-full mx-1 my-1 sm:my-0 hover:border-blue-500 duration-500 transition-all">
          <p class="font-semibold border-b w-full border-double sm:border-0 mb-4 dark:border-gray-700"> {{ skillTree.title }}</p>
          <ul>
            <li v-for="skill in skillTree.skills" class="text-xs my-1.5 ml-6 sm:ml-0">
              <a :href="skill.link" target="_blank">{{ skill.name }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const skillTrees = [
  {
    title: "Languages",
    skills: [
      {
        "name": "JavaScript",
        "link": "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
      },
      {
        "name": "TypeScript",
        "link": "https://www.typescriptlang.org/"
      },
      {
        "name": "HTML",
        "link": "https://developer.mozilla.org/en-US/docs/Web/HTML?retiredLocale=de"
      },
      {
        "name": "CSS",
        "link": "https://developer.mozilla.org/en-US/docs/Web/CSS?retiredLocale=de"
      },
      {
        "name": "Java",
        "link": "https://www.oracle.com/java/"
      },
      {
        "name": "Kotlin",
        "link": "https://kotlinlang.org/"
      },
      {
        "name": "Python",
        "link": "https://www.python.org/"
      },
      {
        "name": "SQL",
        "link": "https://www.postgresql.org/"
      },
    ],
  },
  {
    title: "Frameworks",
    skills: [
      {
        "name": "Vue",
        "link": "https://vuejs.org/"
      },
      {
        "name": "Node.js",
        "link": "https://nodejs.org/en/"
      },
      {
        "name": "Nuxt",
        "link": "https://nuxt.com/"
      },
      {
        "name": "Prisma",
        "link": "https://www.prisma.io/"
      },
      {
        "name": "Spring Boot",
        "link": "https://spring.io/projects/spring-boot"
      },
      {
        "name": "Ktor",
        "link": "https://ktor.io/"
      },
      {
        "name": "Compose Multiplatform",
        "link": "https://www.jetbrains.com/lp/compose-multiplatform/"
      },
      {
        "name": "JavaFX",
        "link": "https://openjfx.io/"
      },
      {
        "name": "Hibernate",
        "link": "https://hibernate.org/"
      },
    ],
  },
  {
    title: "Tools",
    skills: [
      {
        "name": "VS Code",
        "link": "https://code.visualstudio.com/"
      },
      {
        "name": "WebStorm",
        "link": "https://www.jetbrains.com/de-de/webstorm/"
      },
      {
        "name": "Gradle",
        "link": "https://gradle.org/"
      },
      {
        "name": "Maven",
        "link": "https://maven.apache.org/"
      },
      {
        "name": "IntelliJ IDEA",
        "link": "https://www.jetbrains.com/de-de/idea/"
      },
      {
        "name": "Eclipse IDE",
        "link": "https://www.eclipse.org/ide/"
      },
      {
        "name": "Git",
        "link": "https://git-scm.com/"
      },
      {
        "name": "Bash",
        "link": "https://www.gnu.org/software/bash/"
      },
      {
        "name": "Docker",
        "link": "https://www.docker.com/"
      },
    ],
  },
]

</script>

<style scoped>
section {
  opacity: 0;
  transform: translateY(50px);
  transition: opacity 2.5s, transform 0.5s;
}

section.animate {
  opacity: 1;
  transform: translateY(0);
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


hr {
  @apply border border-[#00000000] rounded-full ;
  /*border: 2px solid green;*/
}



</style>
