import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import ParagraphenView from './views/ParagraphenView.vue'
import FaelleView from './views/FaelleView.vue'
import FallDetailView from './views/FallDetailView.vue'
import KlausurView from './views/KlausurView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/paragraphen', name: 'paragraphen', component: ParagraphenView },
  { path: '/faelle', name: 'faelle', component: FaelleView },
  { path: '/faelle/:id', name: 'fall-detail', component: FallDetailView },
  { path: '/klausur', name: 'klausur', component: KlausurView },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

export default router
