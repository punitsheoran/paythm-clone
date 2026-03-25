import { BrowserRouter, Routes ,Route} from "react-router-dom"
import { Signup } from "./pages/signup "
import { Signin } from "./pages/signin"
import { Dashboard } from "./pages/dashboard"
import { SendMoneyCard } from "./pages/sendmoney"
import { Toaster } from 'react-hot-toast'
import { Success } from "./pages/sucess"
import { Me } from "./pages/home"
import { Update } from "./pages/update"
import { Otp } from "./pages/otp"

function App() {

  return (
    <div>
      <BrowserRouter>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
        <Route path="/verification" element={<Otp/>}/>
        <Route path ="/update" element ={<Update/>}/>
        <Route path="/" element={<Me/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/signin" element={<Signin/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/transfer" element={<SendMoneyCard/>}/>
        <Route path="/success" element={<Success/>}/>
      </Routes>
      </BrowserRouter>
        
    </div>
  )
}

export default App
