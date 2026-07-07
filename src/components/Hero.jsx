import React from 'react'

const Hero = () => {
    const style = {
        container: {
            position: 'relative',
            width: '100%',
            height: '800px',
            marginTop: '50px'
        },
        img: {
            width: '100%',
            height: '100%',
            objectFit: 'cover'
        },
        textOverlay: {
            position: 'absolute',
            top: '35%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: '260px',
            fontFamily: '"Pacifico", cursive',
            color: '#0a66d0',
            textShadow: '2px 2px 8px rgba(241, 219, 13, 0.5)',
            margin: 0,
            fontWeight: 'bold'
            
        },
        tag1:{ 
            position: 'absolute',
            top: '73%',
            left: '10%',
            transform: 'translate(-50%, -50%)',
            fontSize: '30px',
            color: '#0a66d0',
            textShadow: '2px 2px 8px #d0d00a',
            margin: 0,
            lineHeight: ".8",
            fontWeight: '1000',
            fontFamily: '"Pacifico", cursive'
            
        },
        tag2:{
           position: 'absolute',
            top: '80%',
            left: '80%',
            transform: 'translate(-50%, -50%)',
            fontSize: '13px',
            color: '#fff',
            textShadow: '2px 2px 8px #0f0f04',
            margin: 0,
            fontWeight: '500',
        //    fontFamily: '"Pacifico", cursive' ,
           backgroundColor:'#0a66d0',
           color:'#fff',
           padding:'10px 20px',
           height:'50px',
           width:'400px',
           display:'flex',
              justifyContent:'center',
              alignItems:'center',
              borderRadius:'10px'
        }
    }

return (
    <div style={style.container}>
        <img src="./hero.png" alt="" style={style.img} />
        <p style={style.textOverlay}>ನಮಸ್ಕಾರ</p>
       
        <div  style={style.tag1}>
            <p>started as</p>
            <p>Curious Student</p>
            <p>Became</p>
            <p>Design Engineer</p>
            <p>Currently</p>
            <p>Building Cool Stuff</p>
        </div>
        <div style={style.tag2}>
            <h1>Best ideas arrive after npm install.</h1>
        </div>
    </div>
)
}

export default Hero;