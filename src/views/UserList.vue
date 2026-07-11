<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { getUsers, deleteUser } from '../services/userService'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const users = ref([])
const isLoading = ref(true)
const errorMsg = ref('')
const searchQuery = ref('')

const showConfirm = ref(false)
const userToDelete = ref(null)
const isDeleting = ref(false)

const fetchUsers = async () => {
  isLoading.value = true
  errorMsg.value = ''
  try {
    const res = await getUsers()
    users.value = res.data
  } catch (err) {
    errorMsg.value =
      'Gagal mengambil data user. Pastikan URL MockAPI di src/services/api.js sudah benar.'
  } finally {
    isLoading.value = false
  }
}

const filteredUsers = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return users.value
  return users.value.filter(
    (u) =>
      u.name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q)
  )
})

const askDelete = (user) => {
  userToDelete.value = user
  showConfirm.value = true
}

const cancelDelete = () => {
  showConfirm.value = false
  userToDelete.value = null
}

const confirmDelete = async () => {
  if (!userToDelete.value) return
  isDeleting.value = true
  try {
    await deleteUser(userToDelete.value.id)
    users.value = users.value.filter((u) => u.id !== userToDelete.value.id)
  } catch (err) {
    errorMsg.value = 'Gagal menghapus user. Silakan coba lagi.'
  } finally {
    isDeleting.value = false
    showConfirm.value = false
    userToDelete.value = null
  }
}

const initials = (name = '') =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

onMounted(fetchUsers)
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-800">Daftar User</h1>
        <p class="text-sm text-slate-500 mt-1">
          Kelola data pengguna yang tersimpan di MockAPI.
        </p>
      </div>
      <RouterLink
        to="/add"
        class="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        Tambah User
      </RouterLink>
    </div>

    <!-- Search -->
    <div class="mb-6">
      <div class="relative max-w-sm">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari nama atau email..."
          class="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>
    </div>

    <!-- Error -->
    <div
      v-if="errorMsg"
      class="mb-6 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3"
    >
      {{ errorMsg }}
    </div>

    <!-- Loading skeleton -->
    <div v-if="isLoading" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="n in 6"
        :key="n"
        class="animate-pulse bg-white rounded-xl border border-slate-200 p-5 h-32"
      >
        <div class="h-4 bg-slate-200 rounded w-2/3 mb-3"></div>
        <div class="h-3 bg-slate-200 rounded w-1/2 mb-2"></div>
        <div class="h-3 bg-slate-200 rounded w-1/3"></div>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-else-if="filteredUsers.length === 0"
      class="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300"
    >
      <p class="text-slate-500 text-sm">
        {{ searchQuery ? 'Tidak ada user yang cocok dengan pencarian.' : 'Belum ada data user.' }}
      </p>
      <RouterLink
        v-if="!searchQuery"
        to="/add"
        class="inline-block mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-700"
      >
        + Tambah user pertama
      </RouterLink>
    </div>

    <!-- User grid -->
    <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="user in filteredUsers"
        :key="user.id"
        class="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow flex flex-col"
      >
        <div class="flex items-center gap-3 mb-3">
          <div
            class="w-11 h-11 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold text-sm shrink-0"
          >
            {{ initials(user.name) }}
          </div>
          <div class="min-w-0">
            <p class="font-semibold text-slate-800 truncate">{{ user.name }}</p>
            <p class="text-xs text-slate-500 truncate">{{ user.email }}</p>
          </div>
        </div>

        <div class="text-xs text-slate-500 mb-4 space-y-1">
          <p v-if="user.phone">📞 {{ user.phone }}</p>
          <p v-if="user.role">🏷️ {{ user.role }}</p>
        </div>

        <div class="mt-auto flex gap-2 pt-3 border-t border-slate-100">
          <RouterLink
            :to="`/edit/${user.id}`"
            class="flex-1 text-center text-xs font-medium text-indigo-600 hover:bg-indigo-50 rounded-md py-1.5 transition-colors"
          >
            Edit
          </RouterLink>
          <button
            class="flex-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded-md py-1.5 transition-colors"
            @click="askDelete(user)"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>

    <ConfirmDialog
      :show="showConfirm"
      title="Hapus User"
      :message="`Yakin ingin menghapus ${userToDelete?.name}?`"
      @cancel="cancelDelete"
      @confirm="confirmDelete"
    />
  </div>
</template>
