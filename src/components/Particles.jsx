import React from 'react'
import './Particles.css'

function Particles() {

    const particles = Array.from({ length: 25 }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        duration: `${20 + (index % 6) * 5}s`,
        delay: `${-(index * 3)}s`,
        size: `${3 + (index % 4)}px`
    }))

    return (
        <div className="particles-container">

            {particles.map((particle, index) => (

                <span
                    className="particle"
                    key={index}
                    style={{
                        left: particle.left,
                        animationDuration: particle.duration,
                        animationDelay: particle.delay,
                        width: particle.size,
                        height: particle.size
                    }}
                />

            ))}

        </div>
    )
}

export default Particles