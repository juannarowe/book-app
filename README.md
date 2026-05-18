# 📚 Book App - State Persistence with localStorage

This branch implements local state synchronization with the browser's storage to remember user preferences across sessions.

## 🚀 New Features Implemented

*   **Persistent Preferences:** Added a "Preferred Category" selector that preserves user choice even after a page refresh or browser restart.
*   **Dual-Effect Lifecycle Architecture:** 
    *   One `useEffect` (empty dependency array) triggers on initialization to read data from `localStorage`.
    *   A second `useEffect` (dependent on `preferredCategory`) dynamically writes updates back to `localStorage` when the state changes.
*   **Data Housekeeping:** Programmed the effect to clean up and remove keys from `localStorage` if the user resets their preference back to "None" (`Cap`).

## 🛠️ Web APIs Used
- `localStorage.getItem()`: Fetches saved preference values on mount.
- `localStorage.setItem()` / `localStorage.removeItem()`: Manages local data updates based on user interaction.