import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const mail = import.meta.env.VITE_EMAIL;
    const pass = import.meta.env.VITE_PASSWORD;
    const navigate = useNavigate();
  



    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(email, password);
        console.log(mail, pass);
        if ((mail == email) && (pass == password)) {
            console.log("Login Success");
            alert("Login Success");
            navigate("/");
            setEmail("");
            setPassword("");
        }
        else {
            console.log("Login Failed");
            alert("Login Failed");
        }



    };
    return (
        <div className="flex justify-center items-center ">
            <form onSubmit={handleSubmit} className="h-auto w-full ">
                <div className="flex  flex-col  justify-center items-center ">
                    <h1 className="text-2xl font-bold ">LOGIN</h1>
                    <div>
                        <label className="text-lg font-bold">Username</label>
                        <input type="text" name="email" placeholder="Username" onChange={(e) => setEmail(e.target.value)} className="border-b-1 m-5 " value={email} />
                    </div>
                    <div>
                        <label className="text-lg font-bold"  >Password</label>
                        <input type="password" placeholder="Password" name="password" className="border-b-1 m-5" onChange={(e) => setPassword(e.target.value)} value={password} />
                    </div>
                    <div>
                        <button className="text-xl m-3 hover:underline font-bold">Login</button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Login;