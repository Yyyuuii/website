# Система дизайна сайта «Элегия»

## 🎨 Цветовая палитра

### Основные цвета
```css
--color-primary: #5C2222      /* Бордовый - основной цвет бренда */
--color-accent: #D4AF37       /* Золотой - акцентный цвет */
--color-background: #F5F0E6   /* Кремовый - фон */
--color-text-primary: #222222 /* Основной текст */
--color-text-secondary: #555555 /* Вторичный текст */
```

### Применение
- **Заголовки**: `var(--color-primary)` или Tailwind `text-[#5C2222]`
- **Акценты**: `var(--color-accent)` или `text-[#D4AF37]`
- **Фон**: `var(--color-background)` или `bg-[#F5F0E6]`
- **Текст**: `var(--color-text-primary)` или `text-[#222222]`

---

## 📏 Система отступов (8px Grid)

```css
--spacing-1: 8px     /* gap-1 или p-1 */
--spacing-2: 16px    /* gap-2 или p-2 */
--spacing-3: 24px    /* gap-3 или p-3 */
--spacing-4: 32px    /* gap-4 или p-4 */
--spacing-5: 40px    /* gap-5 или p-5 */
--spacing-6: 48px    /* gap-6 или p-6 */
--spacing-8: 64px    /* gap-8 или p-8 */
--spacing-10: 80px   /* gap-10 или p-10 */
--spacing-12: 96px   /* gap-12 или p-12 */
--spacing-16: 128px  /* gap-16 или p-16 */
```

### Использование в Tailwind
- Маленькие отступы: `gap-3` (24px), `p-4` (32px)
- Средние отступы: `py-8` (64px), `px-5` (40px)
- Большие отступы: `py-12` (96px), `px-16` (128px)

### Примеры
```jsx
// Карточка товара
<div className="p-6 gap-4">

// Секция
<section className="py-12 px-5">

// Контейнер
<div className="px-4 md:px-10">
```

---

## 📝 Типографика

### Размеры шрифтов
```css
--font-size-xs: 14px    /* Мелкий текст */
--font-size-sm: 16px    /* Навигация */
--font-size-base: 17px  /* Основной текст */
--font-size-lg: 20px    /* Крупный текст */
--font-size-xl: 24px    /* Подзаголовки */
--font-size-2xl: 26px   /* H3 */
--font-size-3xl: 34px   /* H2 (мобильные) */
--font-size-4xl: 40px   /* H2 (десктоп) */
--font-size-5xl: 48px   /* H1 (десктоп) */
```

### Шрифты
- **Заголовки**: `font-family: 'Cormorant Garamond', serif`
- **Основной текст**: `font-family: 'Montserrat', sans-serif`
- **Декоративный**: `font-family: 'Great Vibes', cursive`

### HTML элементы (автоматическая стилизация)
```html
<h1>Размер 48px, bold italic, цвет primary</h1>
<h2>Размер 40px, bold, цвет primary</h2>
<h3>Размер 26px, semibold, цвет primary</h3>
<p>Размер 17px, line-height 1.75, цвет text-primary</p>
```

### Tailwind классы
```jsx
// Не используйте font-size классы для базовых элементов!
// ❌ Неправильно
<h1 className="text-5xl font-bold">

// ✅ Правильно (используется стиль из globals.css)
<h1>Заголовок</h1>

// ✅ Можно для кастомных элементов
<div className="text-lg font-semibold">
```

---

## 🔘 Кнопки и интерактивные элементы

### Готовые классы

#### Базовая кнопка
```html
<button class="btn">
  Базовая кнопка
</button>
```
Стили: `padding: 16px 32px`, `border-radius: 8px`, `min-height: 48px`, `transition: 300ms`

