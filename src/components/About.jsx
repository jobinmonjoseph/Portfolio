import React from 'react'

function About() {

    return (
        <section className="about-section" id="about">

            <div className="container">

                <div className="section-heading">
                    
                    <h2>About Me</h2>
                    <p>A little introduction about my background and journey.</p>
                </div>

                <div className="row align-items-center mt-5">

                    <div className="col-lg-7">

                        <div className="about-content">

                            <h3>I'm Jobinmon Joseph</h3>

                            <p>
                                I'm a Computer Science and Engineering graduate
                                passionate about building modern web applications
                                and solving real-world problems through technology.
                            </p>

                            <p>
                                I specialize in Python Full Stack Development,
                                with experience in Python, Django, JavaScript,
                                HTML, CSS and database management. I enjoy
                                developing responsive applications and learning
                                new technologies.
                            </p>

                            <p>
                                My goal is to grow as a software developer and
                                contribute to meaningful projects while
                                continuously improving my technical skills.
                            </p>

                            <div className="about-details">

                                <div>
                                    <i className="bi bi-mortarboard"></i>
                                    <span>B.Tech Computer Science</span>
                                </div>

                                <div>
                                    <i className="bi bi-code-slash"></i>
                                    <span>Python Full Stack Development</span>
                                </div>

                                <div>
                                    <i className="bi bi-geo-alt"></i>
                                    <span>Kerala, India</span>
                                </div>

                                <div>
                                    <i className="bi bi-briefcase"></i>
                                    <span>Open to Opportunities</span>
                                </div>

                            </div>

                        </div>

                    </div>

                    <div className="col-lg-5">

                        <div className="about-cards">

                            <div className="about-card">
                                <i className="bi bi-globe"></i>
                                <h4>Full Stack Development</h4>
                                <p>Building complete web applications.</p>
                            </div>

                            <div className="about-card">
                                <i className="bi bi-server"></i>
                                <h4>Backend Development</h4>
                                <p>Developing APIs and server-side logic.</p>
                            </div>

                            <div className="about-card">
                                <i className="bi bi-window"></i>
                                <h4>Frontend Development</h4>
                                <p>Creating responsive user interfaces.</p>
                            </div>

                            <div className="about-card">
                                <i className="bi bi-database"></i>
                                <h4>Database Management</h4>
                                <p>Working with SQL and relational databases.</p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default About