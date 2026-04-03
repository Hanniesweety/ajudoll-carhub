import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"

function Welcome(){
const navigate = useNavigate()

useEffect(()=>{
setTimeout(()=>{
navigate("/home")
},3000)
},[])

return(

<div style={{
height:"100vh",
background:"black",
display:"flex",
justifyContent:"center",
alignItems:"center",
flexDirection:"column"
}}>

<img src={logo} alt="logo" style={{width:"400px"}} />

<h1 style={{color:"white",marginTop:"20px"}}>
Welcome to Ajudoll CarHub 🚗
</h1>

</div>

)

}

export default Welcome