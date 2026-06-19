import image from '../assets/hero.png'
import './sample.css'

function Sample(){

const name = "John"

const bioStyle = {

    backgroundColor:"blue",
    color:"yellow"
}

return(

<>
<img src={image} alt="img" className='img'/>
<h2 style={{color:"red",fontSize:"20px"}}>Hello I'm {name}</h2>
<p style={bioStyle}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi accusamus at eligendi rerum nostrum expedita est ratione consectetur quae id.    </p>
<div style={bioStyle}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias eveniet ea suscipit accusantium blanditiis harum, facere repellendus! Ipsa, voluptatum adipisci!</div>
</>
)
}


export default Sample