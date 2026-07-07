import React from 'react'

const About = () => {
     const style={
        display:'flex',
        flexDirection:'row',
        height:'100vh',
        width:'100%',
        justifyContent:'center',
        alignItems:'center',
        img:{
            width:'50%',
            height:'100%',
            objectFit:'cover',
            marginTop:'100px'
        },
        text:{
            width:'50%',
            height:'80%',
            padding:'20px',
            fontSize:'33px',
            lineHeight:'1.5',
            color:'#FF9933',
            fontWeight:'bold',
            backgroundColor:'#0a66d0',
            webkitTextStroke: '1px black',
            borderRadius:'50px',
            marginTop:'50px',
            marginRight:'20px',
            border:'10px solid #FF9933',
            boxShadow: '0px 0px 20px 5px rgba(4, 3, 2, 0.5)',
        }
     }

    return (
        <div style={style}>
            <div style={style.img}>
                <img src="./about-image2.png" alt="" />
            </div>
            <div style={style.text}>
                <p>I don't just build websites—I create experiences.

                    I'm Aryan Singh, a frontend developer and design engineer who enjoys turning ambitious ideas into interactive products. My playground is React, Three.js, GSAP, and modern web technologies, where smooth animations and thoughtful design come together.

                    I love experimenting with AI, crafting immersive 3D interfaces, and building products that feel as good as they look. Every project is another opportunity to learn, iterate, and create something memorable.

                    When I'm not coding, I'm usually sketching new ideas, refining designs, or chasing that one animation that feels just right.</p>
            </div>
        </div>
    )
}

export default About