import React, { use, useState } from "react";

const Header = () => {

    const [login,setlogin]=useState(false);
    const [date]=useState(new Date().toLocaleDateString());
    const [time]=useState(new Date().toLocaleTimeString());
   
    
   

    return (
        <header className="bg-blue-600">
            <div className="flex justify-between ">
                <div className="p-5">
                    <h1 className="text-2xl font-bold text-white">Nesam Tours and Travels</h1>
                </div>
                <div className="p-5 font-bold">
                    {
                        login ? <button className="bg-blue-600 p-2 rounded-2xl text-amber-50 text-xl ">Login</button>: <h2 className="text-xl text-white ">Welcome {date} {time} </h2>
                    }
                </div>
            </div>  
        </header>
    );
};


export default Header;