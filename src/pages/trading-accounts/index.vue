<script setup>
import { ref, onMounted } from 'vue'
import AddEditAccount from '@/components/trading-accounts/AddEditAccount.vue'
import { useTradingAccountsStore } from '@/stores/tradingAccounts/tradingAccounts'

const accounts = useTradingAccountsStore()
const openDialog = ref(false)
const editData = ref(null)

const openCreate = () => {
  editData.value = null
  openDialog.value = true
}
const openEdit = (item) => {
  editData.value = item
  openDialog.value = true
}
const closeDialog = () => {
  openDialog.value = false
}

onMounted(() => {
  accounts.fetchTradingAccounts()
})
</script>

<template>
  <div class="px-4">
    <div class="flex items-center justify-end gap-3 mb-5">
      <!-- <h1 class="text-base font-medium text-primary-text">Trading accounts</h1> -->
      <button @click="openCreate" class="text-xs font-medium text-black bg-primary px-4 py-2 rounded-lg hover:bg-primary-hover hover:opacity-90 transition-opacity">
        + Add Account
      </button>
    </div>

    <div class="w-full border border-primary-border rounded-lg overflow-x-auto">
      <table class="w-full border-collapse">
        <thead>
          <tr class="border-b border-primary-border">
            <th class="text-left text-[11px] font-medium text-secondary-text uppercase tracking-widest p-3 px-3 min-min-w-[36%]">Account</th>
            <th class="text-left text-[11px] font-medium text-secondary-text uppercase tracking-widest p-3 px-3 min-w-[14%]">Platform</th>
            <th class="text-left text-[11px] font-medium text-secondary-text uppercase tracking-widest p-3 px-3 min-w-[18%]">Balance</th>
            <th class="text-left text-[11px] font-medium text-secondary-text uppercase tracking-widest p-3 px-3 min-w-[20%]">PnL</th>
            <th class="text-right text-[11px] font-medium text-secondary-text uppercase tracking-widest p-3 px-3 min-w-[12%]">Status</th>
          </tr>
        </thead>

        <tbody v-if="accounts.isLoading">
          <tr v-for="n in 5" :key="n" class="animate-pulse">
            <td class="px-3 py-4">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-background" />
                <div class="h-3 w-20 bg-background rounded" />
              </div>
            </td>
            <td class="px-3 py-4"><div class="h-5 w-12 bg-card-background rounded-full" /></td>
            <td class="px-3 py-4"><div class="h-3 w-16 bg-card-background rounded" /></td>
            <td class="px-3 py-4"><div class="h-2 w-full bg-card-background rounded" /></td>
            <td class="px-3 py-4 flex justify-end"><div class="h-3 w-10 bg-card-background rounded" /></td>
          </tr>
        </tbody>

        <tbody v-else-if="accounts.data.length === 0">
          <tr>
            <td colspan="5" class="px-3 py-12 text-center">
              <div class="flex flex-col items-center gap-4">
                <div class="w-16 h-16 rounded-full bg-card-background flex items-center justify-center">
                  <svg class="w-8 h-8 text-secondary-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-sm font-medium text-primary-text mb-1">No trading accounts yet</h3>
                  <p class="text-xs text-secondary-text">Get started by adding your first trading account</p>
                </div>
                <button @click="openCreate" class="text-xs font-medium text-black bg-primary px-4 py-2 rounded-lg hover:bg-primary hover:opacity-90 transition-opacity">
                  + Add Account
                </button>
              </div>
            </td>
          </tr>
        </tbody>

        <tbody v-else>
          <tr
            v-for="acc in accounts.data"
            :key="acc.account_number"
            class="border-b border-primary-border last:border-none hover:bg-card-background transition-colors"
          >
            <td class="px-3 py-4">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-[11px] font-medium text-black shrink-0">
                  TF
                </div>
                <span class="text-sm font-medium text-primary-text">#{{ acc.account_number }}</span>
              </div>
            </td>

            <td class="px-3 py-4">
              <span class="text-[11px] font-medium px-2 py-1 rounded-full bg-primary text-black">
                {{ acc.platform }}
              </span>
            </td>

            <td class="px-3 py-4 text-sm text-primary-text tabular-nums">
              ${{ acc.balance.toFixed(2) }}
            </td>

            <td class="px-3 py-4">
              <div class="flex items-center gap-2">
                <div class="flex-1 h-1 rounded-full bg-background max-w-[100px]">
                  <div
                    class="h-full rounded-full"
                    :class="acc.pnl >= 0 ? 'bg-green-500' : 'bg-red-500'"
                    style="width: 100%"
                  />
                </div>
                <span
                  class="text-xs tabular-nums whitespace-nowrap"
                  :class="acc.pnl >= 0 ? 'text-green-700' : 'text-red-700'"
                >
                  {{ acc.pnl >= 0 ? '+' : '' }}${{ acc.pnl.toFixed(3) }}
                </span>
              </div>
            </td>

            <td class="px-3 py-4">
              <div class="flex items-center justify-end gap-1.5">
                <span
                  class="w-1.5 h-1.5 rounded-full shrink-0"
                  :class="acc.status ? 'bg-green-500' : 'bg-gray-400'"
                />
                <span class="text-xs text-secondary-text">{{ acc.status ? 'Active' : 'Inactive' }}</span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="my-2 flex justify-end">
      <span class="text-xs text-secondary-text bg-card-background border border-primary-border px-3 py-1 rounded-full">
        {{ accounts.data.length }} account{{ accounts.data.length !== 1 ? 's' : '' }}
      </span>
    </div>
    <AddEditAccount
      :open="openDialog"
      :editData="editData"
      @close="closeDialog"
    />
  </div>
</template>