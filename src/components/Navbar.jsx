import React from 'react'
 const Navbar = () => {
    const style={
        display:'flex',
        flexDirection:'row',
        height:'10px',
        width:'100%',
        // justifyContent:'center',
        // alignItems:'center',
        first:{ 
           backgroundColor:'#0a66d0',
           height:'60px',
           width:'50%',
           display:'flex',
           justifyContent:'center',
           alignItems:'center'
        },
        second:{
             backgroundColor:'#FF9933',
                height:'60px',
                width:'50%',
                display:'flex',
                justifyContent:'center',
                alignItems:'center'
        }
    }
  return (
    <div style={style}>
        <div  style={style.first}>
            <h1 >Aryan Singh</h1>
        </div >
        <div style={style.second} > <h1 >राजस्थान &nbsp;से  &nbsp;बैंगलोर</h1></div>
    </div>
  )
}

export default Navbar;