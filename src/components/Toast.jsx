function Toast({message, show}){

if(!show) return null

return(

<div style={{
position:"fixed",
top:"20px",
right:"20px",
background:"#111",
color:"white",
padding:"15px 20px",
borderRadius:"10px",
boxShadow:"0 4px 10px rgba(0,0,0,0.3)",
zIndex:"1000"
}}>
{message}
</div>

)

}

export default Toast