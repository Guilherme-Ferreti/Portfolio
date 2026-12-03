<template>
  <div class="px-(--spacing-screen-padding) space-y-3">
    <TheHero />
    <AppSection
      :id="AppSectionId.SKILLS"
      title="My Skills"
    >
      <SkillList />
    </AppSection>
    <AppSection
      :id="AppSectionId.PROJECTS"
      title="My Projects"
      description="Personal projects I designed and built end to end. Each one links to its source code on GitHub, and most have a live demo you can try."
    >
      <ProjectList />
    </AppSection>
    <AppSection
      :id="AppSectionId.WORK_HISTORY"
      title="Work History"
    >
      <WorkHistory />
    </AppSection>
    <AppSection
      :id="AppSectionId.EDUCATION_HISTORY"
      title="Education"
    >
      <EducationHistory />
    </AppSection>
  </div>
</template>

<script lang="ts" setup>
import AppSection from '@/components/AppSection.vue';
import EducationHistory from '@/components/EducationHistory.vue';
import ProjectList from '@/components/ProjectList.vue';
import SkillList from '@/components/SkillList.vue';
import TheHero from '@/components/TheHero.vue';
import WorkHistory from '@/components/WorkHistory.vue';
import { AppSectionId } from '@/enums/AppSectionId';
</script>
