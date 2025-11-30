# Быстрая справка по системе дизайна «Элегия»

## 🎨 Цвета
```css
Primary:   #5C2222  (бордовый)
Accent:    #D4AF37  (золотой)
Background: #F5F0E6 (кремовый)
Text:      #222222  (основной)
           #555555  (вторичный)
```

## 📏 Отступы (8px Grid)
```
8px   16px  24px  32px  40px  48px  64px  80px  96px  128px
p-1   p-2   p-3   p-4   p-5   p-6   p-8   p-10  p-12  p-16
```

## 📝 Типографика
```
H1:    48px (text-5xl)  - bold italic
H2:    40px (text-4xl)  - bold
H3:    26px (text-2xl)  - semibold
Body:  17px (text-base) - normal
Small: 16px (text-sm)   - normal
```

## 🔘 Готовые классы

### Кнопки
```html
<button class="btn">Базовая</button>
<button class="btn btn-primary">Основная</button>
<button class="btn btn-accent">Акцентная</button>
```

### Карточки
```html
<div class="card">
  Контент карточки
</div>
```

### Секции
```html
<section class="section-spacing">
  Секция с единообразными отступами
</section>
```

### Интерактивные элементы
```html
<div class="interactive-element">
  Элемент с hover-эффектом
</div>
```

## 📱 Breakpoints
```
sm:  640px   (телефоны горизонтально)
md:  768px   (планшеты)
lg:  1024px  (ноутбуки)
xl:  1280px  (большие экраны)
```

## 🎯 Адаптивные паттерны

### Контейнер
```html
<div class="px-4 md:px-10">
```

### Сетка
```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

### Секция
```html
<section class="py-16 md:py-24 px-4 md:px-10">
```

## 🌊 Тени
```css
shadow-sm  - лёгкая (карточки в покое)
shadow-md  - средняя (hover кнопок)
shadow-lg  - сильная (hover карточек, модалки)
```

## ⏱️ Transitions
```html
duration-150  - быстро (150ms)
duration-300  - стандарт (300ms) ⭐
duration-500  - медленно (500ms)
```

## ♿ Доступность

### Минимальные размеры
```html
<button class="min-h-[48px] min-w-[48px]">
```

### ARIA labels
```html
<button aria-label="Закрыть меню">
  <MenuIcon />
</button>
```

### Focus states
```
Автоматически: 3px золотое кольцо при :focus-visible
```

## 📦 Импорты

### Компоненты
```tsx
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ElegiaLogo } from './components/ElegiaLogo'
import { Logo } from './components/Logo'
```

### UI
```tsx
import { Button } from './components/ui/button'
import { Card } from './components/ui/card'
```

### Иконки
```tsx
import { Menu, X, ChevronRight } from 'lucide-react'
```

## 📚 Документация

- **[DESIGN_SYSTEM.md](./guidelines/DESIGN_SYSTEM.md)** - Полная система дизайна
- **[USAGE_GUIDE.md](./guidelines/USAGE_GUIDE.md)** - Руководство по использованию
- **[DESIGN_CHECKLIST_REPORT.md](./DESIGN_CHECKLIST_REPORT.md)** - Отчёт по проверке

## ✅ Чек-лист перед коммитом

- [ ] Отступы кратны 8px
- [ ] Используются CSS-переменные
- [ ] Hover-эффекты на интерактивных элементах
- [ ] Touch targets >= 48x48px
- [ ] ARIA labels добавлены
- [ ] Адаптивность проверена
- [ ] Transitions = 300ms
- [ ] Контрастность WCAG AA
- [ ] Не переопределены h1, h2, h3, p стили

## 🚀 Быстрый старт

### 1. Секция с карточками
```tsx
<section className="py-24 px-4 md:px-10 bg-[#F5F0E6]">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-center mb-12">Заголовок</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="card">Карточка 1</div>
      <div className="card">Карточка 2</div>
      <div className="card">Карточка 3</div>
    </div>
  </div>
</section>
```

### 2. Кнопка с иконкой
```tsx
<button className="btn btn-primary inline-flex items-center gap-2">
  <span>Текст</span>
  <ChevronRight size={20} />
</button>
```

### 3. Модальное окно
```tsx
<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
  <div className="bg-white rounded-xl p-8 max-w-2xl w-full shadow-lg">
    <h2>Заголовок</h2>
    <p>Контент</p>
    <button className="btn btn-primary">Закрыть</button>
  </div>
</div>
```

## 💡 Полезные команды

```bash
# Запуск dev сервера
npm run dev

# Билд проекта
npm run build

# Проверка типов
npm run type-check

# Линтинг
npm run lint
```

---

**Версия:** 1.0  
**Дата:** 28 ноября 2025  

> 💡 **Совет:** Добавьте эту страницу в закладки для быстрого доступа к справочной информации.
