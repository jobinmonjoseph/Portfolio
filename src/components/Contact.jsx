import React, { useState } from 'react'

function Contact() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const [status, setStatus] = useState('')

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault()

        setStatus('Sending...')

        try {
            const response = await fetch('https://formspree.io/f/mwlbyvdv', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                setStatus('Message sent successfully!')
                setFormData({
                    name: '',
                    email: '',
                    subject: '',
                    message: ''
                })
            } else {
                setStatus('Unable to send message. Please try again.')
            }

        } catch (error) {
            setStatus('Something went wrong. Please try again.')
        }
    }

    return (
        <section className="contact-section" id="contact">

            <div className="container">

                <div className="section-heading">
                    <span>GET IN TOUCH</span>
                    <h2>Let's Connect</h2>
                    <p>Have an opportunity or project in mind? Let's talk!</p>
                </div>

                <div className="row g-5 mt-4">

                    <div className="col-lg-5">

                        <div className="contact-info">

                            <h3>Let's work together</h3>

                            <p>
                                I'm interested in full stack development opportunities,
                                internships and collaborative projects.
                                Feel free to reach out.
                            </p>

                            <div className="contact-detail">
                                <i className="bi bi-envelope"></i>
                                <div>
                                    <h5>Email</h5>
                                    <a href="mailto:jobinjoseph0028@gmail.com">
                                        jobinjoseph0028@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="contact-detail">
                                <i className="bi bi-geo-alt"></i>
                                <div>
                                    <h5>Location</h5>
                                    <p>Kerala, India</p>
                                </div>
                            </div>

                            <div className="contact-detail">
                                <i className="bi bi-github"></i>
                                <div>
                                    <h5>GitHub</h5>
                                    <a
                                        href="https://github.com/jobinmonjoseph"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        github.com/jobinmonjoseph
                                    </a>
                                </div>
                            </div>

                            <div className="contact-detail">
                                <i className="bi bi-linkedin"></i>
                                <div>
                                    <h5>LinkedIn</h5>
                                    <a
                                        href="https://linkedin.com/in/jobinmon-joseph"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Connect on LinkedIn
                                    </a>
                                </div>
                            </div>

                        </div>

                    </div>

                    <div className="col-lg-7">

                        <div className="contact-form-container">

                            <form onSubmit={handleSubmit}>

                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <label>Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control"
                                            placeholder="Enter your name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label>Your Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            className="form-control"
                                            placeholder="Enter your email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label>Subject</label>
                                        <input
                                            type="text"
                                            name="subject"
                                            className="form-control"
                                            placeholder="Enter subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12">
                                        <label>Message</label>
                                        <textarea
                                            name="message"
                                            className="form-control"
                                            rows="5"
                                            placeholder="Write your message..."
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="col-12">
                                        <button
                                            type="submit"
                                            className="btn-primary-custom"
                                            disabled={status === 'Sending...'}
                                        >
                                            Send Message
                                            <i className="bi bi-send"></i>
                                        </button>
                                    </div>

                                </div>

                                {status && (
                                    <p className="form-status" role="status">
                                        {status}
                                    </p>
                                )}

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default Contact