import { Link } from "react-router-dom";

export function Slide({label,to,text}){
    return <div className="flex justify-center space-x-1 items-center mt-3 font-medium text-sm">
        <p className=" text- text-gray-600">{label}</p>
        <Link to ={to} className="text-gray-600 hover:underline">
        {text}
        </Link>

    </div>
}