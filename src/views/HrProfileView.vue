<script setup lang="ts">
import { ref } from 'vue'

const name = ref(localStorage.getItem('hrName') || '')
const company = ref(localStorage.getItem('hrCompany') || '')
const photo = ref(localStorage.getItem('hrPhoto') || '')
const contacts = ref(localStorage.getItem('hrContacts') || '')
const saved = ref(false)

function saveProfile() {
  localStorage.setItem('hrName', name.value)
  localStorage.setItem('hrCompany', company.value)
  localStorage.setItem('hrPhoto', photo.value)
  localStorage.setItem('hrContacts', contacts.value)

  saved.value = true
}
</script>

<template>
  <div class="card border border-base-content/10 bg-base-200">
    <div class="card-body">
      <h2 class="card-title mb-4 text-2xl">Мій профіль</h2>

      <form class="space-y-4" @submit.prevent="saveProfile">
        <div>
          <label for="name" class="mb-2 block">Ім'я</label>
          <input
            id="name"
            v-model="name"
            class="input w-full"
            placeholder="Ваше ім'я"
            required
          />
        </div>

        <div>
          <label for="company" class="mb-2 block">Компанія</label>
          <input
            id="company"
            v-model="company"
            class="input w-full"
            placeholder="Назва компанії"
            required
          />
        </div>

        <div>
          <label for="photo" class="mb-2 block">Фото (посилання)</label>
          <input
            id="photo"
            v-model="photo"
            type="url"
            class="input w-full"
            placeholder="https://example.com/photo.jpg"
          />
        </div>

        <img
          v-if="photo"
          :src="photo"
          alt="Фото HR"
          class="h-24 w-24 rounded-full object-cover"
        />

        <div>
          <label for="contacts" class="mb-2 block">Контакти</label>
          <input
            id="contacts"
            v-model="contacts"
            class="input w-full"
            placeholder="Email або телефон"
            required
          />
        </div>

        <button type="submit" class="btn btn-primary">
          Зберегти профіль
        </button>

        <p v-if="saved" class="text-success">
          Профіль успішно збережено!
        </p>
      </form>
    </div>
  </div>
</template>
