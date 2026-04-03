function CarCard({car, onBook, onDelete}){

return(
<div style={{
background:"#fff",
borderRadius:"15px",
padding:"15px",
width:"260px",
boxShadow:"0 4px 10px rgba(0,0,0,0.2)",
transition:"0.3s"
}}>

<img src={car.image} style={{
width:"100%",
height:"150px",
objectFit:"cover",
borderRadius:"10px"
}} />

<h3>{car.name}</h3>

<p style={{color:"green",fontWeight:"bold"}}>
₹ {car.price}
</p>

<p>🚀 {car.speed} km/h</p>
<p>🪑 {car.capacity} seats</p>
<p>📍 {car.runs} km</p>

<button onClick={()=>onBook(car)} style={btnBlack}>
Book
</button>

<button onClick={()=>onDelete(car.name)} style={btnRed}>
Delete
</button>

</div>
)
}

const btnBlack = {
marginTop:"10px",
padding:"8px",
background:"black",
color:"white",
border:"none",
width:"100%",
cursor:"pointer"
}

const btnRed = {
marginTop:"5px",
padding:"8px",
background:"red",
color:"white",
border:"none",
width:"100%",
cursor:"pointer"
}

export default CarCard