import { useState } from "react";
import "./LoginSingUp.css" 
import "./LoginSingUp1.css" 

const LoginSingUp = () => {
     const [action,setaction]=useState("Sing Up")
     return (
          <div className="container">
               <div className="header">
                    <div className="text">{action}</div>
                    <div className="underline"></div>
               </div>
               <div className="inputs">
                    <div className="input">
                         <input type="text" placeholder="Name"/>
                    </div>
                    {action==="Sing Up"?<div className="input">
                         <input type="email" placeholder="Email"/>
                    </div>:<div></div>}
                    
                    <div className="input">
                         <input type="password" placeholder="Password"/>
                    </div> 
               </div>
               {action==="Sing Up"?<div className="changePassword">
                    Lost Password? <span>Click Hear</span>
               </div>:<div></div>}
               
               <div className="submit-container">
                         <button className={action==="Login"?"submit gray":"submit"} onClick={()=>{setaction("Sing Up")}}>Sing Up</button>
                         <button className={action==="Sing Up"?"submit gray":"submit"} onClick={()=>{setaction("Login")}} >Login</button>
               </div>
          </div>
     );
};

export default LoginSingUp;