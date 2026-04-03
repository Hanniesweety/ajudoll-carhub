import { useEffect, useState } from "react"
import Navbar from "../components/Navbar.jsx"

function Receipt(){

const [car,setCar] = useState(null)

useEffect(()=>{

try{
const data = JSON.parse(localStorage.getItem("lastBooking"))

if(data){
setCar(data)
}else{
setCar(null)
}

}catch(err){
console.log("Error:", err)
setCar(null)
}

},[])


// 🔽 IF NO DATA (IMPORTANT FIX)
if(!car){
return(
<div>
<Navbar/>
<h2 style={{textAlign:"center",marginTop:"50px"}}>
No Booking Found 🚫
</h2>
</div>
)
}


return(

<div>

<Navbar/>

<div style={{
maxWidth:"400px",
margin:"50px auto",
padding:"20px",
border:"1px solid #ddd",
borderRadius:"10px",
textAlign:"center",
background:"#fff"
}}>

<h2>Booking Receipt 🧾</h2>

<img 
src={car.image} 
style={{width:"100%",borderRadius:"10px"}} 
/>

<h3>{car.name}</h3>
<p>₹ {car.price}</p>

<p>🚀 Speed: {car.speed || "N/A"}</p>
<p>🪑 Seats: {car.capacity || "N/A"}</p>
<p>📍 Runs: {car.runs || "N/A"}</p>

<h4 style={{color:"green"}}>
Booking Confirmed ✅
</h4>

</div>

</div>

)

}

export default Receipt