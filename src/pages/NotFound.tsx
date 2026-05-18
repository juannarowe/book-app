import { Link } from 'react-router'
import { Button } from '@/components/ui/button'

const NotFound = () => (
    <div className="flex flex-col items-center text-center gap-4 py-16">
        <p className="text-6xl font-bold text-muted-foreground/30">404</p>
        <h1 className="text-xl font-semibold">Page not found</h1>
        <p className="text-sm text-muted-foreground">The page you're looking for doesn't exist.</p>
        <Button asChild variant="outline" size="sm">
            <Link to="/">Go home</Link>
        </Button>
    </div>
)

export default NotFound
