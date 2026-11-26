<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const email = ref('')

function login() {
  const value = email.value.trim()

  if (!value) return

  sessionStorage.setItem('hrEmail', value)

  const redirect = route.query.redirect
  router.push(typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//') ? redirect : '/hr')
}
</script>

<template>
  <div class="mx-auto max-w-md">
    <div class="card border border-base-content/10 bg-base-200 shadow-lg">
      <div class="card-body">
        <h1 class="mb-2 text-2xl font-bold">Вхід для HR</h1>

        <p class="mb-4 text-sm text-base-content/60">
          Увійдіть, щоб керувати вакансіями та профілем.
        </p>

        <form class="space-y-4" @submit.prevent="login">
          <div>
            <label for="email" class="mb-2 block text-sm">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="hr@example.com"
              class="input w-full"
              required
            />
          </div>

          <button type="submit" class="btn btn-primary w-full">
            Увійти
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
