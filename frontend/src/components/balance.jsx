export function Balance({value}){
    
    
    return <div className="bg-[#4B1D1D] text-[#FFD700] rounded-2xl shadow-xl p-6 w-full max-w-md  mt-6">
    <p className="text-md font-medium ">Your balance</p>
    <h2 className="text-3xl font-bold  mt-2">₹ {value}</h2>
  </div>
}