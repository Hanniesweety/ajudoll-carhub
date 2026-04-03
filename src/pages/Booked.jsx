import { useEffect, useState } from "react"
import Navbar from "../components/Navbar.jsx"

function Booked(){

const [cars,setCars] = useState([])

useEffect(()=>{
const data = JSON.parse(localStorage.getItem("booked")) || []
setCars(data)
},[])

return(
<div>

<Navbar/>

<h2 style={{textAlign:"center"}}>Booked Cars 🚗</h2>

{cars.length === 0 ? (
<p style={{textAlign:"center"}}>No bookings</p>
) : (
cars.map((car,index)=>(
<div key={index} style={{textAlign:"center"}}>
<h3>{car.name}</h3>
<p>{car.price}</p>
</div>
))
)}

</div>
)
}

export default Booked