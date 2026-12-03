<template>
  <div
    class="skills-carousel-fade select-none bg-white"
    aria-hidden="true"
  >
    <swiper-container
      class="grid items-center | skills-carousel"
      :init="false"
    >
      <swiper-slide
        v-for="skill in skills"
        :key="skill.name"
        class="swiper-no-swiping border-r border-gray-600"
      >
        <div class="flex justify-center items-center p-1.5 h-full">
          <img
            :src="skill.logo"
            alt=""
            class="max-w-7.5 max-h-2.25 transition duration-300 [@media(hover:hover)]:grayscale [@media(hover:hover)]:opacity-60 hover:grayscale-0 hover:opacity-100"
          />
        </div>
      </swiper-slide>
    </swiper-container>
  </div>
</template>

<script setup lang="ts">
import { image } from '@/utils';
import type { SwiperContainer } from 'swiper/element';
import { onMounted } from 'vue';

onMounted(() => {
  const swiperEl = document.querySelector('.skills-carousel') as SwiperContainer;

  const params = {
    slidesPerView: 2,
    freeMode: true,
    loop: true,
    speed: 3500,
    allowTouchMove: false,
    autoplay: {
      delay: 0,
    },
    breakpoints: {
      475: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
    },
    injectStyles: [
      `
      .swiper-wrapper {
        transition-timing-function: linear !important;
      }
      `,
    ],
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    delete (params as Partial<typeof params>).autoplay;
  }

  Object.assign(swiperEl, params);
  swiperEl.initialize();
});

const skills = [
  {
    logo: image('logos/php.svg'),
    name: 'PHP',
  },
  {
    logo: image('logos/laravel.svg'),
    name: 'Laravel',
  },
  {
    logo: image('logos/python.svg'),
    name: 'Python',
  },
  {
    logo: image('logos/django.svg'),
    name: 'Django',
  },
  {
    logo: image('logos/javascript.svg'),
    name: 'JavaScript',
  },
  {
    logo: image('logos/vuejs.svg'),
    name: 'Vue.js',
  },
  {
    logo: image('logos/tailwindcss.svg'),
    name: 'TailwindCSS',
  },
  {
    logo: image('logos/inertiajs.svg'),
    name: 'Inertia',
  },
  {
    logo: image('logos/typescript.svg'),
    name: 'TypeScript',
  },
  {
    logo: image('logos/sass.svg'),
    name: 'SASS',
  },
  {
    logo: image('logos/livewire.svg'),
    name: 'Livewire',
  },
  {
    logo: image('logos/phpstan.svg'),
    name: 'PHPStan',
  },
  {
    logo: image('logos/phpunit.svg'),
    name: 'PHPUnit',
  },
  {
    logo: image('logos/docker.svg'),
    name: 'Docker',
  },
  {
    logo: image('logos/filamentphp.svg'),
    name: 'FilamentPHP',
  },
  {
    logo: image('logos/sql.svg'),
    name: 'SQL',
  },
];
</script>

<style scoped>
.skills-carousel-fade {
  mask-image: linear-gradient(to right, transparent, #000 10%, #000 90%, transparent);
}
</style>
