<script setup>
defineProps({
  show: Boolean,
  title: { type: String, default: 'Konfirmasi' },
  message: { type: String, default: 'Apakah kamu yakin?' },
})
const emit = defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div
    v-if="show"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
  >
    <div class="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
      <h3 class="text-lg font-semibold text-slate-800">{{ title }}</h3>
      <p class="mt-2 text-sm text-slate-500">{{ message }}</p>
      <div class="mt-6 flex justify-end gap-3">
        <button
          class="px-4 py-2 text-sm font-medium rounded-md text-slate-600 hover:bg-slate-100"
          @click="emit('cancel')"
        >
          Batal
        </button>
        <button
          class="px-4 py-2 text-sm font-medium rounded-md bg-red-600 text-white hover:bg-red-700"
          @click="emit('confirm')"
        >
          Hapus
        </button>
      </div>
    </div>
  </div>
</template>
