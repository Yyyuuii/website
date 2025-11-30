# Руководство по использованию системы дизайна «Элегия»

## 📚 Содержание
1. [Быстрый старт](#быстрый-старт)
2. [Основные принципы](#основные-принципы)
3. [Частые ошибки](#частые-ошибки)
4. [Best Practices](#best-practices)
5. [FAQ](#faq)

---

## 🚀 Быстрый старт

### Шаг 1: Импорт глобальных стилей
```tsx
// Убедитесь, что globals.css импортирован в App.tsx
import './styles/globals.css'
```

### Шаг 2: Используйте готовые компоненты
```tsx
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ElegiaLogo } from './components/ElegiaLogo'
```

### Шаг 3: Применяйте CSS-переменные
```tsx
// В JSX
<div style={{ color: 'var(--color-primary)' }}>

// В CSS/Tailwind
<div className="text-[#5C2222]">
```

---

## 🎯 Основные принципы

### 1. Используйте систему отступов (8px Grid)

**✅ Правильно:**
```tsx
<div className="p-4 gap-6 mb-8">
  // padding: 32px, gap: 48px, margin-bottom: 64px
</div>
```

**❌ Неправильно:**
```tsx
<div className="p-5 gap-7 mb-9">
  // Не кратно 8px
</div>
```

### 2. Не переопределяйте типографику базовых элементов

**✅ Правильно:**
```tsx
<h1>Заголовок страницы</h1>
// Автоматически применится стиль из globals.css
```

**❌ Неправильно:**
```tsx
<h1 className="text-5xl font-bold">
  // Переопределяет стиль из globals.css
</h1>
```

**✅ Исключение для кастомных элементов:**
```tsx
<div className="text-lg font-semibold">
  // Это не базовый элемент, можно использовать
</div>
```

### 3. Всегда добавляйте hover-эффекты

**✅ Правильно:**
```tsx
<button className="btn btn-primary hover:-translate-y-0.5 hover:shadow-lg">
  Кнопка
</button>
```

**❌ Неправильно:**
```tsx
<button className="bg-[#5C2222] text-white px-8 py-4">
  // Нет hover-эффекта
</button>
```

### 4. Обеспечьте минимальные размеры touch targets

**✅ Правильно:**
```tsx
<button className="btn min-h-[48px] min-w-[48px]">
  <MenuIcon />
</button>
```

**❌ Неправильно:**
```tsx
<button className="p-2">
  // Слишком маленькая область нажатия
  <MenuIcon />
</button>
```

---

## ⚠️ Частые ошибки

### Ошибка 1: Хардкод цветов вместо переменных

**❌ Плохо:**
```tsx
<div style={{ backgroundColor: '#5C2222' }}>
```

**✅ Хорошо:**
```tsx
<div style={{ backgroundColor: 'var(--color-primary)' }}>
// или
<div className="bg-[#5C2222]">
```

### Ошибка 2: Несогласованные отступы

**❌ Плохо:**
```tsx
<div className="mt-7 mb-9 px-11">
  // Не кратно 8px
</div>
```

**✅ Хорошо:**
```tsx
<div className="mt-8 mb-8 px-10">
  // Кратно 8px: 64px, 64px, 80px
</div>
```

### Ошибка 3: Отсутствие адаптивности

**❌ Плохо:**
```tsx
<div className="grid grid-cols-3 gap-6">
  // Фиксированные 3 колонки на всех экранах
</div>
```

**✅ Хорошо:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  // Адаптивные колонки
</div>
```

### Ошибка 4: Забыли про доступность

**❌ Плохо:**
```tsx
<button onClick={handleClick}>
  <XIcon />
</button>
```

**✅ Хорошо:**
```tsx
<button 
  onClick={handleClick}
  aria-label="Закрыть"
  className="min-h-[48px] min-w-[48px]"
>
  <XIcon />
</button>
```

### Ошибка 5: Отсутствие transitions

**❌ Плохо:**
```tsx
<div className="hover:bg-[#5C2222]">
  // Резкое изменение цвета
</div>
```

**✅ Хорошо:**
```tsx
<div className="hover:bg-[#5C2222] transition-all duration-300">
  // Плавное изменение
</div>
```

---

## 🏆 Best Practices

### 1. Структура компонента

```tsx
import { useState } from 'react';
import { ElegiaLogo } from './ElegiaLogo';

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  onSelect: () => void;
}

export function ProductCard({ name, description, image, onSelect }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="card cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
    >
      {/* Изображение с водяным знаком */}
      <div className="relative">
        <img 
          src={image} 
          alt={name}
          className="w-full h-80 object-cover rounded-lg"
        />
        <div className="absolute bottom-4 right-4 opacity-60">
          <ElegiaLogo />
        </div>
      </div>

      {/* Контент */}
      <div className="p-6">
        <h3 className="mb-2">{name}</h3>
        <p className="text-[#555555]">{description}</p>
        
        <button className="btn btn-primary w-full mt-4">
          Подробнее
        </button>
      </div>
    </div>
  );
}
```

### 2. Секция с заголовком и контентом

```tsx
export function CollectionSection() {
  return (
    <section 
      id="collection"
      className="section-spacing px-4 md:px-10 bg-[#F5F0E6]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Заголовок секции */}
        <div className="text-center mb-12">
          <h2>Наша коллекция</h2>
          <p className="text-[#555555] mt-4 max-w-2xl mx-auto">
            Тщательно отобранные изделия премиум-класса для вашего комфорта
          </p>
        </div>

        {/* Сетка элементов */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>

        {/* CTA кнопка */}
        <div className="text-center mt-12">
          <button className="btn btn-accent">
            Смотреть всю коллекцию
          </button>
        </div>
      </div>
    </section>
  );
}
```

### 3. Адаптивная типографика

```tsx
export function Hero() {
  return (
    <div className="text-center px-4">
      {/* Используем адаптивные размеры через Tailwind */}
      <h1 className="mb-6 text-3xl md:text-4xl lg:text-5xl">
        Элегия — для тех, кто ценит совершенство
      </h1>
      
      <p className="text-base md:text-lg max-w-2xl mx-auto">
        Женская одежда и белье премиум-класса
      </p>
    </div>
  );
}
```

### 4. Кнопки с иконками

```tsx
import { ChevronRight, ShoppingBag } from 'lucide-react';

export function CTAButtons() {
  return (
    <div className="flex flex-wrap gap-4">
      {/* Кнопка с иконкой справа */}
      <button className="btn btn-primary inline-flex items-center gap-2">
        <span>Смотреть коллекцию</span>
        <ChevronRight size={20} />
      </button>

      {/* Кнопка с иконкой слева */}
      <button className="btn btn-accent inline-flex items-center gap-2">
        <ShoppingBag size={20} />
        <span>В корзину</span>
      </button>
    </div>
  );
}
```

### 5. Модальное окно

```tsx
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
        style={{ boxShadow: 'var(--shadow-lg)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Кнопка закрытия */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-[#5C2222]/5 rounded-lg transition-all"
          aria-label="Закрыть"
          style={{ minWidth: '48px', minHeight: '48px' }}
        >
          <X size={24} color="var(--color-primary)" />
        </button>

        {/* Контент */}
        {children}
      </div>
    </div>
  );
}
```

---

## ❓ FAQ

### Q: Когда использовать inline-стили, а когда Tailwind?

**A:** 
- **Tailwind**: для большинства случаев (отступы, цвета, размеры)
- **Inline-стили**: для CSS-переменных и динамических значений

```tsx
// Tailwind для статичных стилей
<div className="p-4 bg-[#5C2222] rounded-lg">

// Inline для переменных
<div style={{ color: 'var(--color-primary)' }}>

// Inline для динамики
<div style={{ width: `${progress}%` }}>
```

### Q: Как добавить новый компонент в дизайн-систему?

**A:** Следуйте чек-листу:
1. ✅ Используйте существующие CSS-переменные
2. ✅ Соблюдайте 8px grid для отступов
3. ✅ Добавьте hover/focus/active состояния
4. ✅ Обеспечьте минимум 48x48px для touch targets
5. ✅ Добавьте ARIA labels
6. ✅ Проверьте адаптивность на всех breakpoints
7. ✅ Добавьте transitions (300ms)
8. ✅ Проверьте контрастность

### Q: Можно ли изменять цвета из палитры?

**A:** Нет, используйте только утверждённые цвета:
- Primary: `#5C2222`
- Accent: `#D4AF37`
- Background: `#F5F0E6`
- Text Primary: `#222222`
- Text Secondary: `#555555`

Для hover-эффектов можно использовать более тёмные/светлые варианты:
```tsx
// Primary hover
hover:bg-[#4a1b1b]

// Accent hover
hover:bg-[#c29f2f]

// Прозрачность
bg-[#5C2222]/10
```

### Q: Как обеспечить доступность?

**A:** Используйте чек-лист доступности:
- ✅ Семантические HTML теги (`<header>`, `<nav>`, `<main>`, `<section>`)
- ✅ ARIA labels для всех интерактивных элементов
- ✅ Минимум 48x48px для touch targets
- ✅ Контрастность >= 4.5:1
- ✅ Focus-visible индикаторы
- ✅ Keyboard navigation
- ✅ Screen reader support

### Q: Нужно ли тестировать на старых браузерах?

**A:** Да, сайт оптимизирован для:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Chrome Android 90+

Используются fallback стили для старых браузеров.

### Q: Как добавить анимацию?

**A:** Используйте готовые transitions:
```tsx
// Быстрая анимация (150ms)
<div className="transition-all duration-150">

// Стандартная анимация (300ms) - рекомендуется
<div className="transition-all duration-300">

// Медленная анимация (500ms)
<div className="transition-all duration-500">
```

Не забудьте про `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Q: Где посмотреть все компоненты системы?

**A:** Импортируйте `DesignSystemDemo`:
```tsx
import { DesignSystemDemo } from './components/DesignSystemDemo'

// В App.tsx добавьте:
<DesignSystemDemo />
```

---

## 📞 Поддержка

Если у вас возникли вопросы или проблемы с использованием системы дизайна:

1. Проверьте [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) для справки по классам
2. Посмотрите [DESIGN_CHECKLIST_REPORT.md](../DESIGN_CHECKLIST_REPORT.md) для проверки соответствия
3. Изучите примеры в [DesignSystemDemo.tsx](../components/DesignSystemDemo.tsx)

---

**Версия:** 1.0  
**Дата обновления:** 28 ноября 2025  
**Автор:** Команда разработки «Элегия»
