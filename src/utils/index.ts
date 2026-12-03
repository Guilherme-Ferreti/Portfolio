export function image(path: string) {
  return import.meta.env.VITE_BASE_URL + `images/${path}`;
}

export const technologies = {
  css: {
    name: 'CSS',
    iconPath: image('icons/css.svg'),
    color: '#1172B8',
  },
  django: {
    name: 'Django',
    iconPath: image('icons/django.svg'),
    color: '#0C4B33',
  },
  docker: {
    name: 'Docker',
    iconPath: image('icons/docker.svg'),
    color: '#2496ED',
  },
  filament: {
    name: 'FilamentPHP',
    iconPath: image('icons/filamentphp.svg'),
    color: '#FDAE4B',
  },
  flask: {
    name: 'Flask',
    iconPath: image('icons/flask.svg'),
    color: '#3B808B',
  },
  html: {
    name: 'HTML',
    iconPath: image('icons/html.svg'),
    color: '#E44D26',
  },
  inertia: {
    name: 'Inertia',
    iconPath: image('icons/inertiajs.svg'),
    color: '#9553E9',
  },
  javascript: {
    name: 'JavaScript',
    iconPath: image('icons/javascript.svg'),
    color: '#F7DF1E',
  },
  laravel: {
    name: 'Laravel',
    iconPath: image('icons/laravel.svg'),
    color: '#FF2D20',
  },
  livewire: {
    name: 'Livewire',
    iconPath: image('icons/livewire.svg'),
    color: '#FB70A9',
  },
  nativephp: {
    name: 'Nativephp',
    iconPath: image('icons/nativephp.svg'),
    color: '#00AAA6',
  },
  nuxt: {
    name: 'Nuxt',
    iconPath: image('icons/nuxt.svg'),
    color: '#00DC82',
  },
  php: {
    name: 'PHP',
    iconPath: image('icons/php.svg'),
    color: '#777BB4',
  },
  phpstan: {
    name: 'PHPStan',
    iconPath: image('icons/phpstan.svg'),
    color: '#516CB3',
  },
  phpunit: {
    name: 'PHPUnit',
    iconPath: image('icons/phpunit.svg'),
    color: '#3C9CD7',
  },
  python: {
    name: 'Python',
    iconPath: image('icons/python.svg'),
    color: '#3776AB',
  },
  sass: {
    name: 'SASS',
    iconPath: image('icons/sass.svg'),
    color: '#CD6799',
  },
  sql: {
    name: 'SQL',
    iconPath: image('icons/sql.svg'),
    color: '#336791',
  },
  tailwind: {
    name: 'Tailwind CSS',
    iconPath: image('icons/tailwind.svg'),
    color: '#38BDF8',
  },
  typescript: {
    name: 'TypeScript',
    iconPath: image('icons/typescript.svg'),
    color: '#3178C6',
  },
  vue: {
    name: 'Vue.js',
    iconPath: image('icons/vue.svg'),
    color: '#41B883',
  },
  claudeCode: {
    name: 'Claude Code',
    iconPath: image('icons/claude-code.svg'),
    color: '#D97757',
  },
};

export const careerStartYear = 2020;

export function yearsSince(year: number) {
  return new Date().getFullYear() - year;
}

export function experienceLabel(since: number) {
  const years = yearsSince(since);

  if (years < 1) return 'Less than a year';

  return years === 1 ? '1 year' : `${years} years`;
}

export function ageOn(today: Date, birthDate: Date) {
  const age = today.getFullYear() - birthDate.getFullYear();
  const hadBirthdayThisYear =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  return hadBirthdayThisYear ? age : age - 1;
}

type Technology = (typeof technologies)[keyof typeof technologies];

function skill(technology: Technology, since: number) {
  return { ...technology, since };
}

export const skills = {
  languages: [
    skill(technologies.php, careerStartYear),
    skill(technologies.python, 2024),
    skill(technologies.javascript, 2020),
    skill(technologies.typescript, 2021),
    skill(technologies.sql, 2020),
  ],
  frameworksAndTools: [
    skill(technologies.laravel, 2020),
    skill(technologies.django, 2024),
    skill(technologies.vue, 2021),
    skill(technologies.tailwind, 2022),
    skill(technologies.claudeCode, 2024),
    skill(technologies.livewire, 2022),
    skill(technologies.filament, 2024),
    skill(technologies.inertia, 2023),
    skill(technologies.docker, 2022),
    skill(technologies.sass, 2020),
    skill(technologies.phpunit, 2021),
    skill(technologies.phpstan, 2022),
  ],
};
