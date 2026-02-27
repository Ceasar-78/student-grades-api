# Student Grades API

A small test REST API for managing student grades, built as part of the Software Requirements course assignment.

This project demonstrates:
- Writing an API contract using OpenAPI (Swagger)
- Implementing a simple REST API
- Input validation and error handling
- API documentation with Swagger UI

---

## Tech Stack

- Node.js
- Express
- Joi (input validation)
- Swagger UI (OpenAPI documentation)

---

## API Endpoints

| Method | Endpoint               | Description                          |
|--------|------------------------|--------------------------------------|
| POST   | /grades                | Add a student grade                  |
| GET    | /grades                | Get all student grades               |
| GET    | /grades/{studentId}    | Get grades for a specific student    |

---

## How to Run the Project

1. Install dependencies:
```bash
npm install