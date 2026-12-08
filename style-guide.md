# Сводка результатов — руководство по стилям

Размеры и цвета взяты из макетов Frontend Mentor. Названия цветов, градиентов и текстовых стилей совпадают с подписями в [дизайн-системе Figma](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=2-2&m=dev).

## Компоновка

| Параметр | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| Размер экрана в макете | 375 × 809 px | 768 × 1080 px | 1440 × 1080 px |
| Размер карточки | 375 × 779 px | 686 × 512 px | 736 × 512 px |
| Расположение | Два блока друг под другом, от верхнего края экрана | Две колонки, карточка по центру экрана | Две колонки, карточка по центру экрана |
| Панель Your Result | 375 × 356 px | 338 × 512 px | 368 × 512 px |
| Диаметр круга с баллом | 140 px | 200 px | 200 px |
| Ширина списка и кнопки | 315 px | ≈ 269 px | 288 px |
| Фон страницы | White | Blue 50 | Blue 50 |

На мобильном экране панель результата занимает всю ширину. Скруглены только нижние углы, радиус 32 px. От панели до заголовка Summary — 24 px, боковые поля сводки — по 30 px. На планшете и компьютере радиус карточки и всех углов цветной панели — 32 px.

Это размеры трёх контрольных экранов. При вёрстке проверь, что на ширине 320 px и между контрольными размерами текст и кнопка помещаются без горизонтальной прокрутки. [Mobile](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=20139-4071) · [Tablet](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=18094-1677) · [Desktop](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=20139-4201)

## Цвета

| Цвет Figma | HEX | Где используется |
| --- | --- | --- |
| White | `#FFFFFF` | Фон сводки, крупный балл, Great и текст кнопки |
| Navy 950 | `#303B59` | Заголовок Summary, баллы в строках и фон кнопки |
| Navy 200 | `#CAC9FF` | Заголовок Your Result, подпись под баллом и пояснение под Great |
| Blue 50 | `#F3F4FD` | Фон страницы на Tablet и Desktop, фон строки Visual |

Подпись **of 100** внутри круга использует Navy 200 с непрозрачностью 52 %. У **/ 100** в строках сводки другой цвет — Navy 950 с непрозрачностью 50 %. В палитре также есть Navy 50 (`#ECF2FF`) и Black (`#000000`).

| Категория | Текст и иконка | Фон строки |
| --- | --- | --- |
| Reaction | Red 400 · `#FF5555` | Red 50 · `#FFF6F6` |
| Memory | Yellow 400 · `#FFB21E` | Yellow 50 · `#FFFBF4` |
| Verbal | Green 500 · `#00BB8F` | Green 50 · `#F2FCF9` |
| Visual | Blue 800 · `#1125D6` | Blue 50 · `#F3F4FD` |

Контраст названий на фоне строк по цветам макета составляет 2,96:1 для Reaction, 1,75:1 для Memory, 2,36:1 для Verbal и 8,48:1 для Visual. Для текста такого размера и веса WCAG AA требует минимум 4,5:1. [Палитра в Figma](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=22-124) · [WCAG 2.2, критерий 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### Градиенты и тень

| Элемент | Стиль в Figma | Значение для CSS |
| --- | --- | --- |
| Круг с баллом | Gradient 1 | `linear-gradient(180deg, #4D21C9 0%, rgb(37 33 201 / 0%) 100%)` |
| Панель результата и кнопка в макете Desktop - Active | Gradient 2 | `linear-gradient(180deg, #7755FF 0%, #2F2CE9 100%)` |

Нижняя точка градиента круга полностью прозрачна — сквозь неё виден фон панели. Тень — `box-shadow: 0 30px 60px 0 rgb(61 108 236 / 15%)`. На Mobile она лежит под панелью результата, на Tablet и Desktop — под всей карточкой.

## Типографика

Для всего компонента используется Hanken Grotesk. У всех текстовых стилей межбуквенный интервал 0 px. Переменный шрифт уже есть в проекте. [Локальный файл шрифта](./public/assets/fonts/HankenGrotesk-VariableFont_wght.ttf) · [Текстовые стили в Figma](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=2056-534)

| Стиль Figma | Размер | Вес | Высота строки | Mobile | Tablet и Desktop |
| --- | --- | --- | --- | --- | --- |
| Text Preset 1 | 72 px | 800 | 100 % | — | Крупный балл |
| Text Preset 2 | 56 px | 800 | 100 % | Крупный балл | — |
| Text Preset 3 | 32 px | 700 | 130 % | — | Great |
| Text Preset 4 | 24 px | 700 | 130 % | Great | Your Result и Summary |
| Text Preset 5 (Bold) | 18 px | 700 | 130 % | Your Result, Summary и Continue | of 100, баллы в строках и Continue |
| Text Preset 5 (Medium) | 18 px | 500 | 130 % | — | Пояснение под Great и названия категорий |
| Text Preset 6 (Bold) | 16 px | 700 | 130 % | of 100 и баллы в строках | — |
| Text Preset 6 (Medium) | 16 px | 500 | 130 % | Пояснение под Great и названия категорий | — |

## Отступы и элементы

| Название в Figma | Значение | Применение в карточке |
| --- | --- | --- |
| spacing-0 | 0 px | Между крупным баллом и подписью of 100 |
| spacing-100 | 8 px | Между баллом категории и / 100, между Great и пояснением на Mobile |
| spacing-200 | 16 px | Между строками сводки, между иконкой и названием категории, между Great и пояснением на Tablet и Desktop |
| spacing-300 | 24 px | На Mobile между заголовком Summary, списком и кнопкой |
| spacing-400 | 32 px | На Tablet и Desktop между заголовком Summary, списком и кнопкой |
| spacing-1000 | 80 px | Дополнительное значение шкалы |

В панели результата промежуток от заголовка до круга и от круга до Great одинаковый — 24 px на Mobile и 32 px на Tablet и Desktop. [Шкала отступов в Figma](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=2056-1568)

Строка категории имеет высоту 56 px и радиус 12 px. Область иконки — 20 × 20 px. Кнопка **Continue** занимает всю ширину списка, высота — 56 px, радиус в Figma — 128 px. В обычном состоянии у кнопки фон Navy 950, в варианте **Desktop - Active** — Gradient 2. При вёрстке сохрани видимый фокус кнопки для навигации с клавиатуры. [Состояние кнопки в Figma](https://www.figma.com/design/MOGXgNTKyvm8KRh2BmVAXX/results-summary-component?node-id=20139-4132)
