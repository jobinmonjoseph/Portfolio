import React, { useEffect, useLayoutEffect } from 'react'

import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

import Loader from './components/Loader'
import ScrollToTop from './components/ScrollToTop'

import './App.css'

function App() {

// Always start from Home when refreshing
useLayoutEffect(() => {

    if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual'
    }

    // Remove previous section hash
    window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
    )

    // Scroll to the top
    window.scrollTo(0, 0)

}, [])


// Scroll reveal animation
useEffect(() => {

    const elements = document.querySelectorAll(
        '.section-heading, .about-card, .skill-category, .project-card, .timeline-item, .contact-info, .contact-form-container'
    )

    // Browser compatibility fallback
    if (!('IntersectionObserver' in window)) {

        elements.forEach((element) => {
            element.classList.add('show')
        })

        return
    }

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('show')

                    observer.unobserve(entry.target)

                }

            })

        },

        {
            threshold: 0.15,
            rootMargin: '0px 0px -30px 0px'
        }

    )

    elements.forEach((element) => {
        observer.observe(element)
    })

    return () => {
        observer.disconnect()
    }

}, [])


return (

    <>

        <Loader />

        <Navbar />

        <Home />

        <About />

        <Skills />

        <Projects />

        <Experience />

        <Contact />

        <Footer />

        <ScrollToTop />

    </>

)

}

export default App