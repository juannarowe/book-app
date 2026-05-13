import { Outlet, NavLink } from 'react-router'

const Layout = () => {
    const navStyle = ({ isActive }: { isActive: boolean }) => ({
        fontWeight: isActive? 'bold' : 'normal'
    })

    return (
        <div>
            <header>
                <nav>
                    <NavLink to="/" style={navStyle}>Home</NavLink>
                    <NavLink to="/books" style={navStyle}>Books</NavLink>
                </nav>
            </header>

            <main>
                < Outlet />
            </main>

            <footer>
                <p>© 2026 Digital Library</p>
            </footer>
        </div>
    )
}

export default Layout