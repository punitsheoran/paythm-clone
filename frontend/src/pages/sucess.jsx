import { useLocation, useNavigate } from "react-router-dom";
import { FaCheckCircle } from 'react-icons/fa';
import { motion } from "framer-motion";

export function Success() {
    const navigate = useNavigate();
    const location = useLocation();
    const data = location?.state;
    const to = data?.to;
    const amount = data?.amount;

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0f172a] to-[#1e293b]">
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white p-8 rounded-2xl shadow-2xl text-center w-[90%] max-w-md border border-[#f4d58d]"
            >
                <FaCheckCircle className="text-[#b08d57] text-[100px] mx-auto mb-4 animate-pulse" />
                <h1 className="text-3xl font-bold text-[#1e293b] mb-4">
                    Payment Successful!
                </h1>
                <div className="text-md font-medium text-[#475569] mb-6 space-y-1">
                    <p>To: <span className="text-[#334155] font-semibold">{to}</span></p>
                    <p>Amount: ₹<span className="text-[#334155] font-semibold">{amount}</span></p>
                </div>
                <button
                    onClick={() => navigate("/dashboard")}
                    className="bg-[#b08d57] hover:bg-[#a2783c] text-white font-semibold py-2 px-6 rounded-md shadow-md transition-all duration-300"
                >
                    Back to Dashboard
                </button>
            </motion.div>
        </div>
    );
}
