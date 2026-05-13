# 📚 Book App - Dynamic Routes & Programmatic Navigation

This branch focuses on handling dynamic data within routes and using React Router hooks for navigation.

## 🚀 New Features Implemented

*   **Dynamic Data Rendering:** Used `.map()` to generate a list of book links based on an array of objects.
*   **URL Parameters:** Implemented `useParams` to fetch and display specific book details based on the ID in the URL.
*   **Programmatic Navigation:** Used `useNavigate` to create a "Back to List" button that redirects the user via code.
*   **Data Simulation:** Added a mock data array to simulate a database of books.

## 🛠️ How to Test
1. Go to the "Books" page.
2. Click on any book title.
3. Observe how the URL changes (e.g., `/books/2`) and displays the correct author.
4. Click the "Back to List" button to return.