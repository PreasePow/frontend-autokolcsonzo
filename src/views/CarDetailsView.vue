<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCarsStore } from '../stores/cars'

const route = useRoute()
const store = useCarsStore()

const fuelTypes = {
  petrol: { label: 'Benzin', color: 'text-bg-danger' },
  diesel: { label: 'Dízel', color: 'text-bg-dark' },
  hybrid: { label: 'Hibrid', color: 'text-bg-success' },
  electric: { label: 'Elektromos', color: 'text-bg-primary' },
}

const fuel = computed(() => fuelTypes[store.currentCar?.fuel] ?? null)
const mileagePercent = computed(() =>
  Math.min(100, (Number(store.currentCar?.mileageKm ?? 0) / 200000) * 100),
)

function formatNumber(value) {
  return new Intl.NumberFormat('hu-HU').format(value)
}

function loadCar() {
  store.fetchCar(route.params.id)
}

onMounted(loadCar)
watch(() => route.params.id, loadCar)
</script>

<template>
  <section>
    <div v-if="store.loading" class="alert alert-info" role="status">Autó adatainak betöltése...</div>
    <div v-else-if="store.error" class="alert alert-warning" role="alert">{{ store.error }}</div>
    <article v-else-if="store.currentCar" class="card details-card mx-auto">
      <div class="row g-0">
        <div class="col-12 col-md-5">
          <img
            class="details-image"
            :src="store.currentCar.photo"
            :alt="`${store.currentCar.brand} ${store.currentCar.model}`"
          />
        </div>
        <div class="col-12 col-md-7">
          <div class="card-body p-4 p-lg-5">
            <h1 class="h2 mb-1">{{ store.currentCar.brand }} {{ store.currentCar.model }}</h1>
            <div class="d-flex align-items-center flex-wrap gap-2 mb-3">
              <span class="text-secondary">Évjárat: {{ store.currentCar.year }}</span>
              <span v-if="fuel" class="badge" :class="fuel.color">{{ fuel.label }}</span>
            </div>

            <p class="price mb-4">
              {{ formatNumber(Number(store.currentCar.pricePerDay ?? 0)) }} Ft / nap
            </p>

            <div class="mb-4">
              <div class="d-flex align-items-center gap-2 mb-2">
                <strong>Futott km:</strong>
                <span v-if="Number(store.currentCar.mileageKm) === 0" class="badge text-bg-success">
                  Új autó
                </span>
                <span v-else>{{ formatNumber(Number(store.currentCar.mileageKm ?? 0)) }} km</span>
              </div>
              <div
                class="progress mileage-progress"
                role="progressbar"
                aria-label="Futásteljesítmény a 200 000 kilométeres skálán"
                :aria-valuenow="Math.round(mileagePercent)"
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  class="progress-bar"
                  :class="mileagePercent >= 80 ? 'bg-danger' : 'bg-warning'"
                  :style="{ width: `${mileagePercent}%` }"
                ></div>
              </div>
            </div>

            <div class="form-check mb-3">
              <input
                id="automatic"
                class="form-check-input"
                type="checkbox"
                :checked="Boolean(store.currentCar.automatic)"
                disabled
              />
              <label class="form-check-label" for="automatic">Automata váltó</label>
            </div>

            <h2 class="h5">Leírás</h2>
            <p class="text-secondary">{{ store.currentCar.description || 'Nincs leírás' }}</p>

            <div v-if="!store.currentCar.available" class="mb-3">
              <span class="badge text-bg-secondary">Jelenleg nem bérelhető</span>
            </div>

            <div class="d-flex flex-wrap gap-2 border-top pt-4 mt-4">
              <RouterLink class="btn btn-outline-secondary" to="/cars">Vissza az autókhoz</RouterLink>
              <button class="btn btn-primary" type="button" :disabled="!store.currentCar.available">
                Lefoglalom
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>
