import { Routes, Route } from 'react-router'
import Home from './pages/Home.tsx'
import BookList from './pages/BookList.tsx'
import BookDetails from './pages/BookDetails.tsx'
import NotFound from './pages/NotFound.tsx'
import Layout from './components/Layout.tsx'

const App = () => {
  return (
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/:bookId" element={<BookDetails />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  )
}

export default App