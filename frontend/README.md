# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Todo Dashboard Instructions

1. Run `npm install` in both the `frontend` and `backend` directories.
2. Make sure your MongoDB URI is set in `backend/.env` under `MONGO_URI`.
3. In the frontend `.env` file the variable `VITE_API_BASE_URL` points to the backend (defaults to `http://localhost:5000`).
4. Start the backend server with `npm run dev` (or `npm start`).
5. Start the frontend with `npm run dev`.

The React app uses Material UI for a modern look. It displays a dashboard where you can add todos, mark them completed (strike-through) or delete them. All data is persisted in MongoDB via the Node/Express backend.
