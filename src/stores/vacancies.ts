import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface Vacancy {
  id: number
  title: string
  company: string
  stack: string[]
  employment: 'Full-time' | 'Part-time' | 'Freelance'
  salary: string
  description: string
  responsibilities: string[]
  requirements: string[]
  conditions: string[]
}

export const useVacanciesStore = defineStore('vacancies', () => {
  const vacancies = ref<Vacancy[]>([
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'SoftServe',
      stack: ['Vue', 'TypeScript', 'Tailwind'],
      employment: 'Full-time',
      salary: '$1800–3000',
      description: 'Розробка сучасних вебзастосунків.',
      responsibilities: ['Створення інтерфейсів', 'Робота з API'],
      requirements: ['Vue 3', 'TypeScript'],
      conditions: ['Віддалена робота', 'Гнучкий графік'],
    },
    {
      id: 2,
      title: 'Backend Developer',
      company: 'EPAM',
      stack: ['Node.js', 'Express', 'PostgreSQL'],
      employment: 'Full-time',
      salary: '$2000–3500',
      description: 'Розробка серверної частини вебзастосунків.',
      responsibilities: ['Створення REST API', 'Робота з базами даних'],
      requirements: ['Node.js', 'SQL'],
      conditions: ['Медичне страхування', 'Віддалена робота'],
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      company: 'Genesis',
      stack: ['Figma', 'UI', 'UX'],
      employment: 'Part-time',
      salary: '$900–1600',
      description: 'Проєктування інтерфейсів цифрових продуктів.',
      responsibilities: ['Створення макетів', 'Прототипування'],
      requirements: ['Figma', 'Розуміння UX'],
      conditions: ['Гнучкий графік', 'Робота в команді'],
    },
    {
      id: 4,
      title: 'React Developer',
      company: 'SoftServe',
      stack: ['React', 'JavaScript', 'Redux'],
      employment: 'Freelance',
      salary: '$1200–2500',
      description: 'Розробка клієнтських вебзастосунків.',
      responsibilities: ['Розробка компонентів', 'Оптимізація інтерфейсів'],
      requirements: ['React', 'JavaScript'],
      conditions: ['Віддалена співпраця', 'Гнучкі години'],
    },
  ])

  function addVacancy(vacancy: Omit<Vacancy, 'id'>) {
    const nextId = Math.max(0, ...vacancies.value.map((item) => item.id)) + 1

    vacancies.value.unshift({
      id: nextId,
      ...vacancy,
    })
  }

  return { vacancies, addVacancy }
})
