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
        Web developer with over 6 years of experience specializing in PHP, with a strong focus on
        Laravel and Vue.js, leveraging AI-Augmented Development for building dynamic, scalable,
        accessible (a11y), and high-performance applications.
      </p>
    </div>
  </AppSection>
</template>

<script setup lang="ts">
import { AppSectionId } from '@/enums/AppSectionId';
import AppSection from './AppSection.vue';
</script>

<style scoped>
.hero-bg {
  background-image: radial-gradient(var(--color-gray-600) 1px, transparent 1px);
  background-size: 20px 20px;
  mask-image: radial-gradient(ellipse at 80% 50%, #000 25%, transparent 75%);
}
</style>
