<template>
  <AppSection
    :id="AppSectionId.HERO"
    class="relative isolate overflow-hidden bg-white p-2 lg:p-4 @container"
    aria-labelledby="hero__heading"
  >
    <div
      aria-hidden="true"
      class="hero-bg pointer-events-none absolute inset-0 -z-10"
    />
    <div class="@xl:w-[70%]">
      <h1
        class="text-dark text-4xl/2.75 font-bold mb-1 flex flex-col"
        id="hero__heading"
      >
        <span>I'm Guilherme Ferreti</span>
        <span><span class="text-primary">Fullstack</span> Developer</span>
      </h1>
      <p>
        Fullstack developer with over {{ yearsOfExperience }} years of experience in PHP and
        Laravel, plus Python and Django, building front ends with Vue.js. I'm experienced with
        agentic workflows: I plan the work and guide tools like Claude Code through it, while
        staying fully responsible for the architecture, code quality and accessibility of everything
        I ship.
      </p>
    </div>
    <SkillsCarousel class="-mx-2 -mb-2 mt-2 border-t border-gray-600 lg:-mx-4 lg:-mb-4 lg:mt-4" />
  </AppSection>
</template>

<script setup lang="ts">
import { AppSectionId } from '@/enums/AppSectionId';
import { careerStartYear, yearsSince } from '@/utils';
import AppSection from './AppSection.vue';
import SkillsCarousel from './SkillsCarousel.vue';

const yearsOfExperience = yearsSince(careerStartYear);
</script>

<style scoped>
.hero-bg {
  background-image: radial-gradient(var(--color-gray-600) 1px, transparent 1px);
  background-size: 20px 20px;
  mask-image: radial-gradient(ellipse at 80% 50%, #000 25%, transparent 75%);
}
</style>
