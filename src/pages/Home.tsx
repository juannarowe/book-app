import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { BookOpen } from 'lucide-react'

const Home = () => (
    <div className="flex flex-col items-center text-center gap-6 py-12">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary">
            <BookOpen className="h-8 w-8 text-secondary-foreground" />
        </div>
        <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight">Welcome to the Digital Library</h1>
            <p className="text-muted-foreground max-w-sm">
                Browse our collection of books on technology, programming, and design.
            </p>
        </div>
        <Button asChild>
            <Link to="/books">Browse Books</Link>
        </Button>
    </div>
)

export default Home
