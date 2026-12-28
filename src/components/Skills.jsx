import React from 'react'

function Skills() {

    const skillCategories = [
        {
            title: "Programming Languages",
            icon: "bi-code-slash",
            skills: ["Python", "JavaScript", "C", "SQL"]
        },
        {
            title: "Frontend Development",
            icon: "bi-window",
            skills: ["HTML5", "CSS3", "Bootstrap", "React.js"]
        },
        {
            title: "Backend Development",
            icon: "bi-server",
            skills: ["Django", "Flask", "REST APIs", "Django ORM"]
        },
        {
            title: "Database Management",
            icon: "bi-database",
            skills: ["MySQL", "SQLite", "Database Design"]
        },
        {
            title: "Tools & Technologies",
            icon: "bi-tools",
            skills: ["Git", "GitHub", "VS Code", "Postman"]
        },
        {
            title: "Additional Skills",
            icon: "bi-lightbulb",
            skills: ["Problem Solving", "Debugging", "Automation"]
        }
    ]

    return (

        <section className="skills-section" id="skills">

            <div className="container">

                <div className="section-heading">

                    <span>MY TECHNICAL EXPERTISE</span>

                    <h2>Technical Skills</h2>

                    <p>
                        Technologies and tools I use to build modern applications.
                    </p>

                </div>

                <div className="row g-4 mt-4">

                    {skillCategories.map((category, index) => (

                        <div className="col-lg-4 col-md-6" key={index}>

                            <div className="skill-category">

                                <div className="skill-category-icon">
                                    <i className={`bi ${category.icon}`}></i>
                                </div>

                                <h4>{category.title}</h4>

                                <div className="skill-list">

                                    {category.skills.map((skill, skillIndex) => (

                                        <div className="skill-item" key={skillIndex}>
                                            {skill}
                                        </div>

                                    ))}

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    )

}

export default Skills