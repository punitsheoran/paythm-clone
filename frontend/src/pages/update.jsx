import { useState } from "react";
import { Button } from "../components/button";
import { Inputcomp } from "../components/inputcomponent";
import { Subheading } from "../components/subheading";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Slide } from "../components/slide";

export function Update() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userEmail, setuserEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err,setErr]= useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-6">
      <div className="w-full max-w-[350px] p-8 bg-white bg-opacity-10 border border-[#B08D57] rounded-3xl shadow-lg backdrop-blur-md">
        <div className="flex flex-col items-center space-y-4 text-white">
          <Subheading label={"Enter your information to update"} className="text-yellow-300 font-serif text-lg" />
          <div>
            {err} && (<div className="text-red-600 text-sm text-shadow-red-400  underline underline-offset-1 decoration-red-500 p-2  mt-2">
                                Fill atleast on field
                            </div>)
          </div>
          <Inputcomp
            onChange={(e) => setFirstName(e.target.value)}
            label={"First Name (Optional)"}
            placeholder={"john"}
            className="bg-white bg-opacity-20 placeholder-yellow-200 text-yellow-50 border border-yellow-300 rounded-lg"
          />
          <Inputcomp
            onChange={(e) => setLastName(e.target.value)}
            label={"Last Name (Optional)"}
            placeholder={"Doe"}
            className="bg-white bg-opacity-20 placeholder-yellow-200 text-yellow-50 border border-yellow-300 rounded-lg"
          />
          <Inputcomp
            onChange={(e) => setuserEmail(e.target.value)}
            label={"Email (Optional)"}
            placeholder={"chetan12@gmail.com"}
            className="bg-white bg-opacity-20 placeholder-yellow-200 text-yellow-50 border border-yellow-300 rounded-lg"
          />
          <Inputcomp
            onChange={(e) => setPassword(e.target.value)}
            label={"Password (Optional)"}
            placeholder={"123456"}
            className="bg-white bg-opacity-20 placeholder-yellow-200 text-yellow-50 border border-yellow-300 rounded-lg"
          />
          <Button
            onClick={async () => {
              if (!userEmail&&!firstName&&!lastName&&!password){
                setErr(true);
                 return;

              }
              try {
                const body = {};
                if (userEmail) body.userEmail = userEmail;
                if (firstName) body.firstName = firstName;
                if (lastName) body.lastName = lastName;
                if (password) body.password = password;

                const response = await axios.put(
                  "http://localhost:3000/api/v1/user/update",
                  body,
                  {
                    headers: {
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                  }
                );

                localStorage.setItem("firstname", response.data.user);

                toast.success("Saved successfully");
                navigate("/dashboard");
              } catch (err) {
                console.log(err);
                toast.error("Failed to Save ");
              }
            }}
            label={"Save"}
            className="bg-[#B08D57] hover:bg-[#A67C45] text-white font-semibold py-3 rounded-2xl w-full shadow-lg shadow-yellow-700/50 transition-all duration-300"
          />
          <Slide to={"/dashboard"} text={"Back"}/>
        </div>
      </div>
    </div>
  );
}
