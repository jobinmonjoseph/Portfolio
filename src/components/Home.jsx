import React, { useEffect, useState } from 'react'
import Particles from './Particles'

function Home() {

    const roles = [
        "Full Stack Developer",
        "Python Developer",
        "Django Developer",
        "Backend Developer"
    ]

    const [roleIndex, setRoleIndex] = useState(0)
    const [text, setText] = useState('')
    const [deleting, setDeleting] = useState(false)

    const base = import.meta.env.BASE_URL

    useEffect(() => {

        const currentRole = roles[roleIndex]

        let timer

        if (!deleting && text === currentRole) {

            timer = setTimeout(() => {
                setDeleting(true)
            }, 1200)

        }

        else if (deleting && text === '') {

            setDeleting(false)
            setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length)

        }

        else {

            timer = setTimeout(() => {

                if (!deleting) {
                    setText(currentRole.substring(0, text.length + 1))
                }

                else {
                    setText(currentRole.substring(0, text.length - 1))
                }

            }, deleting ? 50 : 100)

        }

        return () => clearTimeout(timer)

    }, [text, deleting, roleIndex])

    return (

        <section className="hero" id="home">

            {/* Floating Particles Background */}
            <Particles />

            <div className="container">

                <div className="row align-items-center">

                    {/* Left Content */}

                    <div className="col-lg-7">

                        <p className="welcome">
                            <span></span> AVAILABLE FOR OPPORTUNITIES
                        </p>

                        <h1>
                            Hi, I'm <span className="highlight">Jobinmon Joseph</span>
                        </h1>

                        <h2>
                            I'm a <span>{text}</span>
                            <span className="cursor">|</span>
                        </h2>

                        <p className="description">
                            I build modern, responsive and user-friendly
                            web applications using Python, Django and
                            modern frontend technologies.
                        </p>

                        {/* Buttons */}

                        <div className="hero-buttons">

                            <a href="#projects" className="btn-primary-custom">
                                Explore My Work
                                <i className="bi bi-arrow-up-right"></i>
                            </a>

                            <a
                                href={`${base}resume.pdf`}
                                className="btn-outline-custom"
                                download
                            >
                                Download CV
                                <i className="bi bi-download"></i>
                            </a>

                            <a
                                href={`${base}resume.pdf`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-outline-custom"
                            >
                                View Resume
                                <i className="bi bi-eye"></i>
                            </a>

                        </div>

                        {/* Social Links */}

                        <div className="social-links">

                            <a
                                href="https://github.com/jobinmonjoseph"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-github"></i> GitHub
                            </a>

                            <a
                                href="https://linkedin.com/in/jobinmon-joseph"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="bi bi-linkedin"></i> LinkedIn
                            </a>

                        </div>

                    </div>

                    {/* Right Profile Image */}

                    <div className="col-lg-5">

                        <div className="profile-container">

                            <div className="profile-glow"></div>

                            <div className="profile-circle">

                                <img
                                    src={`${base}images/profile.jpeg`}
                                    alt="Jobin Joseph"
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    )

}

export default Home