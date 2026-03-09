"use client";

import { useState } from 'react';
import Link from 'next/link';
import './Navbar.css';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="navbar">
            <div className="container nav-container">
                <Link href="/" className="nav-logo" onClick={closeMenu}>
                    New Royal Collection
                </Link>

                <button
                    className={`hamburger ${isMenuOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>

                <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                    <Link href="/" onClick={closeMenu}>Home</Link>
                    <Link href="/shop" onClick={closeMenu}>Shop</Link>
                    <Link href="/contact" onClick={closeMenu}>Contact</Link>
                </nav>
            </div>
        </header>
    );
}
