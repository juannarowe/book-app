import { Outlet, NavLink } from 'react-router'
import { BookOpen } from 'lucide-react'

const Layout = () => {
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `text-sm font-medium transition-colors hover:text-foreground ${
            isActive ? 'text-foreground' : 'text-muted-foreground'
        }`

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
                <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <BookOpen className="h-5 w-5" />
                        <span className="font-semibold text-sm">Digital Library</span>
                    </div>
                    <nav className="flex items-center gap-6">
                        <NavLink to="/" end className={navLinkClass}>Home</NavLink>
                        <NavLink to="/books" className={navLinkClass}>Books</NavLink>
                    </nav>
                </div>
            </header>

            <main className="flex-1">
                <div className="max-w-3xl mx-auto px-4 py-10">
                    <Outlet />
                </div>
            </main>

            <footer className="border-t">
                <div className="max-w-3xl mx-auto px-4 h-12 flex items-center">
                    <p className="text-xs text-muted-foreground">© 2026 Digital Library</p>
                </div>
            </footer>
        </div>
    )
}

export default Layout
