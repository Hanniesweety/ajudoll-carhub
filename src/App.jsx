import { BrowserRouter, Routes, Route } from "react-router-dom"
import Welcome from "./pages/Welcome.jsx"
import Home from "./pages/Home.jsx"
import AddCar from "./pages/AddCar.jsx"
import Booked from "./pages/Booked.jsx"
import Receipt from "./pages/Receipt.jsx"
import Login from "./pages/Login.jsx"
import Payment from "./pages/Payment.jsx"
import History from "./pages/History.jsx"

function App(){
return(
<BrowserRouter>
<Routes>
<Route path="/" element={<Welcome />} />
<Route path="/home" element={<Home />} />
<Route path="/addcar" element={<AddCar />} />
<Route path="/booked" element={<Booked />} />
<Route path="/receipt" element={<Receipt />} />
<Route path="/login" element={<Login />} />
<Route path="/payment" element={<Payment />} />
<Route path="/history" element={<History />} />
</Routes>
</BrowserRouter>
)
}

export default App