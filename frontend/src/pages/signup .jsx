import { useState } from "react";
import { Button } from "../components/button";
import { Header } from "../components/header";
import { Inputcomp } from "../components/inputcomponent";
import { Slide } from "../components/slide";
import { Subheading } from "../components/subheading";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function Signup() {
    const navigate = useNavigate();
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [userEmail, setuserEmail] = useState("");
    const [Password, setPassword] = useState("");
    const [err, setErr] = useState(false);
    const [msg,setMsg]=useState("");

    return (
        <div className="bg-gradient-to-br from-[#f9f5f1] to-[#fffdf8] min-h-screen flex items-center justify-center">
            <div className="w-full max-w-[300px] p-6 bg-white border border-[#e9dcc9] rounded-2xl shadow-2xl sm:p-6 md:p-8">
                <div className="flex flex-col space-y-3">
                    <Header label={"Sign Up"} />
                    <Subheading label={"Enter your information to create an account"} />
                    <div>
                        {err && (
                            <div className="text-red-600 text-sm text-shadow-red-400  underline underline-offset-1 decoration-red-500 p-2  mt-2">
                                {msg}
                            </div>

                        )}
                    </div>

                    <Inputcomp onChange={e => setFirstName(e.target.value)} label={"First Name"} placeholder={"john"} />
                    <Inputcomp onChange={e => setLastName(e.target.value)} label={"Last Name"} placeholder={"Doe"} />
                    <div className="flex flex-col space-y-0.5">
                        <label className="text-sm font-bold text-gray-700   ">
                            Email
                        </label>
                        <input type="email" required onChange={e => setuserEmail(e.target.value)} className="w-full h-7 p-2.5 border border-gray-300 rounded-md focus:ring-2 ring-blue-500 " placeholder={"chetan12@gmail.com"} />
                    </div>

                    <Inputcomp onChange={e => setPassword(e.target.value)} label={"Password"} placeholder={"123456"} />
                    <Button
                        onClick={async () => {
                            try {
                                setErr(false);
                                const response = await axios.post("http://localhost:3000/api/v1/user/signup", {
                                    userEmail: userEmail,
                                    firstName: firstName,
                                    lastName: lastName,
                                    password: Password
                                });
                                if (response.data.success == true) {
                                    localStorage.setItem("userEmail", response.data.userEmail);
                                    
                                    toast.success("Otp Sent successfully");

                                    navigate("/verification");
                                }
                                else{
                                    setMsg(response.data.msg);
                                    setErr(true);
                                }

                            } catch (err) {
                                toast.error("Fill valid email");
                            }
                        }}
                        label={"Continue"}
                        className="bg-[#B08D57] hover:bg-[#A67C45] text-white font-semibold py-2 rounded-xl"
                    />
                    <Slide label={"Already have an account?"} to={"/signin"} text={"Sign In"} />
                </div>
            </div>
        </div>
    );
}
