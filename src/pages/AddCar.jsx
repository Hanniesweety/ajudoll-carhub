import { useState } from "react"
import Navbar from "../components/Navbar.jsx"

function AddCar(){

const [name,setName] = useState("")
const [price,setPrice] = useState("")
const [image,setImage] = useState("")
const [speed,setSpeed] = useState("")
const [capacity,setCapacity] = useState("")
const [runs,setRuns] = useState("")

function handleSubmit(e){

e.preventDefault()

const newCar = { name, price, image, speed, capacity, runs }

// 🔥 GET OLD DATA
const oldCars = JSON.parse(localStorage.getItem("cars")) || []

// 🔥 MERGE
const updatedCars = [...oldCars, newCar]

// 🔥 SAVE
localStorage.setItem("cars", JSON.stringify(updatedCars))

alert("Car Added 🚗")

// clear inputs
setName("")
setPrice("")
setImage("")
setSpeed("")
setCapacity("")
setRuns("")

}

return(

<div>

<Navbar/>

<h2 style={{textAlign:"center"}}>Sell Car</h2>

<form onSubmit={handleSubmit} style={{
maxWidth:"400px",
margin:"auto",
display:"flex",
flexDirection:"column",
gap:"10px"
}}>

<input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
<input placeholder="Price" value={price} onChange={(e)=>setPrice(e.target.value)} />
<input placeholder="Image URL" value={image} onChange={(e)=>setImage(e.target.value)} />
<input placeholder="Speed" value={speed} onChange={(e)=>setSpeed(e.target.value)} />
<input placeholder="Capacity" value={capacity} onChange={(e)=>setCapacity(e.target.value)} />
<input placeholder="Runs" value={runs} onChange={(e)=>setRuns(e.target.value)} />

<button>Add Car</button>

</form>

</div>

)

}

export default AddCar