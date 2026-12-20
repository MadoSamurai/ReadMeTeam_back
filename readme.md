## Создание статьи (`POST /articles`)

Создает новую статью с возможностью загрузки обложки в Cloudinary.

- **Метод:** `POST`
- **Путь:** `/articles` (или `/api/articles` — в зависимости от подключения роутера в `server.js`)
- **Content-Type:** `multipart/form-data`
- **Поля `FormData`:**
  - `title` (string, обязательное) — заголовок статьи (3–200 символов)
  - `category` (ObjectId string, обязательное) — ID категории
  - `content` (string, обязательное) — текст статьи (от 10 символов)
  - `cover` (file, опциональное) — изображение (`image/*`, макс. 2 МБ)
  - `status` (`"published"` | `"draft"`, опциональное) — по умолчанию `"published"`

### Пример ответа (`201 Created`)
```json
{
  "_id": "67653...",
  "title": "Як сформувати звичку ранкового підйому",
  "category": "67652...",
  "content": "Ранковий підйом є однією з найкорисніших звичок...",
  "cover": "[https://res.cloudinary.com/.../image/upload/.../articles/cover.jpg](https://res.cloudinary.com/.../image/upload/.../articles/cover.jpg)",
  "author": null,
  "status": "published",
  "createdAt": "2026-12-20T10:00:00.000Z",
  "updatedAt": "2026-12-20T10:00:00.000Z"
}