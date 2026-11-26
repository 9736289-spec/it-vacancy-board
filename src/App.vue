<template>
  <div data-theme="night" class="min-h-screen bg-base-300 text-base-content">
    <header class="border-b border-base-content/10 bg-base-200">
      <div class="navbar mx-auto max-w-6xl px-5">
        <div class="flex-1">
          <RouterLink to="/" class="text-2xl font-bold text-primary">
            DevHire
          </RouterLink>
        </div>

        <nav class="flex gap-2">
          <RouterLink to="/" class="btn btn-ghost">
            Вакансії
          </RouterLink>

          <RouterLink to="/hr" class="btn btn-primary">
            HR Кабінет
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-5 py-8">
      <RouterView />
    </main>
  </div>
</template>
