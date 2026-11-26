<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useVacanciesStore } from '@/stores/vacancies'

const store = useVacanciesStore()
const route = useRoute()
const router = useRouter()

const search = computed({
  get: () => String(route.query.search ?? ''),
  set: (value: string) => {
    router.replace({
      query: { ...route.query, search: value || undefined, page: undefined },
    })
  },
})

const employment = computed({
  get: () => String(route.query.employment ?? ''),
  set: (value: string) => {
    router.replace({
      query: { ...route.query, employment: value || undefined, page: undefined },
    })
  },
})

const page = computed(() => Math.max(1, Number(route.query.page) || 1))
const pageSize = 3

const filteredVacancies = computed(() =>
  store.vacancies.filter((vacancy) => {
    const matchesSearch = vacancy.title.toLowerCase().includes(search.value.toLowerCase())
    const matchesEmployment = !employment.value || vacancy.employment === employment.value

    return matchesSearch && matchesEmployment
  }),
)

const totalPages = computed(() => Math.max(1, Math.ceil(filteredVacancies.value.length / pageSize)))

const currentPage = computed(() => Math.min(page.value, totalPages.value))

const visibleVacancies = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredVacancies.value.slice(start, start + pageSize)
})

function changePage(nextPage: number) {
  router.push({
    query: {
      ...route.query,
      page: nextPage === 1 ? undefined : String(nextPage),
    },
  })
}
</script>

<template>
  <section class="mb-8 rounded-2xl border border-primary/20 bg-base-200 p-8">
    <span class="badge badge-outline badge-primary mb-4">IT Career Platform</span>

    <h1 class="text-4xl font-bold">
      Знайди роботу <span class="text-primary">своєї мрії</span>
    </h1>

    <p class="mt-3 text-base-content/60">
      Актуальні вакансії IT-компаній. Знайди можливість для свого розвитку.
    </p>

    <div class="mt-6 flex gap-3">
      <div class="rounded-xl bg-base-300 px-5 py-3">
        <p class="text-2xl font-bold text-primary">{{ store.vacancies.length }}</p>
        <p class="text-xs text-base-content/60">Вакансій</p>
      </div>
    </div>
  </section>

  <section>
    <h2 class="mb-5 text-2xl font-bold">Відкриті вакансії</h2>

    <div class="mb-5 flex flex-col gap-3 rounded-xl bg-base-200 p-4 md:flex-row">
      <input
        v-model="search"
        type="search"
        placeholder="Пошук за назвою вакансії..."
        class="input w-full"
      />

      <select v-model="employment" class="select w-full md:w-64">
        <option value="">Усі типи зайнятості</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Freelance">Freelance</option>
      </select>
    </div>

    <p class="mb-4 text-sm text-base-content/60">
      Знайдено вакансій: {{ filteredVacancies.length }}
    </p>

    <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="vacancy in visibleVacancies"
        :key="vacancy.id"
        class="card border border-base-content/10 bg-base-200 shadow-sm"
      >
        <div class="card-body">
          <div class="flex items-start justify-between gap-3">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-xl font-bold text-primary">
              {{ vacancy.company.charAt(0) }}
            </div>
            <span class="badge badge-outline badge-primary">
              {{ vacancy.employment }}
            </span>
          </div>

          <h3 class="card-title mt-3">{{ vacancy.title }}</h3>
          <p class="text-sm text-primary">{{ vacancy.company }}</p>

          <div class="my-3 flex flex-wrap gap-2">
            <span
              v-for="tech in vacancy.stack"
              :key="tech"
              class="badge badge-outline"
            >
              {{ tech }}
            </span>
          </div>

          <p class="text-sm text-base-content/60">{{ vacancy.description }}</p>

          <div class="card-actions mt-4 items-center justify-between">
            <span class="font-bold">{{ vacancy.salary }}</span>

            <RouterLink
              :to="`/vacancies/${vacancy.id}`"
              class="btn btn-primary btn-sm"
            >
              Детальніше
            </RouterLink>
          </div>
        </div>
      </article>
    </div>

    <p
      v-if="filteredVacancies.length === 0"
      class="rounded-xl bg-base-200 p-8 text-center text-base-content/60"
    >
      За вашим запитом вакансій не знайдено.
    </p>

    <div v-if="totalPages > 1" class="mt-8 flex justify-center">
      <div class="join">
        <button
          v-for="number in totalPages"
          :key="number"
          class="join-item btn"
          :class="{ 'btn-primary': currentPage === number }"
          @click="changePage(number)"
        >
          {{ number }}
        </button>
      </div>
    </div>
  </section>
</template>
