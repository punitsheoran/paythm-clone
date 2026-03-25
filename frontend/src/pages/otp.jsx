import { useState } from "react";
import { Header } from "../components/header";
import { Inputcomp } from "../components/inputcomponent";
import { Button } from "../components/button";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { Slide } from "../components/slide";


export function Otp() {
    let userEmail = localStorage.getItem("userEmail")
    const navigate = useNavigate();
    const [otp, setotp] = useState(0);
    const [loading,setloading]=useState(false);
    return (
        <div className="bg-gradient-to-br from-[#f9f5f1] to-[#fffdf8] min-h-screen flex items-center justify-center">
            <div className="w-full max-w-[300px] p-6 bg-white border border-[#e9dcc9] rounded-2xl shadow-2xl sm:p-6 md:p-8">
                <div className="flex flex-col">
                    <Header label={"Enter the code sent to your email"} />
                    <Inputcomp onChange={(e) => setotp(e.target.value)} label={"Enter here"} placeholder={""} />
                    <button disabled={loading} onClick={async () => {
                        
                        console.log("enter the function")
                        setloading(true);
                        const response = await axios.post("http://localhost:3000/api/v1/user/otpverification", {
                            otp:otp,
                            userEmail:userEmail

                        })
                        if(response.data.success==true){
                        localStorage.setItem("token",response.data.token)
                        localStorage.setItem("firstname", response.data.firstname);
                        navigate("/dashboard")
                        setloading(false);
                    }
                    else{
                        console.log(response.data.msg)
                    }
                    }}  
                    className="  flex justify-center items-center w-full h-9 text-sm px-6 text-center mt-2 focus:ring-4 focus:outline-none focus:ring-gray-300  bg-[#B08D57] hover:bg-[#A67C45] text-white font-semibold py-2 rounded-xl">Verify</button>
                     <Slide to={"/signin"} text={"Back"} />
                </div>
            </div>
        </div>

    )
}