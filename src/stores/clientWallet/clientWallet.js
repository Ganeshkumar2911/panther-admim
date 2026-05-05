// /stores/clientWallet/clientWallet.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import apiRequest from '@/api/request'
import urls from '@/api/urls'
import { useSnackbarStore } from '@/stores/snackbar/snackbar'

export const useClientWalletStore = defineStore('clientWallet', () => {
  const data = ref([])
  const summary = ref({})
  const pagination = ref({
    page: 1,
    per_page: 10,
    total_items: 0,
    total_pages: 0,
  })

  const isLoading = ref(false)
  const error = ref(null)
  const isFetched = ref(false)

  const snackbar = useSnackbarStore()

  const fetchClientWallet = (force = false, page = 1) => {
    console.log('my page', page);
    if (isFetched.value && !force) return

    isLoading.value = true

    const successHandler = (res) => {
      data.value = res?.data || []
      summary.value = res?.summary || {}
      pagination.value = res?.pagination || pagination.value

      isLoading.value = false
      isFetched.value = true
    }

    const failureHandler = (err) => {
      isLoading.value = false
      error.value = err
      snackbar.show(err?.error || 'Something went wrong.', 'error')
    }

    apiRequest(urls.KEYS.GET, urls.wallet.list, {
      params: { page, per_page: pagination.value.per_page },
      isTokenRequired: true,
      onSuccess: successHandler,
      onFailure: failureHandler,
    })
  }

  const reset = () => {
    data.value = []
    summary.value = {}
    pagination.value = {
      page: 1,
      per_page: 10,
      total_items: 0,
      total_pages: 0,
    }
    isLoading.value = false
    error.value = null
    isFetched.value = false
  }

  return {
    data,
    summary,
    pagination,
    isLoading,
    error,
    isFetched,
    fetchClientWallet,
    reset,
  }
})