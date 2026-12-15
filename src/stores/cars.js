import axios from 'axios'
import { defineStore } from 'pinia'

const api = axios.create({ baseURL: 'http://localhost:3000' })

export const useCarsStore = defineStore('cars', {
  state: () => ({
    cars: [],
    currentCar: null,
    loading: false,
    error: '',
  }),
  actions: {
    async fetchCars() {
      this.loading = true
      this.error = ''
      try {
        const { data } = await api.get('/cars')
        this.cars = data
      } catch {
        this.error = 'Az autók betöltése nem sikerült. Ellenőrizd, hogy fut-e az API.'
      } finally {
        this.loading = false
      }
    },
    async fetchCar(id) {
      this.loading = true
      this.error = ''
      this.currentCar = null
      try {
        const { data } = await api.get(`/cars/${encodeURIComponent(id)}`)
        this.currentCar = data
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          this.error = 'A keresett autó nem található.'
        } else {
          this.error = 'Az autó adatainak betöltése nem sikerült. Ellenőrizd, hogy fut-e az API.'
        }
      } finally {
        this.loading = false
      }
    },
  },
})
