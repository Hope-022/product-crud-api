# Product CRUD API

A product CRUD API built with Express.js, using in-memory storage.

## Run it
```bash
npm install
npm start
```
The server runs at http://localhost:3000

## Endpoints
| Method | URL | Action |
|---|---|---|
| POST | /products | Create a product |
| GET | /products | Get all products |
| GET | /products/:id | Get a product by ID |
| PUT | /products/:id | Update a product |
| DELETE | /products/:id | Delete a product |

Data resets when the server restarts.