import { useEffect, useState } from "react"
import Navbar from "../components/Navbar.jsx"

function History(){

const [cars,setCars] = useState([])

useEffect(()=>{
setCars(JSON.parse(localStorage.getItem("booked")) || [])
},[])

return(

<div>

<Navbar/>

<h2 style={{textAlign:"center"}}>Booking History 📚</h2>

{cars.map((car,i)=>(
<div key={i} style={{textAlign:"center"}}>
<h3>{car.name}</h3>
<p>{car.price}</p>
</div>
))}

</div>

)

}

export default History