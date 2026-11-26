<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useVacanciesStore, type Vacancy } from '@/stores/vacancies'

const router = useRouter()
const store = useVacanciesStore()

const title = ref('')
const company = ref(localStorage.getItem('hrCompany') || '')
const stack = ref('')
const employment = ref<Vacancy['employment']>('Full-time')
const salary = ref('')
const description = ref('')
const responsibilities = ref('')
const requirements = ref('')
const conditions = ref('')

function splitList(value: string): string[] {
  return value.split(',').map((item) => item.trim()).filter(Boolean)
}

function publishVacancy() {
  const nextId = Math.max(0, ...store.vacancies.map((item) => item.id)) + 1

  store.vacancies.unshift({
    id: nextId,
    title: title.value.trim(),
    company: company.value.trim(),
    stack: splitList(stack.value),
    employment: employment.value,
    salary: salary.value.trim(),
    description: description.value.trim(),
    responsibilities: splitList(responsibilities.value),
    requirements: splitList(requirements.value),
    conditions: splitList(conditions.value),
  })

  router.push('/')
}
</script>

<template>
  <div class="card border border-base-content/10 bg-base-200">
    <div class="card-body">
      <h2 class="mb-2 text-2xl font-bold">Додати вакансію</h2>
      <p class="mb-5 text-sm text-base-content/60">
        Заповніть інформацію про нову вакансію.
      </p>

      <form class="grid gap-4" @submit.prevent="publishVacancy">
        <div>
          <label class="mb-2 block">Назва вакансії</label>
          <input v-model="title" class="input w-full" required placeholder="Frontend Developer" />
        </div>

        <div>
          <label class="mb-2 block">Компанія</label>
          <input v-model="company" class="input w-full" required placeholder="Назва компанії" />
        </div>

        <div>
          <label class="mb-2 block">Технології (через кому)</label>
          <input v-model="stack" class="input w-full" required placeholder="Vue, TypeScript, CSS" />
        </div>

        <div>
          <label class="mb-2 block">Тип зайнятості</label>
          <select v-model="employment" class="select w-full">
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Freelance">Freelance</option>
          </select>
        </div>

        <div>
          <label class="mb-2 block">Заробітна плата</label>
          <input v-model="salary" class="input w-full" required placeholder="$1500–2500" />
        </div>

        <div>
          <label class="mb-2 block">Опис вакансії</label>
          <textarea v-model="description" class="textarea w-full" required rows="3"></textarea>
        </div>

        <div>
          <label class="mb-2 block">Обов'язки (через кому)</label>
          <textarea v-model="responsibilities" class="textarea w-full" required rows="2"></textarea>
        </div>

        <div>
          <label class="mb-2 block">Вимоги (через кому)</label>
          <textarea v-model="requirements" class="textarea w-full" required rows="2"></textarea>
        </div>

        <div>
          <label class="mb-2 block">Умови роботи (через кому)</label>
          <textarea v-model="conditions" class="textarea w-full" required rows="2"></textarea>
        </div>

        <button type="submit" class="btn btn-primary mt-3">
          Опублікувати вакансію
        </button>
      </form>
    </div>
  </div>
</template>
