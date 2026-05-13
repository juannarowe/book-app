import { Routes, Route, Link } from 'react-router'
import Home from './pages/Home.tsx'
import BookList from './pages/BookList.tsx'
import BookDetails from './pages/BookDetails.tsx'
import NotFound from './pages/NotFound.tsx'

const App = () => {
  return (
    <>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/books">Books</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<BookList />} />
        <Route path="/books/:bookId" element={<BookDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App