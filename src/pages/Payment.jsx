import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar.jsx"

function Payment(){

const navigate = useNavigate()

function payNow(){

alert("Payment Successful 💳")

navigate("/receipt")
}

return(

<div>

<Navbar/>

<h2 style={{textAlign:"center"}}>Payment 💳</h2>

<div style={{
maxWidth:"300px",
margin:"auto",
display:"flex",
flexDirection:"column",
gap:"10px"
}}>

<input placeholder="Card Number" />
<input placeholder="Expiry" />
<input placeholder="CVV" />

<button onClick={payNow}>Pay Now</button>

</div>

</div>

)

}

export default Payment