import { useState } from "react";
import { Button } from "../components/button";
import { Header } from "../components/header";
import { Inputcomp } from "../components/inputcomponent";
import { Slide } from "../components/slide";
import { Subheading } from "../components/subheading";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function Signin() {
  const [userEmail, setUserEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-[#f9f5f1] to-[#fffdf8] min-h-screen flex items-center justify-center">
      <div className="w-full max-w-[300px] p-6 bg-white border border-[#e9dcc9] rounded-2xl shadow-2xl sm:p-6 md:p-8">
        <div className="flex flex-col space-y-3">
          <Header label={"Sign In"} />
          <Subheading label={"Enter your information to login"} />
          <Inputcomp
            onChange={(e) => setUserEmail(e.target.value)}
            label={"Email"}
            placeholder={"chetan12@gmail.com"}
          />
          <Inputcomp
            onChange={(e) => setPassword(e.target.value)}
            label={"Password"}
            placeholder={"123456"}
          />
          <Button
            onClick={async () => {
              try {
                const response = await axios.post("http://localhost:3000/api/v1/user/signin", {
                  userEmail: userEmail,
                  password: password,
                });
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("firstname", response.data.firstname);
                toast.success("Signin successfully");
                navigate("/dashboard");
              } catch (err) {
                toast.error("Failed to signin");
              }
            }}
            label={"Sign In"}
            className="bg-[#B08D57] hover:bg-[#A67C45] text-white font-semibold py-2 rounded-xl"
          />
          <Slide label={"Create an account?"} to={"/signup"} text={"Sign Up"} />
        </div>
      </div>
    </div>
  );
}
