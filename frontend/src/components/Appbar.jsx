import { useContext } from "react"
import { cardContext } from "../pages/dashboard"
import mypic from "../img/monk.jpg"

export function Appbar() {
    const firstname = localStorage.getItem("firstname")
    const upper = firstname.toUpperCase()
    const setToggle = useContext(cardContext)

    return <div className=" bg-[#4B1D1D] text-[#FFD700] flex items-center justify-between shadow-md h-14 px-6 py-4 ">
        <h1 className="text-2xl font-bold  tracking-wide">PayTM</h1>
        <div className="flex items-center  space-x-2 mr-4">
            <span className="font-medium text-white text-lg">
                {upper}


            </span>
            <button onClick={() => { setToggle(prev => !prev) }} className="w-11 h-11 rounded-full border-2 border-[#FFD700] overflow-hidden p-0">
                <img
                    src={mypic}
                    alt="icon"
                    className="w-full h-full object-cover"
                />
            </button>






        </div>


    </div>

}