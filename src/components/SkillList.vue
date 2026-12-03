<template>
  <div class="space-y-2 @container">
    <div
      v-for="group in groups"
      :key="group.title"
    >
      <h3 class="text-dark text-xl font-bold text-center mb-1">{{ group.title }}</h3>
      <ul
        class="flex flex-wrap justify-center gap-0.75"
        role="list"
      >
        <li
          v-for="skill in group.skills"
          :key="skill.name"
          :style="{ '--skill-color': skill.color }"
          class="skill-card min-w-0 bg-white border border-gray-600 rounded-lg p-0.75 gap-0.5 @md:p-1 @md:gap-0.75 flex items-center"
        >
          <img
            :src="skill.iconPath"
            alt=""
            class="size-1.5 @md:size-2 shrink-0"
            loading="lazy"
          />
          <div class="min-w-0 flex flex-col leading-tight">
            <span class="wrap-break-word text-dark font-semibold">{{ skill.name }}</span>
            <span class="text-sm/tight text-gray-800">{{ experienceLabel(skill.since) }}</span>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { experienceLabel, skills } from '@/utils';

const groups = [
  { title: 'Languages', skills: skills.languages },
  { title: 'Frameworks and Tools', skills: skills.frameworksAndTools },
];
</script>

<style scoped>
.skill-card {
  transition-property: border-color, box-shadow, translate;
  transition-duration: 200ms;
  flex-basis: calc((100% - 0.75rem) / 2);

  @container (width >= 28rem) {
    flex-basis: calc((100% - 2 * 0.75rem) / 3);
  }

  @container (width >= 48rem) {
    flex-basis: calc((100% - 3 * 0.75rem) / 4);
  }
}

/* Take on the skill's brand color on hover; only where hovering is possible. */
@media (hover: hover) {
  .skill-card:hover {
    border-color: var(--skill-color);
    box-shadow: 0 4px 16px color-mix(in oklab, var(--skill-color) 30%, transparent);
  }

  @media (prefers-reduced-motion: no-preference) {
    .skill-card:hover {
      translate: 0 -2px;
    }

    .skill-card:hover img {
      scale: 1.1;
    }
  }
}

.skill-card img {
  transition: scale 200ms;
}
</style>
