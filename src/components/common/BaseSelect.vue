<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { ChevronDown, Check, Search } from 'lucide-vue-next'

// ─── Props ────────────────────────────────────────────────────────────────────
const props = defineProps({
  modelValue: {
    type: [String, Number, null],
    default: null,
  },
  options: {
    type: Array,
    default: () => [],
    // Array<{ label: string, value: string | number }>
  },
  placeholder: {
    type: String,
    default: 'Select...',
  },
  searchable: {
    type: Boolean,
    default: false,
  },
  allowAll: {
    type: Boolean,
    default: false,
  },
  allLabel: {
    type: String,
    default: 'All',
  },
})

// ─── Emits ────────────────────────────────────────────────────────────────────
const emit = defineEmits(['update:modelValue'])

// ─── State ────────────────────────────────────────────────────────────────────
const isOpen       = ref(false)
const searchQuery  = ref('')
const triggerRef   = ref(null)
const dropdownRef  = ref(null)
const searchRef    = ref(null)

// ─── Computed ─────────────────────────────────────────────────────────────────
const allOption = computed(() => ({ label: props.allLabel, value: null }))

const filteredOptions = computed(() => {
  const base = props.allowAll ? [allOption.value, ...props.options] : props.options
  if (!props.searchable || !searchQuery.value.trim()) return base
  const q = searchQuery.value.toLowerCase()
  return base.filter(o => o.label.toLowerCase().includes(q))
})

const selectedLabel = computed(() => {
  if (props.modelValue === null || props.modelValue === undefined) {
    return props.allowAll ? props.allLabel : null
  }
  const found = props.options.find(o => o.value === props.modelValue)
  return found ? found.label : null
})

const displayLabel = computed(() => selectedLabel.value ?? props.placeholder)

const isPlaceholder = computed(
  () => !selectedLabel.value && props.modelValue !== null
    || (!props.allowAll && props.modelValue === null)
)

// ─── Methods ──────────────────────────────────────────────────────────────────
function toggle() {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    searchQuery.value = ''
    // Focus the search input after the dropdown animates in
    if (props.searchable) {
      setTimeout(() => searchRef.value?.focus(), 60)
    }
  }
}

function close() {
  isOpen.value = false
  searchQuery.value = ''
}

function select(option) {
  emit('update:modelValue', option.value)
  close()
}

function isSelected(option) {
  if (option.value === null) return props.modelValue === null || props.modelValue === undefined
  return props.modelValue === option.value
}

// ─── Outside click ────────────────────────────────────────────────────────────
function handleOutsideClick(event) {
  if (
    triggerRef.value && !triggerRef.value.contains(event.target) &&
    dropdownRef.value && !dropdownRef.value.contains(event.target)
  ) {
    close()
  }
}

// ─── Keyboard ─────────────────────────────────────────────────────────────────
function handleKeydown(event) {
  if (event.key === 'Escape') close()
}

onMounted(() => {
  document.addEventListener('mousedown', handleOutsideClick)
  document.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleOutsideClick)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="relative w-full">

    <!-- ── Trigger Button ──────────────────────────────────────────────────── -->
    <button
      ref="triggerRef"
      type="button"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      @click="toggle"
      class="
        flex items-center justify-between w-full
        px-4 py-2
        rounded-lg
        bg-card-background
        text-primary-text
        text-sm font-medium
        transition-all duration-200 ease-in-out
        focus:outline-none
        cursor-pointer
        select-none
      "
    >
      <!-- Label -->
      <span
        :class="[
          'truncate',
          isPlaceholder ? 'text-secondary-text' : 'text-primary-text'
        ]"
      >
        {{ displayLabel }}
      </span>

      <!-- Chevron -->
      <ChevronDown
        :size="16"
        class="ml-2 flex-shrink-0 text-secondary-text transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      />
    </button>

    <!-- ── Dropdown Panel ──────────────────────────────────────────────────── -->
    <Transition name="dropdown">
      <div
        v-if="isOpen"
        ref="dropdownRef"
        role="listbox"
        class="
          absolute z-50 mt-2 w-full
          rounded-lg
          bg-card-background
          overflow-hidden
        "
      >

        <!-- Search Input -->
        <div
          v-if="searchable"
          class="px-3 py-2 border-b border-primary-border"
        >
          <div class="relative flex items-center">
            <Search
              :size="14"
              class="absolute left-2.5 text-secondary-text pointer-events-none"
            />
            <input
              ref="searchRef"
              v-model="searchQuery"
              type="text"
              placeholder="Search..."
              class="
                w-full pl-8 pr-3 py-1.5
                text-sm
                rounded-md
                bg-background
                text-primary-text
                placeholder:text-secondary-text
                focus:outline-none
                transition-colors duration-150
              "
            />
          </div>
        </div>

        <!-- Options List -->
        <ul class="max-h-52 overflow-y-auto py-1">

          <!-- Empty state -->
          <li
            v-if="filteredOptions.length === 0"
            class="px-4 py-3 text-sm text-secondary-text text-center italic"
          >
            No options found
          </li>

          <!-- Option Items -->
          <li
            v-for="option in filteredOptions"
            :key="option.value ?? '__all__'"
            role="option"
            :aria-selected="isSelected(option)"
            @click="select(option)"
            class="
              flex items-center justify-between
              px-4 py-2.5
              text-sm
              cursor-pointer
              text-primary-text
              hover:bg-background
              transition-colors duration-100
            "
          >
            <span :class="isSelected(option) ? 'text-primary font-medium' : 'text-primary-text'">
              {{ option.label }}
            </span>

            <!-- Check icon for selected -->
            <Check
              v-if="isSelected(option)"
              :size="14"
              class="text-primary flex-shrink-0"
            />
          </li>

        </ul>
      </div>
    </Transition>

  </div>
</template>

<style scoped>
/* ── Dropdown transition: opacity + subtle translateY ── */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.dropdown-enter-to,
.dropdown-leave-from {
  opacity: 1;
  transform: translateY(0);
}

/* ── Subtle scrollbar inside options list ── */
ul::-webkit-scrollbar {
  width: 4px;
}
ul::-webkit-scrollbar-track {
  background: transparent;
}
ul::-webkit-scrollbar-thumb {
  border-radius: 99px;
  background-color: var(--color-primary-border, rgba(0, 0, 0, 0.15));
}
</style>