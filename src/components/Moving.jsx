import React from 'react'
import './moving.css'

const Moving = () => {
    const text = "✦ React ✦ Next.js ✦ Three.js ✦ GSAP ✦ Tailwind CSS ✦ AI ✦ Creative Developer ✦  ✦ React ✦ Next.js ✦ Three.js ✦ GSAP ✦ Tailwind CSS ✦ AI ✦ Creative Developer ✦"
    
    return (
        <div className="marquee">
            <div className="marquee-content">
                <span>{text}</span>
                <span>{text}</span>
            </div>
        </div>
    )
}

export default Moving;
               
                
    