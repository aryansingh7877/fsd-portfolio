import React from 'react'

const Hero2 = () => {
    const style={
        backgroundColor:'#0a66d0',
        height:'100vh',
        width:'100%',
        display:'flex',
        flexDirection:'column',
        fontSize:'180px',
        fontWeight:'bold',
        justifyContent:'center',
        alignItems:'center',
        marginTop:'50px',
        text1:{
            color:'#fff',
            backgroundColor:'#0a66d0',
            padding:'20px 40px',
            margin:'10px',
            textShadow: '2px 2px 8px rgba(15, 14, 8, 0.9)',
        },
        text2:{
            color:'#FF9933',
            padding:'20px 40px',
            margin:'10px',
            textShadow: '2px 2px 8px rgb(255, 255, 255,0.5)',
        },
        text3:{
            color:'#000',
            padding:'20px 40px',
            margin:'10px',
            textShadow: '2px 2px 8px rgb(163, 113, 4)',
        }
    }
  return (
    <div>
        <div  style={style}>
         <p style={style.text1}>DESIGN..</p>
         <p style={style.text2}>DISRUPT..</p>
         <p style={style.text3}>CONQUER..</p>

        </div>
        <div></div>
    </div>
  )
}

export default Hero2