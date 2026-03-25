import { useLocation, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { toast } from 'react-hot-toast';

export const SendMoneyCard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const user = location?.state.user;
    const to = user?.userEmail;
    const first = user?.firstName;
    const last = user?.lastName;
    const [loading, setloading] = useState(false);
    const [amount, setamount] = useState("");

    return (
        <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] min-h-screen flex items-center justify-center p-10">
            <div className="w-96 max-w-sm p-8 bg-white border border-[#f4d58d] rounded-2xl shadow-2xl relative">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="absolute right-3 top-3 text-gray-500 hover:text-gray-800 font-bold text-xl"
                >
                    ✖
                </button>

                <h2 className="text-3xl font-semibold text-center mb-10 text-[#1e293b]">
                    Send Money
                </h2>

                <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 flex items-center justify-center text-[#b08d57] text-xl font-semibold rounded-full border-2 border-[#b08d57]">
                        {first[0]}
                    </div>
                    <span className="text-lg font-semibold text-[#1e293b] tracking-wide">
                        {first}{last}
                    </span>
                </div>

                <label className="block mb-1 text-sm font-semibold text-[#334155]">
                    Amount (in Rs)
                </label>

                <input
                    onChange={(e) => setamount(e.target.value)}
                    type="number"
                    placeholder="Enter amount"
                    className="w-full h-10 px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#f4d58d] mb-4 shadow-sm"
                />

                <button
                    disabled={loading}
                    onClick={async () => {
                        try {
                            setloading(true);
                            await axios.post("http://localhost:3000/api/v1/account/transfer", {
                                to: to,
                                amount: amount
                            }, {
                                headers: {
                                    'Authorization': `Bearer ${localStorage.getItem("token")}`
                                }
                            });
                            toast.success("Transaction successful");
                            navigate("/success", { state: { to: to, amount: amount } });
                        } catch (err) {
                            console.log(err);
                            toast.error("Transaction failed");
                        }
                        setloading(false);
                    }}
                    className="w-full h-10 flex items-center justify-center bg-[#b08d57] hover:bg-[#a2783c] text-white font-medium rounded-md transition-all"
                >
                    {loading ? (
                        <div className="flex items-center gap-2">
                            <Loader2 className="animate-spin h-4 w-4" />
                            Sending...
                        </div>
                    ) : (
                        "Send money"
                    )}
                </button>
            </div>
        </div>
    );
};
