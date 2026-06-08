import { Route, Routes, Navigate } from "react-router-dom"
import Loginpage from "./Loginpage"
import Admindashboard from "./adminpanel/Admindashboard"
import Adminuser from "./adminpanel/Adminuser"
import Adminuserdetail from "./adminpanel/Adminuserdetail"
import Signup from "./Signup"
import Guestdashboard from "./Guestpanel/GuestDashboard"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/guestdashboard" element={<Guestdashboard />} />
        <Route path="/admindashboard" element={<Admindashboard />} />
        <Route path="/adminuser" element={<Adminuser />} />
        <Route path="/adminuserdetails/:id" element={<Adminuserdetail />} />
      </Routes>
    </>
  )
}

export default App