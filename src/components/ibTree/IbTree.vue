<template>
  <div class="space-y-1">
    <div v-for="node in items" :key="node.ib_id">
      <div
        class="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-card-background transition-colors group cursor-pointer"
        @click="toggle(node.ib_id)"
      >
        <div class="flex items-center gap-2.5">
          <ChevronRight
            v-if="node.children?.length"
            class="w-3.5 h-3.5 text-secondary-text transition-transform duration-200 shrink-0"
            :class="{ 'rotate-90': expanded[node.ib_id] }"
          />
          <Minus v-else class="w-3.5 h-3.5 text-secondary-text opacity-20 shrink-0" />
          <span class="text-sm text-primary-text">{{ node.name }}</span>
          <span
            v-if="node.children?.length"
            class="text-[10px] text-secondary-text bg-background border border-primary-border px-1.5 py-0.5 rounded-full"
          >
            {{ node.children.length }}
          </span>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-xs text-secondary-text">{{ node.referral_code || '-' }}</span>
          <span class="text-xs text-secondary-text">{{ node.split }}%</span>
          <span class="text-[11px] px-2 py-0.5 rounded-full bg-background border border-primary-border text-secondary-text">L{{ node.level }}</span>
          <div class="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              class="w-6 h-6 flex items-center justify-center rounded-md hover:bg-background transition-colors"
              @click.stop="emit('edit', node)"
            >
              <Pencil class="w-3 h-3 text-secondary-text" />
            </button>
            <button
              v-if="node.level === 0"
              class="w-6 h-6 flex items-center justify-center rounded-md hover:bg-background transition-colors"
              @click.stop="emit('add-sub', node.ib_id)"
            >
              <Plus class="w-3 h-3 text-secondary-text" />
            </button>
          </div>
        </div>
      </div>

      <div
        v-if="node.children?.length && expanded[node.ib_id]"
        class="ml-4 pl-3 border-l border-primary-border mt-1 space-y-1"
      >
        <IbTree
          :items="node.children"
          :expanded="expanded"
          @toggle="emit('toggle', $event)"
          @edit="emit('edit', $event)"
          @add-sub="emit('add-sub', $event)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ChevronRight, Minus, Pencil, Plus } from 'lucide-vue-next'

defineProps({
  items: { type: Array, default: () => [] },
  expanded: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['toggle', 'edit', 'add-sub'])
const toggle = (id) => emit('toggle', id)
</script>
