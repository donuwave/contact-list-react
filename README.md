**# 📇 Contact List

Телефонная книга на React: контакты сгруппированы по первой букве имени в раскрывающиеся папки, есть поиск, добавление, редактирование и удаление. Данные сохраняются между перезагрузками, а основные сценарии покрыты тестами.

![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_7-646CFF?style=flat&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=flat&logo=react&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=flat&logo=jest&logoColor=white)
![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=flat&logo=testinglibrary&logoColor=white)

## Возможности

- **Алфавитные папки:** контакты разложены по первой букве имени, папку можно раскрыть и посмотреть всех людей на эту букву
- **Добавление контакта:** имя, должность и телефон, с валидацией формы (формат российского номера, длина полей) и проверкой на дубликат имени
- **Редактирование** в модальном окне. Если поменялась первая буква имени, контакт переезжает в другую папку
- **Удаление** одного контакта или очистка всего списка
- **Поиск** по имени, телефону и должности без учёта регистра в отдельном развёрнутом списке
- **Сохранение** в `localStorage`: контакты не пропадают после перезагрузки страницы
- **Анимации** появления и удаления элементов списка

## Тесты

Проект покрыт тестами на **Jest** и **React Testing Library**:

- **Юнит-тесты** функции поиска `getFilteredItems`: пустой фильтр, поиск по каждому полю без учёта регистра, отсутствие совпадений
- **Интеграционные тесты** страницы: пользовательские сценарии через `user-event` с проверкой состояния стора
  - добавление контакта через форму
  - запрет на добавление контакта с уже существующим именем
  - редактирование контакта
  - удаление контакта

```bash
yarn test
```

## Технические детали

- Архитектура по **Feature-Sliced Design**: `app` / `pages` / `widgets` / `features` / `entities` / `shared`, алиасы путей `@entities`, `@features` и т. д.
- **Zustand** с middleware `persist`. Данные хранятся в виде объекта «буква → список контактов», а тип ключей выведен из константы алфавита (`typeof ALPHABET[number]`)
- Состояние модалки редактирования через **React Context** (`ContactEditProvider`)
- Формы на **Formik + Yup**, логика формы вынесена в хук `useForm`
- UI на **Ant Design** + **styled-components** с общей темой
- Кнопки из моей UI-библиотеки [**@donu/ui-kit-react**](https://www.npmjs.com/package/@donu/ui-kit-react), опубликованной в npm ([исходники](https://github.com/donuwave/ui-kit-react))
- Анимации списка на **framer-motion**
- ESLint + Prettier

## Стек

React 19, TypeScript, Vite, Zustand, Formik, Yup, Ant Design, styled-components, framer-motion, Jest, React Testing Library

## Запуск

```bash
git clone https://github.com/donuwave/contact-list-react.git
cd contact-list-react
yarn
yarn dev
```**
