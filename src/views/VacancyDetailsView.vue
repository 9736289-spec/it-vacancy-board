<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useVacanciesStore } from '@/stores/vacancies'

const route = useRoute()
const store = useVacanciesStore()

const vacancy = computed(() =>
  store.vacancies.find((item) => item.id === Number(route.params.id)),
)

const similarVacancies = computed(() => {
  if (!vacancy.value) return []

  return store.vacancies
    .filter(
      (item) =>
        item.id !== vacancy.value?.id &&
        (item.company === vacancy.value?.company ||
          item.stack.some((tech) => vacancy.value?.stack.includes(tech))),
    )
    .slice(0, 3)
})
</script>

<template>
  <div v-if="vacancy">
    <RouterLink to="/" class="btn btn-ghost mb-5">
      ← Назад до вакансій
    </RouterLink>

    <div class="card border border-base-content/10 bg-base-200">
      <div class="card-body">
        <div class="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 class="text-3xl font-bold">{{ vacancy.title }}</h1>
            <p class="mt-2 text-primary">{{ vacancy.company }}</p>
          </div>

          <span class="badge badge-outline badge-primary">
            {{ vacancy.employment }}
          </span>
        </div>

        <p class="mt-3 text-2xl font-bold">{{ vacancy.salary }}</p>

        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="tech in vacancy.stack"
            :key="tech"
            class="badge badge-outline"
          >
            {{ tech }}
          </span>
        </div>

        <div class="divider"></div>

        <h2 class="text-xl font-bold">Опис вакансії</h2>
        <p>{{ vacancy.description }}</p>

        <h2 class="mt-5 text-xl font-bold">Обов'язки</h2>
        <ul class="list-disc space-y-2 pl-6">
          <li v-for="item in vacancy.responsibilities" :key="item">
            {{ item }}
          </li>
        </ul>

        <h2 class="mt-5 text-xl font-bold">Вимоги</h2>
        <ul class="list-disc space-y-2 pl-6">
          <li v-for="item in vacancy.requirements" :key="item">
            {{ item }}
          </li>
        </ul>

        <h2 class="mt-5 text-xl font-bold">Умови роботи</h2>
        <ul class="list-disc space-y-2 pl-6">
          <li v-for="item in vacancy.conditions" :key="item">
            {{ item }}
          </li>
        </ul>
      </div>
    </div>

    <section v-if="similarVacancies.length" class="mt-8">
      <h2 class="mb-4 text-2xl font-bold">Схожі вакансії</h2>

      <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="item in similarVacancies"
          :key="item.id"
          :to="`/vacancies/${item.id}`"
          class="card border border-base-content/10 bg-base-200 transition-colors hover:border-primary"
        >
          <div class="card-body">
            <h3 class="card-title">{{ item.title }}</h3>
            <p class="text-primary">{{ item.company }}</p>
            <p class="font-bold">{{ item.salary }}</p>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>

  <div v-else class="py-20 text-center">
    <h1 class="text-5xl font-bold text-primary">404</h1>
    <p class="mt-4 text-xl">Вакансію не знайдено</p>
    <RouterLink to="/" class="btn btn-primary mt-6">
      На головну
    </RouterLink>
  </div>
</template>
