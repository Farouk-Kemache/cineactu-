import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/Homeview.vue'
import SortiesView from '@/views/SortiesView.vue'
import BandesAnnoncesView from '@/views/BandesAnnoncesView.vue'
import ContactView from '@/views/ContactView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/sorties', component: SortiesView },
    { path: '/bandes-annonces', component: BandesAnnoncesView },
    { path: '/contact', component: ContactView },
  ],


})



export default router
