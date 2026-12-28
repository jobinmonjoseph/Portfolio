import React, { useEffect, useState } from 'react'

function ScrollToTop() {

    const [visible, setVisible] = useState(false)

    useEffect(() => {

        function handleScroll() {
            setVisible(window.scrollY > 300)
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }

    }, [])

    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <button
            className={`scroll-top ${visible ? 'show-scroll' : ''}`}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            title="Back to top"
        >
            <i className="bi bi-arrow-up"></i>
        </button>
    )
}

export default ScrollToTop