## Создание статьи (`POST /api/articles`)

Создает новую статью с возможностью загрузки обложки в Cloudinary.

- **Метод:** `POST`
- **Путь:** `/api/articles`
- **Content-Type:** `multipart/form-data`
- **Поля `FormData`:**
  - `title` (string, обязательное) — заголовок статьи (3–200 символов)
  - `category` (ObjectId string, обязательное) — ID категории
  - `content` (string, обязательное) — текст статьи (от 10 символов)
  - `cover` (file, опциональное) — изображение (`image/*`, макс. 2 МБ)
  - `status` (`"published"` | `"draft"`, опциональное) — по умолчанию `"published"`

## Категории статей (`GET /api/articles/categories`)

Возвращает список категорий, отсортированный по имени.

## Рекомендованные статьи (`GET /api/articles/recommended`)

Возвращает опубликованные статьи для категории с пагинацией.

- **Параметры запроса:** `category` (ObjectId, обязательно), `page` (целое >= 1,
  по умолчанию `1`), `perPage` (целое от 1 до 20, по умолчанию `3`).

### Пример ответа (`201 Created`)
```json
{
  "_id": "67653...",
  "title": "Як сформувати звичку ранкового підйому",
  "category": "67652...",
  "content": "Ранковий підйом є однією з найкорисніших звичок...",
  "cover": "https://res.cloudinary.com/.../image/upload/.../articles/cover.jpg",
  "author": null,
  "status": "published",
  "createdAt": "2026-12-20T10:00:00.000Z",
  "updatedAt": "2026-12-20T10:00:00.000Z"
}