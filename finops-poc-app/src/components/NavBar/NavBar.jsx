import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './navbar.css'

export default function NavBar() {
    const [open, setOpen] = useState(false)
    const menuRef = useRef(null)
    const location = useLocation()

    // Close dropdown when route changes
    useEffect(() => {
        setOpen(false)
    }, [location.pathname])

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(e) {
        if (menuRef.current && !menuRef.current.contains(e.target)) {
            setOpen(false)
        }
        }

    document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Close dropdown on Escape
    useEffect(() => {
        function handleKeyDown(e) {
        if (e.key === 'Escape') setOpen(false)
        }
        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [])

    return (
        <>
            <header className="navbar">
                <div className="navbar__brand">
                    <Link to="/" className="navbar__brandLink">FinOps POC</Link>
                </div>

                <nav className="navbar__nav" aria-label="Primary">
                    <div className="navbar__dropdown" ref={menuRef}>
                        <button
                            type="button"
                            className="navbar__dropButton"
                            aria-haspopup="menu"
                            aria-expanded={open}
                            onClick={() => setOpen((v) => !v)}
                        >
                            Menu <span className={`navbar__chev ${open ? 'open' : ''}`}>▾</span>
                        </button>

                        {open && (
                            <div className="navbar__menu" role="menu">
                                {/* <Link className="navbar__menuItem" role="menuitem" to="/">
                                    Home
                                </Link> */}
                                <Link className="navbar__menuItem" role="menuitem" to="/tagging">
                                    Tagging
                                </Link>
                            </div>
                        )}
                    </div>
                </nav>
            </header>
        </>
    )
}