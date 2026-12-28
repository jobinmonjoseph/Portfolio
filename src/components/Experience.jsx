import React from 'react'

function Experience() {

    const experiences = [
        {
            type: "Internship",
            title: "Python Full Stack Developer Intern",
            company: "Luminar Technolab",
            duration: "Internship",
            description: "Gained practical experience in Python Full Stack Development, working with Python, Django, frontend technologies and database management.",
            icon: "bi-briefcase"
        },
        {
            type: "Education",
            title: "B.Tech in Computer Science and Engineering",
            company: "Musaliar College of Engineering and Technology",
            duration: "2022 – 2026",
            description: "Pursued a Bachelor of Technology in Computer Science and Engineering under APJ Abdul Kalam Technological University, Kerala.",
            icon: "bi-mortarboard"
        },
        {
            type: "Project Experience",
            title: "Full Stack Web Application Development",
            company: "Academic & Personal Projects",
            duration: "2025 – 2026",
            description: "Developed projects including RescueAid and Carekart using Python, Django, JavaScript, HTML, CSS and database technologies.",
            icon: "bi-code-slash"
        }
    ]

    return (
        <section className="experience-section" id="experience">

            <div className="container">

                <div className="section-heading">
                    <span>MY JOURNEY</span>
                    <h2>Experience & Education</h2>
                    <p>My academic background and professional experience.</p>
                </div>

                <div className="timeline">

                    {experiences.map((item, index) => (

                        <div className="timeline-item" key={index}>

                            <div className="timeline-icon">
                                <i className={`bi ${item.icon}`}></i>
                            </div>

                            <div className="timeline-content">

                                <span className="timeline-type">
                                    {item.type}
                                </span>

                                <h3>{item.title}</h3>

                                <h4>{item.company}</h4>

                                <span className="timeline-duration">
                                    <i className="bi bi-calendar3"></i>
                                    {item.duration}
                                </span>

                                <p>{item.description}</p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default Experience