import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

export default function Register()
{

    const [user,setUser]=useState({uname:'',email:'',upass:'',pnumber:''})
    const navigate=useNavigate()
    async function doRegister()
    {
        const response = await fetch("http://localhost:2005/user/save", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
  },
        body: JSON.stringify(user),
});

     const data= await response.json()

     if(data.status=="ok")
     {
        alert("Registration Successfully")
        navigate("/login")
     }
    }
    function changeUser(event)
    {
        setUser({...user,[event.target.name]:event.target.value})
    }
    return (
        <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100vh"}}>
        <div style={{display:"flex", flexDirection:"column",border:"1px solid black",padding:"40px",width:"60vh"}}>
        <h2 style={{textAlign:"center"}}>Register Form</h2>
        <label>Full Name</label>
        <input type="text" id="uname" name="uname" value={user.uname} onChange={changeUser} placeholder="Enter your name" />
        <label >Email</label>
        <input type="email"id="email" name="email" value={user.email} onChange={changeUser} placeholder="Enter Your Email" />
        <label >Password</label>
        <input type="password" id="upass"  name="upass" value={user.upass} onChange={changeUser} placeholder="At least 6 characters" />
        <label >Moblie Number</label>
        <input type="tel" id="pnumber" name="pnumber" value={user.pnumber} onChange={changeUser} placeholder="Enter your Mobilenumber" />
        <span style={{display:"flex",flexDirection:"row",marginBottom:"10px"}}>
        <input type="checkbox"/>
        <label>Confirm</label>
        </span>
        <button type="reset" className="btn btn-danger m-2">Reset</button>
        <button type="button" className="btn btn-primary m-2" onClick={doRegister}>Register</button>
        <span>Already have an Account?<NavLink to="/login">Sign in</NavLink></span>
        </div>
     </div>
    )
}