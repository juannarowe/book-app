import { useParams, useNavigate } from 'react-router'

const BookDetails = () => {
    const { bookId } = useParams()
    const navigate = useNavigate()

    const books = [
        { id: '1', title: 'React Essentials', author: 'Alex Johnson' },
        { id: '2', title: 'TypeScript in Practice', author: 'Maria Garcia' },
        { id: '3', title: 'Advanced Web Routing', author: 'Sam Wilson' },
        { id: '4', title: 'Modern CSS Design', author: 'Emily Davis' }
    ]

    const book = books.find(book => book.id === bookId)

    if (!book) return <div>Book not found</div>

    return (
        <div>
            <h1>{book.title}</h1>
            <p>Author: {book.author}</p>
            <button onClick={() => navigate('/books')}>
                Back to List
            </button>
        </div>
    )
}

export default BookDetails
