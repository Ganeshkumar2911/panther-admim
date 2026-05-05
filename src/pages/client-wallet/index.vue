<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useClientWalletStore } from '@/stores/clientWallet/clientWallet'
import ClientWalletTable from '@/components/clientWallet/ClientWalletTable.vue'
import Pagination from '@/components/common/Pagination.vue'

const route = useRoute()
const router = useRouter()
const wallet = useClientWalletStore()

const handlePageChange = (page) => {
  wallet.pagination.page = page
  wallet.fetchClientWallet(true, page)
}

onMounted(() => {
  const page = route.query.page ? parseInt(route.query.page) : 1
  wallet.fetchClientWallet(false, page)
})
</script>

<template>
  <div class="px-4 mt-6">
    <!-- Summary -->
    <div class="mb-4 flex flex-wrap gap-2 justify-end">
      <span
        v-for="(val, key) in wallet.summary"
        :key="key"
        class="text-xs text-secondary-text bg-card-background border border-primary-border px-3 py-1 rounded-full"
      >
        {{ key }}: {{ val }}
      </span>
    </div>

    <!-- Table -->
    <ClientWalletTable
      :data="wallet.data"
      :loading="wallet.isLoading"
    />
    <div
        class="mt-4 flex justify-end"
    >
        <Pagination
            v-if="wallet.pagination.total_items > wallet.pagination.per_page"
            :pagination="wallet.pagination"
            @page-change="handlePageChange"
        />
    </div>
  </div>
</template>
