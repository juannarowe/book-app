# 📚 Book App - Side Effects & API Fetching

This branch implements real-time data fetching using external APIs and proper side-effect management with React hooks.

## 🚀 New Features Implemented

*   **Asynchronous Data Fetching:** Utilized `fetch` inside a `useEffect` hook to bring dynamic information from an external API (PokeAPI acting as a mock bookstore backend).
*   **Race Condition Protection:** Implemented a cleanup mechanism using a boolean flag (`ignore`) to ensure that slower out-of-order network responses don't corrupt the local UI state.
*   **User Experience States:** Integrated multi-state rendering logic to handle `loading` indicators and explicit error messages (`Llibre no trobat`).

## 🛠️ Concepts Applied
- `useEffect` with a dependency array `[bookId]`.
- Cleanup functions to discard unmounted asynchronous side effects.
- Defensive conditional rendering.