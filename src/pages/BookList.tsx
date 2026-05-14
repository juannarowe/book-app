import { Link, useSearchParams } from 'react-router'
import { useState } from 'react'
import type React from 'react'

const books = [
    { id: '1', title: 'React Essentials', category: 'Technology' },
    { id: '2', title: 'TypeScript in Practice', category: 'Programming' },
    { id: '3', title: 'Advanced Web Routing', category: 'Web' },
    { id: '4', title: 'Modern CSS Design', category: 'Design' }
]

const BookList = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const [searchTerm, setSearchTerm] = useState('')

    const categoryFilter = searchParams.get('category') || ''

    const handleSearch = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSearchParams({ search: searchTerm })
    }

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSearchParams({ category: e.target.value })
    }

    const filteredBooks = books.filter(book => {
        const matchesSearch = searchTerm
            ? book.title.toLowerCase().includes(searchTerm.toLowerCase())
            : true

        const matchesCategory = categoryFilter
            ? book.category === categoryFilter
            : true

        return matchesSearch && matchesCategory
    })

    return (
        <div>
            <h1>Book List</h1>

            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by title..."
                />
                <button type="submit">Search</button>
            </form>

            <div>
                <label>Filter by category:</label>
                <select value={categoryFilter} onChange={handleCategoryChange}>
                    <option value="">All</option>
                    <option value="Technology">Technology</option>
                    <option value="Programming">Programming</option>
                    <option value="Web">Web</option>
                    <option value="Design">Design</option>
                </select>
            </div>

            <ul>
                {filteredBooks.map(book => (
                    <li key={book.id}>
                        <Link to={`/books/${book.id}`}>
                            {book.title} ({book.category})
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default BookList
