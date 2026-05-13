# 📚 Book App - Layout & Nested Routes

In this stage, I implemented a consistent user interface using Nested Routes and a shared Layout component.

## 🚀 Key Improvements

*   **Shared Layout:** Created a `Layout` component that wraps all pages, ensuring the Header and Footer stay consistent during navigation.
*   **Outlet Implementation:** Used the `<Outlet />` component from React Router to dynamically inject page content into the layout.
*   **Active Navigation:** Replaced standard links with `<NavLink />` to provide visual feedback (bold text) for the active route.
*   **Route Refactoring:** Organized `App.tsx` to use nested routing logic, making the code cleaner and more scalable.

## 🛠️ Components Added
- `components/Layout.tsx`: The master template of the application.