import { defineStore } from 'pinia'
import { ref } from 'vue'
import apiRequest from '@/api/request'
import urls from '@/api/urls'
import { useSnackbarStore } from '@/stores/snackbar/snackbar'

export const useTradingAccountsStore = defineStore('tradingAccounts', () => {
  const data = ref([])
  const isLoading = ref(false)
  const error = ref(null)
  const isFetched = ref(false)

  const snackbar = useSnackbarStore()

  const fetchTradingAccounts = (force = false) => {
    if (isFetched.value && !force) return

    isLoading.value = true

    const successHandler = (res) => {
      data.value = res?.data || []
      isLoading.value = false
      isFetched.value = true
    }

    const failureHandler = (err) => {
      isLoading.value = false
      error.value = err
      snackbar.show(err?.error || 'Something went wrong.', 'error')
    }

    apiRequest(urls.KEYS.GET, urls.tradingAccounts.list, {
      isTokenRequired: true,
      onSuccess: successHandler,
      onFailure: failureHandler,
    })
  }

  const reset = () => {
    data.value = []
    isLoading.value = false
    error.value = null
    isFetched.value = false
  }

  return {
    data,
    isLoading,
    error,
    isFetched,
    fetchTradingAccounts,
    reset,
  }
})