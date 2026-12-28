import React from 'react'

function Footer() {
    return (
        <footer className="footer">
            <div className="container text-center">
                <p>
                    © {new Date().getFullYear()} Jobinmon Joseph.
                    All Rights Reserved.
                </p>
                <a href="#home">
                    Back to Top <i className="bi bi-arrow-up"></i>
                </a>
            </div>
        </footer>
    )
}

export default Footer