import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CarsView from '../views/CarsView.vue'
import CarDetailsView from '../views/CarDetailsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/cars', name: 'cars', component: CarsView },
    { path: '/cars/:id', name: 'car-details', component: CarDetailsView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
