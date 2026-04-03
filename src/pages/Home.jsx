import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar.jsx"
import CarCard from "../components/CarCard.jsx"
import Toast from "../components/Toast.jsx"

function Home(){

const [cars,setCars] = useState([])
const [search,setSearch] = useState("")
const [showToast,setShowToast] = useState(false)

const navigate = useNavigate()

// 🔥 LOAD DATA
useEffect(()=>{

const stored = JSON.parse(localStorage.getItem("cars"))

if(stored && stored.length > 0){
setCars(stored)
}else{

const sampleCars = [
{
name:"BMW X5",
price:"75,00,000",
image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70",
speed:"250",
capacity:"5",
runs:"10000"
},
{
name:"Audi A6",
price:"65,00,000",
image:"https://images.unsplash.com/photo-1493238792000-8113da705763",
speed:"240",
capacity:"5",
runs:"15000"
}
]

// save once
localStorage.setItem("cars", JSON.stringify(sampleCars))
setCars(sampleCars)

}

},[])


// 🚗 BOOK → PAYMENT FLOW
function bookCar(car){

// save last booking
localStorage.setItem("lastBooking", JSON.stringify(car))

// show popup
setShowToast(true)

setTimeout(()=>{
setShowToast(false)
navigate("/payment")
},1500)

}


// ❌ DELETE CAR
function deleteCar(name){

const updated = cars.filter(car => car.name !== name)

setCars(updated)

localStorage.setItem("cars", JSON.stringify(updated))

}


// 🔍 SEARCH
const filtered = cars.filter(car =>
car.name.toLowerCase().includes(search.toLowerCase())
)


return(

<div style={{background:"#f5f5f5",minHeight:"100vh"}}>

<Navbar/>

<h1 style={{textAlign:"center",marginTop:"20px"}}>
Available Cars 🚗
</h1>

{/* SEARCH */}
<input
placeholder="Search car..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{
display:"block",
margin:"20px auto",
padding:"10px",
width:"250px",
borderRadius:"5px",
border:"1px solid #ccc"
}}
/>


{/* CAR LIST */}
<div style={{
display:"flex",
gap:"20px",
flexWrap:"wrap",
justifyContent:"center",
padding:"20px"
}}>

{filtered.map((car,index)=>(

<CarCard 
key={index} 
car={car} 
onBook={bookCar}
onDelete={deleteCar}
/>

))}

</div>


{/* 🎉 TOAST MESSAGE */}
<Toast 
message="Thank you for booking from Ajudoll CarHub 🚗"
show={showToast}
/>

</div>

)

}

export default Home