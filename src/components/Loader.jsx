import React, { useEffect, useState } from 'react'
import './Loader.css'

function Loader() {

    const [finished, setFinished] = useState(false)

    useEffect(() => {

        let timer

        function finishLoading() {

            timer = setTimeout(() => {
                setFinished(true)
            }, 2500)

        }

        if (document.readyState === 'complete') {
            finishLoading()
        } else {
            window.addEventListener('load', finishLoading, { once: true })
        }

        return () => {
            window.removeEventListener('load', finishLoading)
            clearTimeout(timer)
        }

    }, [])

    if (finished) return null

    return (

        <div className="loader-screen">

            <div className="loader-name">
                <span>J</span>
                <span className="loader-o">O</span>
                <span>BIN</span>
                <span className="loader-dot">.</span>
            </div>

            <p className="loader-text">
                WELCOME TO MY PORTFOLIO
            </p>

        </div>

    )
}

export default Loader