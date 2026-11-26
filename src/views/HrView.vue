<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function logout() {
  sessionStorage.removeItem('hrEmail')
  router.push('/login')
}
</script>

<template>
  <div>
    <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold">HR Кабінет</h1>
        <p class="mt-2 text-base-content/60">
          Керування профілем та вакансіями
        </p>
      </div>

      <button class="btn btn-outline btn-error" @click="logout">
        Вийти
      </button>
    </div>

    <div class="mb-6 flex flex-wrap gap-3">
      <RouterLink to="/hr/profile" class="btn btn-outline">
        Мій профіль
      </RouterLink>

      <RouterLink to="/hr/post-vacancy" class="btn btn-primary">
        Додати вакансію
      </RouterLink>
    </div>

    <RouterView />
  </div>
</template>
