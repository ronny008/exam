# Backend (Node/Express)

This service exposes a simple REST API for managing todos stored in MongoDB.

## Setup

1. Install dependencies: `npm install`.
2. Create a `.env` file with these variables:
   ```
   MONGO_URI=<your MongoDB connection string>
   PORT=5000
   ```
3. Run the server:
   - `npm run dev` to start with nodemon
   - `npm start` to run normally

## Available endpoints

- `GET /api/todos` – fetch all todos
- `POST /api/todos` – create a todo (`{ description, status }`)
- `PUT /api/todos/:id` – update a todo (e.g. `{ status }`)
- `DELETE /api/todos/:id` – delete a todo
