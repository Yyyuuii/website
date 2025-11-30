/**
 * Демонстрационный компонент системы дизайна «Элегия»
 * Показывает все элементы дизайн-системы
 * Для разработки и документации
 */

export function DesignSystemDemo() {
  return (
    <div className="py-16 px-4 md:px-10 bg-[#F5F0E6]">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-center mb-16">Система дизайна «Элегия»</h1>

        {/* Цвета */}
        <section className="mb-16">
          <h2 className="mb-8">Цветовая палитра</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="card">
              <div className="w-full h-32 bg-[#5C2222] rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Primary</h3>
              <p className="text-sm text-[#555555]">#5C2222</p>
              <code className="text-xs">--color-primary</code>
            </div>
            <div className="card">
              <div className="w-full h-32 bg-[#D4AF37] rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Accent</h3>
              <p className="text-sm text-[#555555]">#D4AF37</p>
              <code className="text-xs">--color-accent</code>
            </div>
            <div className="card">
              <div className="w-full h-32 bg-[#F5F0E6] border-2 border-[#D4AF37]/20 rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Background</h3>
              <p className="text-sm text-[#555555]">#F5F0E6</p>
              <code className="text-xs">--color-background</code>
            </div>
            <div className="card">
              <div className="w-full h-32 bg-[#222222] rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Text Primary</h3>
              <p className="text-sm text-[#555555]">#222222</p>
              <code className="text-xs">--color-text-primary</code>
            </div>
            <div className="card">
              <div className="w-full h-32 bg-[#555555] rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Text Secondary</h3>
              <p className="text-sm text-[#555555]">#555555</p>
              <code className="text-xs">--color-text-secondary</code>
            </div>
          </div>
        </section>

        {/* Типографика */}
        <section className="mb-16">
          <h2 className="mb-8">Типографика</h2>
          <div className="card">
            <h1 className="mb-4">Заголовок H1 - 48px, Bold Italic</h1>
            <h2 className="mb-4">Заголовок H2 - 40px, Bold</h2>
            <h3 className="mb-4">Заголовок H3 - 26px, Semibold</h3>
            <p className="mb-4">
              Основной текст параграфа - 17px, Line-height 1.75. Оптимизирован для
              комфортного чтения для аудитории 40+. Используется шрифт Montserrat.
            </p>
            <p className="text-[#555555] text-sm">
              Вторичный текст - 16px, цвет #555555
            </p>
          </div>
        </section>

        {/* Кнопки */}
        <section className="mb-16">
          <h2 className="mb-8">Кнопки</h2>
          <div className="card">
            <div className="flex flex-wrap gap-4 mb-6">
              <button className="btn">Базовая кнопка</button>
              <button className="btn btn-primary">Основная кнопка</button>
              <button className="btn btn-accent">Акцентная кнопка</button>
            </div>
            <p className="text-sm text-[#555555]">
              Минимальный размер: 48x48px. Hover: трансформация и тень.
            </p>
          </div>
        </section>

        {/* Отступы */}
        <section className="mb-16">
          <h2 className="mb-8">Система отступов (8px Grid)</h2>
          <div className="card">
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="w-16 h-8 bg-[#D4AF37]"></div>
                <code>--spacing-1: 8px</code>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-32 h-8 bg-[#D4AF37]"></div>
                <code>--spacing-2: 16px</code>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-48 h-8 bg-[#D4AF37]"></div>
                <code>--spacing-3: 24px</code>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-64 h-8 bg-[#D4AF37]"></div>
                <code>--spacing-4: 32px</code>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-80 h-8 bg-[#D4AF37]"></div>
                <code>--spacing-5: 40px</code>
              </div>
            </div>
          </div>
        </section>

        {/* Карточки */}
        <section className="mb-16">
          <h2 className="mb-8">Карточки</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card">
              <div className="w-full h-40 bg-[#5C2222]/10 rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Карточка 1</h3>
              <p className="text-[#555555]">
                Стандартная карточка с hover эффектом: тень и трансформация.
              </p>
            </div>
            <div className="card">
              <div className="w-full h-40 bg-[#D4AF37]/10 rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Карточка 2</h3>
              <p className="text-[#555555]">
                Border radius: 12px, padding: 24px, shadow-sm.
              </p>
            </div>
            <div className="card">
              <div className="w-full h-40 bg-[#5C2222]/10 rounded-lg mb-4"></div>
              <h3 className="text-xl mb-2">Карточка 3</h3>
              <p className="text-[#555555]">
                Transition: 300ms ease для плавной анимации.
              </p>
            </div>
          </div>
        </section>

        {/* Тени */}
        <section className="mb-16">
          <h2 className="mb-8">Тени</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg" style={{ boxShadow: 'var(--shadow-sm)' }}>
              <h3 className="text-xl mb-2">Shadow Small</h3>
              <code className="text-sm">--shadow-sm</code>
            </div>
            <div className="bg-white p-6 rounded-lg" style={{ boxShadow: 'var(--shadow-md)' }}>
              <h3 className="text-xl mb-2">Shadow Medium</h3>
              <code className="text-sm">--shadow-md</code>
            </div>
            <div className="bg-white p-6 rounded-lg" style={{ boxShadow: 'var(--shadow-lg)' }}>
              <h3 className="text-xl mb-2">Shadow Large</h3>
              <code className="text-sm">--shadow-lg</code>
            </div>
          </div>
        </section>

        {/* Border Radius */}
        <section className="mb-16">
          <h2 className="mb-8">Border Radius</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-sm shadow-sm">
              <div className="w-full h-20 bg-[#D4AF37] rounded-sm mb-2"></div>
              <code className="text-sm">--radius-sm (4px)</code>
            </div>
            <div className="bg-white p-6 rounded-md shadow-sm">
              <div className="w-full h-20 bg-[#D4AF37] rounded-md mb-2"></div>
              <code className="text-sm">--radius-md (8px)</code>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="w-full h-20 bg-[#D4AF37] rounded-lg mb-2"></div>
              <code className="text-sm">--radius-lg (12px)</code>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-full h-20 bg-[#D4AF37] rounded-xl mb-2"></div>
              <code className="text-sm">--radius-xl (16px)</code>
            </div>
          </div>
        </section>

        {/* Интерактивные состояния */}
        <section className="mb-16">
          <h2 className="mb-8">Интерактивные состояния</h2>
          <div className="card">
            <div className="space-y-4">
              <div className="interactive-element bg-white p-4 rounded-lg border-2 border-[#D4AF37]/20">
                <p>Наведите курсор - элемент поднимется</p>
              </div>
              <button className="btn btn-primary">
                Кнопка с hover эффектом
              </button>
              <a href="#" className="text-[#5C2222] inline-block">
                Ссылка с underline при hover
              </a>
            </div>
          </div>
        </section>

        {/* Адаптивность */}
        <section className="mb-16">
          <h2 className="mb-8">Адаптивная сетка</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="card">
                <div className="w-full h-32 bg-gradient-to-br from-[#5C2222] to-[#D4AF37] rounded-lg mb-4"></div>
                <h3 className="text-xl">Элемент {i}</h3>
                <p className="text-sm text-[#555555]">
                  1 колонка (мобильные) → 2 (планшеты) → 4 (десктоп)
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Доступность */}
        <section>
          <h2 className="mb-8">Доступность</h2>
          <div className="card">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl mb-2">Контрастность WCAG AA</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#F5F0E6] flex items-center justify-center border-2 border-[#D4AF37]/20 rounded">
                      <span className="text-[#222222]">Aa</span>
                    </div>
                    <div>
                      <p className="text-sm">Основной текст на фоне</p>
                      <code className="text-xs text-[#555555]">Коэффициент: ~15:1 ✅</code>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#5C2222] flex items-center justify-center rounded">
                      <span className="text-white">Aa</span>
                    </div>
                    <div>
                      <p className="text-sm">Белый текст на бордовом</p>
                      <code className="text-xs text-[#555555]">Коэффициент: ~10:1 ✅</code>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl mb-2">Touch Targets</h3>
                <p className="text-sm text-[#555555] mb-4">
                  Все интерактивные элементы имеют минимальный размер 48x48px на мобильных
                </p>
                <button 
                  className="btn btn-primary"
                  style={{ minWidth: '48px', minHeight: '48px' }}
                >
                  48x48px минимум
                </button>
              </div>

              <div>
                <h3 className="text-xl mb-2">Focus States</h3>
                <p className="text-sm text-[#555555] mb-4">
                  Нажмите Tab для навигации клавиатурой
                </p>
                <div className="space-x-4">
                  <button className="btn">Кнопка 1</button>
                  <button className="btn btn-primary">Кнопка 2</button>
                  <button className="btn btn-accent">Кнопка 3</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider"></div>

        <div className="text-center">
          <p className="text-[#555555]">
            Дизайн-система «Элегия» v1.0 - 28 ноября 2025
          </p>
        </div>
      </div>
    </div>
  );
}
