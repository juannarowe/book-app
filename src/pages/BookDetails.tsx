import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';

const BookDetails = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    
    const fetchBookData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${bookId}`
        );
        
        if (!response.ok) throw new Error('Book not found');
        
        const data = await response.json();
        if (!ignore) setBook(data);
      } catch (err: any) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchBookData();
    
    return () => {
      ignore = true;
    };
  }, [bookId]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>{book?.name}</h1>
      {book?.sprites?.front_default && (
        <img src={book.sprites.front_default} alt={book.name} />
      )}
      <p>Height: {book?.height}</p>
      <p>Weight: {book?.weight}</p>
      
      <br />
      <button onClick={() => navigate('/books')}>
        Return to list
      </button>
    </div>
  );
};

export default BookDetails;