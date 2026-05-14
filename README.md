# 📚 Book App - Search and Filter Parameters

This branch introduces advanced routing features to handle data filtering using URL Search Parameters.

## 🚀 New Features Implemented

*   **URL Search Params:** Integrated `useSearchParams` to sync the application state with the URL query string.
*   **Dynamic Filtering:** Users can filter the book list by title (text input) and category (dropdown menu).
*   **Multi-criteria Filter:** The logic handles both search terms and categories simultaneously to refine results.
*   **Persistent Navigation:** Since filters are stored in the URL, users can copy the link and share the exact filtered view.

## 🛠️ Hooks Used
- `useSearchParams`: For managing the `?search=...&category=...` part of the URL.
- `useState`: For local control of the input field before submission.