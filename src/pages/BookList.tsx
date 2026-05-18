import { Link, useSearchParams } from 'react-router'
import { useState, useEffect } from 'react'
import type React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Search, Star } from 'lucide-react'

const books = [
    { id: '1', title: 'React Essentials', category: 'Technology' },
    { id: '2', title: 'TypeScript in Practice', category: 'Programming' },
    { id: '3', title: 'Advanced Web Routing', category: 'Web' },
    { id: '4', title: 'Modern CSS Design', category: 'Design' }
]

const BookList = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const [searchTerm, setSearchTerm] = useState('')
    const [preferredCategory, setPreferredCategory] = useState<string>('') // New persistent state

    const categoryFilter = searchParams.get('category') || ''

    // 1. READ preference from localStorage on component mount
    useEffect(() => {
        const savedCategory = localStorage.getItem('preferredCategory')
        if (savedCategory) {
            setPreferredCategory(savedCategory)
        }
    }, [])

    // 2. WRITE/REMOVE preference to localStorage whenever state updates
    useEffect(() => {
        if (preferredCategory) {
            localStorage.setItem('preferredCategory', preferredCategory)
        } else {
            localStorage.removeItem('preferredCategory')
        }
    }, [preferredCategory])

    const handleSearch = (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSearchParams({ search: searchTerm })
    }

    const handleCategoryChange = (value: string) => {
        setSearchParams({ category: value })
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
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold tracking-tight">Book List</h1>

            {/* NEW SECTION: Preferred Category Sync with localStorage */}
            <Card className="bg-muted/40 border-dashed">
                <CardContent className="py-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span>
                            {preferredCategory 
                                ? `Your preferred category is saved: ` 
                                : `Select your preferred category:`}
                            {preferredCategory && <strong className="text-foreground ml-1">{preferredCategory}</strong>}
                        </span>
                    </div>
                    
                    <Select value={preferredCategory || 'none'} onValueChange={(v) => setPreferredCategory(v === 'none' ? '' : v)}>
                        <SelectTrigger className="w-full sm:w-44 bg-background">
                            <SelectValue placeholder="Favorite Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            <SelectItem value="Technology">Technology</SelectItem>
                            <SelectItem value="Programming">Programming</SelectItem>
                            <SelectItem value="Web">Web</SelectItem>
                            <SelectItem value="Design">Design</SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            {/* Existing Filters Layout */}
            <div className="flex flex-col sm:flex-row gap-3">
                <form onSubmit={handleSearch} className="flex gap-2 flex-1">
                    <Input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by title..."
                        className="flex-1"
                    />
                    <Button type="submit" size="icon" variant="outline">
                        <Search className="h-4 w-4" />
                    </Button>
                </form>

                <Select value={categoryFilter || 'all'} onValueChange={(v) => handleCategoryChange(v === 'all' ? '' : v)}>
                    <SelectTrigger className="w-full sm:w-44">
                        <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All categories</SelectItem>
                        <SelectItem value="Technology">Technology</SelectItem>
                        <SelectItem value="Programming">Programming</SelectItem>
                        <SelectItem value="Web">Web</SelectItem>
                        <SelectItem value="Design">Design</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {filteredBooks.length === 0 ? (
                <p className="text-muted-foreground text-sm py-8 text-center">No books found.</p>
            ) : (
                <ul className="space-y-2">
                    {filteredBooks.map(book => (
                        <li key={book.id}>
                            <Card className="hover:bg-secondary/50 transition-colors">
                                <CardContent className="py-4 px-5 flex items-center justify-between">
                                    <Link
                                        to={`/books/${book.id}`}
                                        className="font-medium text-sm hover:underline"
                                    >
                                        {book.title}
                                    </Link>
                                    <Badge variant="secondary">{book.category}</Badge>
                                </CardContent>
                            </Card>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default BookList