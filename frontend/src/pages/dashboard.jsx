import { useEffect, useState, createContext } from "react";
import { Appbar } from "../components/Appbar";
import { Balance } from "../components/balance";
import { Users } from "../components/user";
import mypic from "../img/monk.jpg";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const cardContext = createContext();

export function Dashboard() {
    const firstname = localStorage.getItem("firstname");
    const upper = firstname.toUpperCase();
    const navigate = useNavigate();
    const navi = useNavigate();
    const [toggle, setToggle] = useState(false);
    const [balance, setBalance] = useState("");

    useEffect(() => {
        async function fetchbalance() {
            const response = await axios.get(`http://localhost:3000/api/v1/account/balance`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                }
            });
            setBalance(response.data.balance);
        }
        fetchbalance();
        
    }, []);

    return (
        <div className="relative h-screen w-screen flex flex-col justify-between bg-gradient-to-br from-[#f5f0e6] to-[#fdfcfb]">
            <div>
                <cardContext.Provider value={setToggle}>
                    <Appbar />
                </cardContext.Provider>
                <div className="ml-8 mr-8">
                    <Balance value={balance} />
                    <Users />
                </div>
            </div>

            {toggle && (
                <div className="absolute top-16 right-4 w-72 p-6 bg-white shadow-2xl rounded-3xl z-50 border border-[#EAD7B7]">
                    <div className="flex flex-col items-center gap-4">
                        <div className="flex justify-center items-center">
                            <img
                                src={mypic}
                                alt="icon"
                                className="w-22 h-22 rounded-full border-4 border-[#b08d57] shadow-lg"
                            />
                        </div>
                        <p className="font-semibold mt-2 text-[#4B1D1D] text-lg">Hi, {upper}</p>
                        <button
                            onClick={() => { navi("/update") }}
                            className="w-full bg-[#b08d57] text-white mt-3 py-2 rounded-lg font-semibold hover:bg-[#a2783c] transition duration-300"
                        >
                            Update Profile
                        </button>
                        <div className="mb-2 w-full">
                            <button
                                className="w-full border border-[#4B1D1D] text-[#4B1D1D] mt-2 py-2 rounded-lg hover:bg-[#f9f5f1] font-medium transition duration-300"
                                onClick={() => {
                                    localStorage.removeItem("token");
                                    localStorage.removeItem("firstname");
                                    toast.success("Logout Successfully");
                                    navigate("/signin");
                                }}
                            >
                                Log out
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
