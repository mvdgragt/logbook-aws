import { Link, Outlet, useNavigate } from '@tanstack/react-router'

function HomeIcon() {
    return (
        <svg className="bottom-nav-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
    )
}

function CarIcon() {
    return (
        <svg className="bottom-nav-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 17H3v-5l2.5-5h13l2.5 5v5h-2" />
            <circle cx="7.5" cy="17" r="2" />
            <circle cx="16.5" cy="17" r="2" />
        </svg>
    )
}

function RouteIcon() {
    return (
        <svg className="bottom-nav-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="19" r="3" />
            <path d="M9 19h8.5a3.5 3.5 0 000-7h-11a3.5 3.5 0 010-7H15" />
            <circle cx="18" cy="5" r="3" />
        </svg>
    )
}

export function Layout() {
    const navigate = useNavigate()
    const token = localStorage.getItem('token')
    const username = localStorage.getItem('username')

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('username')
        navigate({ to: '/login' })
    }

    return (
        <div className="app-wrapper">
            <header className="top-bar">
                <span className="app-title">Logbook</span>
                <nav className="top-nav-links">
                    <Link to="/" className="top-nav-link" activeProps={{ className: 'top-nav-link active' }}>
                        Hem
                    </Link>
                    <Link to="/cars" className="top-nav-link" activeProps={{ className: 'top-nav-link active' }}>
                        Bilar
                    </Link>
                    <Link to="/trips" className="top-nav-link" activeProps={{ className: 'top-nav-link active' }}>
                        Körningar
                    </Link>
                </nav>
                {token ? (
                    <div className="top-bar-user">
                        {username && <span className="top-bar-username">{username}</span>}
                        <button className="top-bar-auth" onClick={handleLogout}>
                            Logga ut
                        </button>
                    </div>
                ) : (
                    <Link to="/login" className="top-bar-auth">
                        Logga in
                    </Link>
                )}
            </header>

            <main className="main-content">
                <Outlet />
            </main>

            <nav className="bottom-nav">
                <Link to="/" className="bottom-nav-item" activeProps={{ className: 'active' }}>
                    <HomeIcon />
                    Hem
                </Link>
                <Link to="/cars" className="bottom-nav-item" activeProps={{ className: 'active' }}>
                    <CarIcon />
                    Bilar
                </Link>
                <Link to="/trips" className="bottom-nav-item" activeProps={{ className: 'active' }}>
                    <RouteIcon />
                    Körningar
                </Link>
            </nav>
        </div>
    )
}