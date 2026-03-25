import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";


export function Users() {
    const [input, setInput] = useState("");
    const [users, setUser] = useState([])
    useEffect(() => {
        
        const fetchdata = async () => {
            try{
            const response = await axios.get(`http://localhost:3000/api/v1/user/bulk?filter=${input}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                }
            })
            setUser(response.data.users);}
            catch(error){
                console.log(error)
            }
            
            
        };
        fetchdata();
        
    }, [input])
    return <div className="flex flex-col space-y-4 mt-6 mr-4 p-2">
        <div className="flex flex-col justify-center text-lg font-semibold ">
            Users
        </div>

        <input type="text" placeholder=" Search user..." onChange={(e) => setInput(e.target.value) } className="w-full p-3 rounded-xl border border-[#DDD6CE] focus:outline-none focus:ring-2 focus:ring-[#800000] bg-[#FAF7F5]"></input>
        <div>
            {users.map(user => <User key={user._id} user={user} />)}
        </div>


    </div>
}
function User({ user }) {
    const navigate= useNavigate();
    return (
        <div className=" bg-[#FFF7F3] hover:bg-[#F4EDEA] transition rounded-xl  shadow p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 flex items-center justify-center  text-[#4B1D1D] text-lg font-semibold rounded-full">
              {(user.firstName?.[0] || '').toUpperCase()}
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-base font-medium capitalize text-[#4B1D1D]">
                {user.firstName} {user.lastName}
              </p>
            </div>
          </div>
      
          <button
            onClick={() => {
              navigate("/transfer", { state: { user: user } });
            }}
            className="h-10 bg-[#800000] hover:bg-[#660000] text-white font-medium rounded-lg text-sm px-4 py-2 transition duration-200 shadow"
          >
            Send Money
          </button>
        </div>
      );
      
    
}