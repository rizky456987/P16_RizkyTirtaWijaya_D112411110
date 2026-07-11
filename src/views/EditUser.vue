<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { getUserById, updateUser } from '../services/userService'

const router = useRouter()
const route = useRoute()
const userId = route.params.id

const form = reactive({
  name: '',
  email: '',
  phone: '',
  role: 'user',
})

const errors = reactive({
  name: '',
  email: '',
})

const isLoading = ref(true)
const isSubmitting = ref(false)
const loadError = ref('')
const submitError = ref('')
const submitSuccess = ref(false)

const fetchUser = async () => {
  isLoading.value = true
  loadError.value = ''
  try {
    const res = await getUserById(userId)
    form.name = res.data.name || ''
    form.email = res.data.email || ''
    form.phone = res.data.phone || ''
    form.role = res.data.role || 'user'
  } catch (err) {
    loadError.value = 'Gagal mengambil data user. Periksa koneksi atau ID user.'
  } finally {
    isLoading.value = false
  }
}

const validate = () => {
  errors.name = form.name.trim() ? '' : 'Nama wajib diisi'
  errors.email = /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Email tidak valid'
  return !errors.name && !errors.email
}

const handleSubmit = async () => {
  submitError.value = ''
  submitSuccess.value = false
  if (!validate()) return

  isSubmitting.value = true
  try {
    await updateUser(userId, {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      role: form.role,
    })
    submitSuccess.value = true
    setTimeout(() => router.push('/'), 900)
  } catch (err) {
    submitError.value = 'Gagal memperbarui user. Periksa koneksi atau URL MockAPI kamu.'
  } finally {
    isSubmitting.value = false
  }
}

onMounted(fetchUser)
</script>

<template>
  <div class="max-w-lg mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-slate-800">Edit User</h1>
      <p class="text-sm text-slate-500 mt-1">
        Perbarui data user yang tersimpan di MockAPI.
      </p>
    </div>

    <!-- Loading state -->
    <div
      v-if="isLoading"
      class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm animate-pulse space-y-4"
    >
      <div class="h-4 bg-slate-200 rounded w-1/3"></div>
      <div class="h-10 bg-slate-200 rounded"></div>
      <div class="h-4 bg-slate-200 rounded w-1/3"></div>
      <div class="h-10 bg-slate-200 rounded"></div>
    </div>

    <!-- Load error -->
    <div
      v-else-if="loadError"
      class="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3"
    >
      {{ loadError }}
    </div>

    <form
      v-else
      @submit.prevent="handleSubmit"
      class="bg-white rounded-xl border border-slate-200 p-6 space-y-5 shadow-sm"
    >
      <!-- Name -->
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap</label>
        <input
          v-model="form.name"
          type="text"
          placeholder="Contoh: Budi Santoso"
          class="w-full px-3 py-2.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          :class="errors.name ? 'border-red-400' : 'border-slate-300'"
        />
        <p v-if="errors.name" class="text-xs text-red-500 mt-1">{{ errors.name }}</p>
      </div>

      <!-- Email -->
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="Contoh: budi@email.com"
          class="w-full px-3 py-2.5 text-sm rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          :class="errors.email ? 'border-red-400' : 'border-slate-300'"
        />
        <p v-if="errors.email" class="text-xs text-red-500 mt-1">{{ errors.email }}</p>
      </div>

      <!-- Phone -->
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1.5">No. Telepon (opsional)</label>
        <input
          v-model="form.phone"
          type="text"
          placeholder="Contoh: 081234567890"
          class="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      <!-- Role -->
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
        <select
          v-model="form.role"
          class="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <!-- Feedback -->
      <div v-if="submitError" class="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">
        {{ submitError }}
      </div>
      <div v-if="submitSuccess" class="rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3">
        User berhasil diperbarui! Mengalihkan ke daftar user...
      </div>

      <!-- Actions -->
      <div class="flex flex-col-reverse sm:flex-row gap-3 pt-2">
        <RouterLink
          to="/"
          class="flex-1 text-center px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Batal
        </RouterLink>
        <button
          type="submit"
          :disabled="isSubmitting"
          class="flex-1 px-4 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {{ isSubmitting ? 'Menyimpan...' : 'Simpan Perubahan' }}
        </button>
      </div>
    </form>
  </div>
</template>
