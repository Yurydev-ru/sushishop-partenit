# ⚙️ Автоимпорт всех вложенных компонентов.

Nuxt автоматически импортирует всё, что лежит в /components, включая вложенные папки. Но если ты хочешь убрать префиксы папок, чтобы писать:

<Primary />
<Input />
<ProductCard />

то добавь в nuxt.config.ts:

export default defineNuxtConfig({
  components: [
    {
      path: '~/components',
      pathPrefix: false
    }
  ]
})

Теперь Nuxt НЕ будет добавлять UiFormInput, CardsProductCard и подобных.

🧠 Как Nuxt формирует имена компонентов

Если pathPrefix: true (по умолчанию):

components/ui/form/Input.vue → <UiFormInput />

Если pathPrefix: false:

components/ui/form/Input.vue → <Input />

🛑 Важный нюанс: конфликты имён

Если у тебя есть:

components/ui/form/Input.vue
components/ui/search/Input.vue

и pathPrefix: false, то оба станут <Input />, и Nuxt выберет один из них.

В этом случае лучше:

либо оставить pathPrefix: true

либо переименовать компоненты (FormInput.vue, SearchInput.vue)

🧩 Автоимпорт вложенных директорий с префиксами

Если хочешь сохранить структуру в именах:

<UiFormInput />
<UiButtonPrimary />

то просто используй дефолтное поведение:

export default defineNuxtConfig({
  components: true
})

🧪 Проверка, что автоимпорт работает

Создай компонент:

components/test/Nested.vue

Содержимое:

<template>
  <div>Nested works</div>
</template>

Используй где угодно:

<TestNested />