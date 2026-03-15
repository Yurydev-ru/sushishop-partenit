
### Миксин адаптивного размера текста от $min до $max между $min-vw и $max-vw

```scss
@mixin fluid-type($min-font, $max-font, $min-vw: 320, $max-vw: 1280) {
  font-size: 
  clamp(#{$min-font}px, 
  calc(#{$min-font}px + (#{$max-font} - 
  #{$min-font}) * ((100vw - #{$min-vw}px) / 
  (#{$max-vw} - #{$min-vw}))), 
  #{$max-font}px);
}
```

- **Использование**
```scss
h1 {
  @include fluid-type(20, 48);
}
```

- **Результат**
```scss
h1 {
  font-size: 20px;
}
```

Grid-миксины нужны там, где **Tailwind неудобен**:

* сложные сетки
* динамическое число колонок
* auto-fit / auto-fill
* адаптивные сетки без кучи классов
* reusable layout-компоненты

Tailwind отлично работает в шаблоне, но **SCSS-миксины дают архитектурную гибкость**.

Ниже — **набор production-уровня Grid-миксинов**, который можно использовать в Nuxt + Tailwind 4.

---

# Архитектура файлов

```
assets/
  styles/
    abstracts/
      _breakpoints.scss
      _grid.scss
    main.scss
```

---

# 1. Breakpoints (чтобы совпадали с Tailwind)

Tailwind breakpoints:

| name | width  |
| ---- | ------ |
| sm   | 640px  |
| md   | 768px  |
| lg   | 1024px |
| xl   | 1280px |
| 2xl  | 1536px |

### `_breakpoints.scss`

```scss
$breakpoints: (
  sm: 640px,
  md: 768px,
  lg: 1024px,
  xl: 1280px,
  2xl: 1536px
);

@mixin screen($size) {
  @media (min-width: map-get($breakpoints, $size)) {
    @content;
  }
}
```

---

# 2. Базовый Grid миксин

Самый используемый.

### `_grid.scss`

```scss
@mixin grid(
  $columns: 12,
  $gap: 1rem
) {
  display: grid;
  grid-template-columns: repeat($columns, 1fr);
  gap: $gap;
}
```

### Использование

```scss
.layout {
  @include grid(12, 24px);
}
```

---

# 3. Auto Grid (самый современный)

Это **очень мощная техника**.

Она автоматически строит сетку.

```scss
@mixin grid-auto(
  $min: 250px,
  $gap: 1rem
) {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax($min, 1fr));
  gap: $gap;
}
```

### Использование

```scss
.cards {
  @include grid-auto(280px, 24px);
}
```

Результат:

```
| card | card | card |
| card | card |
```

Количество колонок **адаптируется автоматически**.

---

# 4. Grid Container (центрирование)

Очень удобно для layout.

```scss
@mixin grid-container(
  $max-width: 1200px,
  $padding: 16px
) {
  max-width: $max-width;
  margin-inline: auto;
  padding-inline: $padding;
}
```

### Использование

```scss
.container {
  @include grid-container(1280px, 20px);
}
```

---

# 5. Grid Column span

Аналог `col-span-*` из Tailwind.

```scss
@mixin col($span) {
  grid-column: span $span;
}
```

### Использование

```scss
.sidebar {
  @include col(3);
}

.content {
  @include col(9);
}
```

---

# 6. Responsive Grid

Очень полезный миксин.

```scss
@mixin grid-responsive(
  $sm: 1,
  $md: 2,
  $lg: 3,
  $xl: 4,
  $gap: 1rem
) {
  display: grid;
  gap: $gap;

  grid-template-columns: repeat($sm, 1fr);

  @include screen(md) {
    grid-template-columns: repeat($md, 1fr);
  }

  @include screen(lg) {
    grid-template-columns: repeat($lg, 1fr);
  }

  @include screen(xl) {
    grid-template-columns: repeat($xl, 1fr);
  }
}
```

### Использование

```scss
.products {
  @include grid-responsive(1, 2, 3, 4, 24px);
}
```

Результат:

```
mobile → 1 колонка
tablet → 2
laptop → 3
desktop → 4
```

---

# 7. Holy Grail Layout (идеальный layout)

Часто используется для сайтов.

```scss
@mixin layout-main(
  $sidebar: 280px,
  $gap: 24px
) {
  display: grid;
  grid-template-columns: $sidebar 1fr;
  gap: $gap;
}
```

### Использование

```scss
.page {
  @include layout-main;
}
```

---

# 8. Masonry Grid

Для карточек.

```scss
@mixin masonry(
  $columns: 3,
  $gap: 1rem
) {
  column-count: $columns;
  column-gap: $gap;

  > * {
    break-inside: avoid;
    margin-bottom: $gap;
  }
}
```

---

# 9. Grid Center

Центрирование через Grid.

```scss
@mixin grid-center {
  display: grid;
  place-items: center;
}
```

---

# Пример в Nuxt компоненте

```vue
<template>
  <section class="products">
    <ProductCard v-for="p in 10" />
  </section>
</template>

<style lang="scss" scoped>

.products {
  @include grid-auto(280px, 24px);
}

</style>
```

---

