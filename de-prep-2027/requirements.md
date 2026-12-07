| Фраза ТЗ | Требование | Артефакт |
|---|---|---|
| «слайдер с отзывами» | карусель из ≥3 отзывов, стрелки + точки | index.html, slider.js |
| «телефон в формате +7(XXX)-XXX-XX-XX» | маска ввода + валидация формата | signup.html, validate.js |
| «данные заносятся в базу» | таблица applications, INSERT после валидации | schema.sql, save.php |
| «калькулятор примерной стоимости» | продолжительность × количество × тариф | courses.html, calc.js |
| «не менял качества при разных разрешениях» | адаптив 320 / 768 / 1280 | style.css (media queries) |
# Прототип страницы записи на курс и диаграммы

## Ссылка на интерактивный прототип
[Открыть макет в Figma](https://www.figma.com/design/l5rg8f8U72P09YMQPYtP70/Untitled?node-id=0-1&t=bXgHIvD7jVC4aWTM-1)

## Структура репозитория
* `proto/` — скриншоты экранов прототипа (форма, валидация, экран успеха).
* `uml/` — диаграммы проекта.

## Скриншоты прототипов

### 1. Основная форма записи
![Форма записи](<img width="1374" height="1208" alt="2026-12-07_08-55-17" src="https://github.com/user-attachments/assets/4bbae17e-7cb6-4707-89f9-7a3e0f39cecd" />)

### 2. Ошибки валидации
![Ошибки валидации](<img width="524" height="470" alt="2026-12-07_09-08-57" src="https://github.com/user-attachments/assets/41e72c53-b155-4b6f-a9d9-955b31010050" />
)

### 3. Экран успеха
![Экран успеха](<img width="1380" height="1198" alt="2026-12-07_08-55-32" src="https://github.com/user-attachments/assets/a4a2f1d2-dd7c-4e65-a2e3-87a0f9161191" />)
