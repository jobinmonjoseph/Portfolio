import React from 'react'

function Projects() {

    const projects = [
        {
            title: "RescueAid",
            category: "Social Impact Web Application",
            description: "A Django-based rescue platform designed to help report and coordinate assistance for homeless people and animals. Includes separate reporting workflows, image uploads, authentication and volunteer management.",
            technologies: ["Python", "Django", "MySQL", "HTML", "CSS", "JavaScript"],
            icon: "bi-heart-pulse",
            github: "https://github.com/jobinmonjoseph/Rescueaid_Project"
        },
        {
            title: "Carekart",
            category: "E-Commerce Web Application",
            description: "An e-commerce platform developed for Gandhibhavan to showcase and sell handmade products and food items, with shopping cart functionality, order tracking and an admin dashboard.",
            technologies: ["Python", "Django", "HTML", "CSS", "JavaScript", "SQLite"],
            icon: "bi-cart-check",
            github: "https://github.com/YOUR_USERNAME/CAREKART",
            live: "https://carekart.onrender.com"
        }
    ]

    return (
        <section className="projects-section" id="projects">

            <div className="container">

                <div className="section-heading">
                    <span>MY RECENT WORK</span>
                    <h2>Featured Projects</h2>
                    <p>Some applications I have developed using modern technologies.</p>
                </div>

                <div className="row g-4 mt-4">

                    {projects.map((project, index) => (

                        <div className="col-lg-6" key={index}>

                            <div className="project-card">

                                <div className="project-icon">
                                    <i className={`bi ${project.icon}`}></i>
                                </div>

                                <span className="project-category">
                                    {project.category}
                                </span>

                                <h3>{project.title}</h3>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                <div className="project-technologies">

                                    {project.technologies.map((technology, techIndex) => (
                                        <span key={techIndex}>
                                            {technology}
                                        </span>
                                    ))}

                                </div>

                                <div className="project-links">

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <i className="bi bi-github"></i>
                                        Source Code
                                    </a>

                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <i className="bi bi-box-arrow-up-right"></i>
                                            Live Demo
                                        </a>
                                    )}

                                    <a href="#contact">
                                        Know More
                                        <i className="bi bi-arrow-up-right"></i>
                                    </a>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default Projects