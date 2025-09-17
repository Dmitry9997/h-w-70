HW-67 Backend

Backend-проект на **Node.js**, **Express** и **Mongoose** с интеграцией для фронтенда на React.  
Проект включает авторизацию через **Passport**, работу с пользователями и статьями, а также поддержку курсоров MongoDB для оптимизации.

---

## 🚀 Технологии

- Node.js v22+
- Express.js
- MongoDB + Mongoose
- Passport.js (локальная стратегия)
- Bcryptjs для хеширования паролей
- Pug и EJS для рендеринга страниц
- Nodemon для разработки
- Метод Override для поддержки PUT/DELETE в HTML-формах
- dotenv для управления переменными окружения

---

## ⚡ Установка

1. Клонировать репозиторий:

```bash
git clone <your-repo-url>
cd hw-67-backend
Установить зависимости:

bash
Копировать код
npm install
Создать .env файл в корне проекта с содержимым:

env
Копировать код
MONGO_URI=mongodb://localhost:27017/mydatabase
SESSION_SECRET=supersecret
PORT=3000
Если используешь MongoDB Atlas, замени MONGO_URI на строку подключения к облачному кластеру.

🏃 Запуск
В режиме разработки (с авто-перезапуском):
bash
Копировать код
npm run dev
В обычном режиме:
bash
Копировать код
npm start
Сервер будет доступен по адресу: http://localhost:3000

📂 Структура проекта
bash
Копировать код
hw-67-backend/
├─ models/           # Схемы Mongoose (User, Article)
├─ routes/           # Роуты Express (auth, users, articles)
├─ views/            # Шаблоны Pug и EJS
├─ public/           # Статические файлы
├─ server.js         # Основной файл сервера
├─ package.json
├─ .env
└─ README.md
🔐 Авторизация
Регистрация нового пользователя: /register

Логин: /login

Профиль пользователя: /profile (требует авторизации)

Выход: /logout

Пароли хранятся в базе данных в зашифрованном виде через bcryptjs.

📝 CRUD Статьи
Просмотр всех статей: /articles

Просмотр одной статьи: /articles/:id

Создание статьи: /articles/new → POST /articles

Редактирование статьи: /articles/:id/edit

Удаление статьи: DELETE /articles/:id

Массовое удаление: POST /articles/delete-multiple

JSON API для фронтенда React: /api/articles, /api/users

⚙️ Примечания
Поддержка курсоров MongoDB для оптимизации памяти при больших коллекциях.

Можно использовать JSON API для интеграции с фронтендом на React.

Тема сайта меняется через куки: /set-theme/light или /set-theme/dark.