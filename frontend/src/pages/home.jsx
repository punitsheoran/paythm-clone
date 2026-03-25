import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export function Me() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f9f5f1] to-[#fffdf8]">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-2xl max-w-md text-center border border-[#e9dcc9]"
      >
        <h1 className="text-3xl font-bold mb-4 text-[#B08D57]">Welcome to PapaPAY</h1>
        <p className="text-gray-600 mb-6">Safe & Fast way to transfer your money.</p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/signin")}
            className="bg-[#B08D57] hover:bg-[#A67C45] text-white font-semibold py-2 rounded-xl transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="bg-transparent text-[#B08D57] border border-[#B08D57] hover:bg-[#B08D57] hover:text-white font-semibold py-2 rounded-xl transition"
          >
            Sign Up
          </button>
        </div>
      </motion.div>
    </div>
  );
}
