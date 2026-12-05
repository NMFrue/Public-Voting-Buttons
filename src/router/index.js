import { createRouter, createWebHashHistory } from 'vue-router'

// deine Seiten (Vue-Komponenten) importieren
import Overview from '../pages/overview.vue'
import buttons1 from '../pages/buttons1.vue'
import HookRail from '../pages/hookRail.vue'
import SmileyScale from '../pages/smileyScale.vue'
import CenteredSmileyScale from '../pages/centeredSmileyScale.vue'
import SmileyCarousel from '../pages/smileyCarousel.vue'
import RevealedSmileyScale from '../pages/revealedSmileyScale.vue'
import DefaultSmileyScale from '../pages/defaultSmileyScale.vue'

const routes = [
  { path: '/', name: 'Overview', component: Overview },
  { path: '/buttons1', name: 'buttons1', component: buttons1 },
  { path: '/haken-schiene', redirect: { name: 'hookRailBroadcast' } },
  {
    path: '/haken-schiene/rundfunkgebuehren',
    name: 'hookRailBroadcast',
    component: HookRail,
    props: { questionId: 'rundfunkgebuehren' },
  },
  {
    path: '/haken-schiene/windkraftanlagen',
    name: 'hookRailWind',
    component: HookRail,
    props: { questionId: 'windkraftanlagen' },
  },
  {
    path: '/haken-schiene/32.7.2.1/rundfunkgebuehren',
    name: 'hookRailBroadcastExclusive',
    component: HookRail,
    props: { questionId: 'rundfunkgebuehren', autoRejectOnFirstRating: true },
  },
  {
    path: '/haken-schiene/32.7.2.1/windkraftanlagen',
    name: 'hookRailWindExclusive',
    component: HookRail,
    props: { questionId: 'windkraftanlagen', autoRejectOnFirstRating: true },
  },
  { path: '/smiley-skala', redirect: { name: 'smileyScaleBroadcast' } },
  {
    path: '/smiley-skala/rundfunkgebuehren',
    name: 'smileyScaleBroadcast',
    component: SmileyScale,
    props: { questionId: 'rundfunkgebuehren' },
  },
  {
    path: '/smiley-skala/windkraftanlagen',
    name: 'smileyScaleWind',
    component: SmileyScale,
    props: { questionId: 'windkraftanlagen' },
  },
  {
    path: '/smiley-skala-kompakt',
    name: 'compactSmileyScale',
    component: SmileyScale,
    props: { questionId: 'rundfunkgebuehren', compact: true },
  },
  {
    path: '/smiley-skala-mittig',
    name: 'centeredSmileyScale',
    component: CenteredSmileyScale,
    props: { questionId: 'rundfunkgebuehren' },
  },
  {
    path: '/smiley-karussell',
    name: 'smileyCarousel',
    component: SmileyCarousel,
    props: { questionId: 'rundfunkgebuehren' },
  },
  {
    path: '/smiley-skala-einblendung',
    name: 'revealedSmileyScale',
    component: RevealedSmileyScale,
    props: { questionId: 'rundfunkgebuehren' },
  },
  {
    path: '/smiley-skala-standardwert',
    name: 'defaultSmileyScale',
    component: DefaultSmileyScale,
    props: { questionId: 'rundfunkgebuehren' },
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
