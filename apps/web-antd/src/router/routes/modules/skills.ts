import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:brain',
      order: 10,
      title: $t('page.skills.title'),
    },
    name: 'Skills',
    path: '/skills',
    children: [
      {
        name: 'Skill1',
        path: 'skill-1',
        component: () => import('#/views/skills/skill-1/index.vue'),
        meta: {
          icon: 'lucide:square-code',
          title: $t('page.skills.skill1'),
        },
      },
      {
        name: 'Skill2',
        path: 'skill-2',
        component: () => import('#/views/skills/skill-2/index.vue'),
        meta: {
          icon: 'lucide:square-terminal',
          title: $t('page.skills.skill2'),
        },
      },
    ],
  },
];

export default routes;
