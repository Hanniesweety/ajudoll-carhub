import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Navbar from "../components/Navbar.jsx"

function Login(){

const [email,setEmail] = useState("")
const [password,setPassword] = useState("")
const navigate = useNavigate()

function handleLogin(e){
e.preventDefault()

if(email && password){
localStorage.setItem("user", JSON.stringify({email}))
navigate("/home")
}else{
alert("Enter details")
}
}

return(
<div>
<Navbar/>
<h2 style={{textAlign:"center"}}>Login</h2>

<form onSubmit={handleLogin} style={{
maxWidth:"300px",
margin:"auto",
display:"flex",
flexDirection:"column",
gap:"10px"
}}>

<input placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
<input placeholder="Password" type="password" onChange={(e)=>setPassword(e.target.value)} />

<button>Login</button>

</form>
</div>
)
}

export default Login