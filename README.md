# EBMA-Foundation

## Backend

From `server`, run `npm ci` and `npm start`. Set `PORT`, `MONGODB_URI`, `JWT_SECRET`, `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY` and `IMAGEKIT_URL_ENDPOINT` in `server/.env`.

Admin requests require an `authToken` cookie or an `Authorization: Bearer <token>` header. The signed JWT must include the `userId` or `_id` of an existing admin. This backend currently verifies tokens but has no login endpoint.

| Method | Path | Fields |
| --- | --- | --- |
| POST | `/api/v1/admin/add-blog` | `blogTitel`, `blogContent`, `blogimage` (image) |
| PATCH | `/api/v1/admin/update-blog/:id` | Any of the blog fields |
| DELETE | `/api/v1/admin/delete-blog/:id` | None |
| POST | `/api/v1/admin/add-report` | `reportText`, `pdf` (PDF file) |
| PATCH | `/api/v1/admin/update-report/:id` | `reportText`, `pdf` or both |
| DELETE | `/api/v1/admin/delete-report/:id` | None |
| GET | `/api/v1/user/all-blog` | Public |
| GET | `/api/v1/user/all-report` | Public |

Use `multipart/form-data` for file uploads. Each request accepts one file up to 10 MiB. Text-only updates also accept JSON. Omitted fields keep their current values. Use the returned `data._id` for updates and deletes. Annual reports expose the uploaded file as `pdfUrl`.

Run `npm test` from `server` with MongoDB running on `127.0.0.1:27017`. Tests create and remove a separate temporary database and simulate ImageKit locally.
