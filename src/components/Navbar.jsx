import { Link } from "react-router-dom"

function Navbar(){
return(
<div style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center",
background:"#111",
color:"white",
padding:"15px 30px"
}}>

<h2 style={{color:"#ff4d4d"}}>Ajudoll CarHub 🚗</h2>

<div>
<Link to="/home" style={link}>Home</Link>
<Link to="/addcar" style={link}>Sell</Link>
<Link to="/booked" style={link}>Booked</Link>
</div>

</div>
)
}

const link = {
color:"white",
marginRight:"20px",
textDecoration:"none",
fontWeight:"bold"
}

export default Navbar