#### Основная кнопка
```html
<button class="btn btn-primary">
  Основная кнопка
</button>
```
Цвет: бордовый (#5C2222), при hover: темнее

#### Акцентная кнопка
```html
<button class="btn btn-accent">
  Акцентная кнопка
</button>
```
Цвет: золотой (#D4AF37), при hover: темнее

### Tailwind альтернатива
```jsx
<button className="px-8 py-4 bg-[#5C2222] text-white rounded-lg 
                   hover:bg-[#4a1b1b] transition-all duration-300 
                   hover:-translate-y-0.5 hover:shadow-lg
                   min-h-[48px]">
  Кнопка
</button>
```

### Hover эффекты
- **Трансформация**: `translateY(-2px)` или `scale(1.05)`
- **Тень**: `box-shadow: var(--shadow-md)`
- **Цвет**: переход на более тёмный/светлый оттенок
- **Transition**: `300ms ease` (--transition-base)

---

## 🎴 Карточки

### Базовая карточка
```html
<div class="card">
  Содержимое карточки
</div>
```
Стили: `background: white`, `border-radius: 12px`, `padding: 24px`, `shadow-sm`

### С hover эффектом
При наведении:
- Тень увеличивается до `shadow-lg`
- Трансформация `translateY(-4px)`
- Transition `300ms ease`

### Tailwind альтернатива
```jsx
<div className="bg-white rounded-lg p-6 shadow-sm 
                hover:shadow-lg hover:-translate-y-1 
                transition-all duration-300">
  Карточка товара
</div>
```

---

## 📐 Border Radius

```css
--radius-sm: 4px    /* Мелкие элементы */
--radius-md: 8px    /* Кнопки, поля ввода */
--radius-lg: 12px   /* Карточки */
--radius-xl: 16px   /* Модальные окна */
```

### Tailwind
- `rounded-sm` (4px)
- `rounded-md` (8px)
- `rounded-lg` (12px)
- `rounded-xl` (16px)

---

## 🌊 Тени

```css
--shadow-sm: 0 1px 2px 0 rgba(92, 34, 34, 0.05)
--shadow-md: 0 4px 6px -1px rgba(92, 34, 34, 0.1)
--shadow-lg: 0 10px 15px -3px rgba(92, 34, 34, 0.1)
```

### Применение
- **Карточки в покое**: `shadow-sm`
- **Карточки при hover**: `shadow-lg`
- **Кнопки при hover**: `shadow-md`
- **Модальные окна**: `shadow-lg`

### Tailwind
```jsx
<div className="shadow-sm hover:shadow-lg">
```

---

## ⏱️ Transitions

```css
--transition-fast: 150ms ease    /* Мелкие изменения */
--transition-base: 300ms ease    /* Стандарт */
--transition-slow: 500ms ease    /* Медленные анимации */
```

### Использование
```jsx
// Быстрый transition
<button className="transition-all duration-150">

// Стандартный transition (рекомендуется)
<button className="transition-all duration-300">

// Медленный transition
<div className="transition-all duration-500">
```

---

## 📱 Адаптивность

### Breakpoints
```css
sm: 640px   /* Телефоны горизонтально */
md: 768px   /* Планшеты */
lg: 1024px  /* Ноутбуки */
xl: 1280px  /* Большие экраны */
```

### Паттерны использования

#### Отступы контейнера
```jsx
<div className="px-4 md:px-10">
  // 16px на мобильных, 40px на планшетах+
</div>
```

#### Секции
```jsx
<section className="py-16 md:py-24">
  // 64px на мобильных, 96px на планшетах+
</section>
```

#### Колонки
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  // 1 колонка на мобильных
  // 2 колонки на планшетах
  // 3 колонки на десктопе
</div>
```

#### Типографика
```jsx
<h1 className="text-3xl md:text-5xl">
  // 38px на мобильных, 48px на десктопе (через globals.css)
</h1>
```

---

## 🎯 Специальные классы

### Секция с единообразными отступами
```html
<section class="section-spacing">
  // py-24 на десктопе, py-16 на мобильных
</section>
```

### Интерактивный элемент
```html
<div class="interactive-element">
  // transition: 300ms, cursor: pointer, hover: translateY(-2px)
</div>
```

### Разделитель секций
```html
<div class="section-divider"></div>
// Тонкая линия с gradient эффектом
```

### Скрыть для screen readers
```html
<span class="sr-only">Текст только для screen readers</span>
```

---

## ♿ Доступность

### Минимальные размеры
- **Touch targets**: минимум 48x48px на мобильных
- **Текст**: минимум 14px (--font-size-xs)
- **Контраст**: минимум 4.5:1 для основного текста

### Focus states
```css
*:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}
```

### ARIA labels
```jsx
// Всегда добавляйте aria-label для иконок и кнопок без текста
<button aria-label="Открыть меню">
  <MenuIcon />
</button>

// Используйте aria-current для активных элементов
<a aria-current="page">Главная</a>
```

---

## 🚀 Примеры использования

### Карточка товара
```jsx
<div className="bg-white rounded-lg overflow-hidden shadow-sm 
                hover:shadow-lg hover:-translate-y-1 
                transition-all duration-300 cursor-pointer">
  <div className="relative">
    <img src={product.image} alt={product.name} 
         className="w-full h-80 object-cover" />
    {/* Водяной знак */}
    <div className="absolute bottom-4 right-4 opacity-60">
      <ElegiaLogo />
    </div>
  </div>
  <div className="p-6">
    <h3 className="mb-2">{product.name}</h3>
    <p className="text-[#555555] mb-4">{product.description}</p>
    <button className="btn btn-primary w-full">
      Подробнее
    </button>
  </div>
</div>
```

### Секция с заголовком
```jsx
<section id="new-arrivals" className="py-24 px-4 md:px-10 bg-[#F5F0E6]">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-center mb-12">Новые поступления</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Карточки товаров */}
    </div>
  </div>
</section>
```

### Кнопка с иконкой
```jsx
<button className="btn btn-accent inline-flex items-center gap-2">
  <span>Смотреть коллекцию</span>
  <ChevronRight size={20} />
</button>
```

---

## 📋 Чек-лист перед коммитом

- [ ] Все отступы кратны 8px
- [ ] Используются CSS-переменные вместо хардкода
- [ ] Все интерактивные элементы имеют hover состояние
- [ ] Touch targets >= 48x48px на мобильных
- [ ] Добавлены aria-labels где необходимо
- [ ] Проверена адаптивность на всех breakpoints
- [ ] Transitions используют --transition-base (300ms)
- [ ] Контрастность текста соответствует WCAG AA
- [ ] Не используются font-size классы для h1, h2, h3, p
- [ ] Все цвета из утверждённой палитры

---

**Дата создания:** 28 ноября 2025  
**Версия:** 1.0  
**Автор:** Команда разработки «Элегия»
