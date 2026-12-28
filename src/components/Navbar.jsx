import React, { useEffect, useState } from 'react'

function Navbar() {

    const [activeSection, setActiveSection] = useState('home')

    useEffect(() => {

        const sections = document.querySelectorAll('section[id]')

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id)
                    }
                })
            },
            {
                threshold: 0.3
            }
        )

        sections.forEach((section) => observer.observe(section))

        return () => observer.disconnect()

    }, [])

    function closeMenu() {
        const menu = document.getElementById('navbarMenu')

        if (menu && menu.classList.contains('show')) {
            const bsCollapse = window.bootstrap?.Collapse.getInstance(menu)
            bsCollapse?.hide()
        }
    }

    const navItems = [
        'home',
        'about',
        'skills',
        'projects',
        'experience',
        'contact'
    ]

    return (
        <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
            <div className="container">

                <a className="navbar-brand" href="#home">
                    Jobin<span>.</span>
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu"
                    aria-controls="navbarMenu"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarMenu">

                    <ul className="navbar-nav ms-auto">

                        {navItems.map((item) => (

                            <li className="nav-item" key={item}>

                                <a
                                    className={`nav-link ${activeSection === item ? 'active' : ''}`}
                                    href={`#${item}`}
                                    onClick={closeMenu}
                                >
                                    {item.charAt(0).toUpperCase() + item.slice(1)}
                                </a>

                            </li>

                        ))}

                    </ul>

                </div>

            </div>
        </nav>
    )
}

export default Navbar