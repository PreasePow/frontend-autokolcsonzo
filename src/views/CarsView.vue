<script setup>
import { onMounted } from 'vue'
import { useCarsStore } from '../stores/cars'

const store = useCarsStore()

onMounted(() => store.fetchCars())

function showDetails(id) {
  console.log(id)
}
</script>

<template>
  <section>
    <div class="page-heading mb-4">
      <p class="eyebrow mb-1">Találd meg a következő utadhoz</p>
      <h1 class="h2 mb-0">Autóink</h1>
    </div>

    <div v-if="store.loading" class="alert alert-info" role="status">Autók betöltése...</div>
    <div v-else-if="store.error" class="alert alert-danger" role="alert">{{ store.error }}</div>
    <div v-else-if="store.cars.length === 0" class="alert alert-secondary">
      Jelenleg nincs megjeleníthető autó.
    </div>

    <div v-else class="row g-4">
      <div v-for="car in store.cars" :key="car.id" class="col-12 col-sm-6 col-lg-4 col-xl-3">
        <article class="card car-card h-100">
          <img
            class="card-img-top car-card-image"
            :src="car.photo"
            :alt="`${car.brand} ${car.model}`"
            loading="lazy"
          />
          <div class="card-body d-flex flex-column">
            <h2 class="h5 card-title">{{ car.brand }} {{ car.model }}</h2>
            <RouterLink
              class="btn btn-primary mt-auto"
              :to="{ name: 'car-details', params: { id: car.id } }"
              @click="showDetails(car.id)"
            >
              Részletek
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
