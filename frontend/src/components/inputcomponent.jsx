export function Inputcomp({ onChange, label, placeholder }) {
    return <div className="flex flex-col space-y-0.5">
        <label className="text-sm font-bold text-gray-700   ">
            {label}
        </label>
        <input onChange={onChange} className="w-full h-7 p-2.5 border border-gray-300 rounded-md focus:ring-2 ring-blue-500 " placeholder={placeholder} />
    </div>
}