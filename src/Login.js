import { useContext, useRef, useState } from "react"
import { NavLink, useNavigate } from "react-router"
import { SetUserContext } from "./App"

export default function Login()
{
    const [user,setUser]=useState({uname:'',upass:''})
    const navigate=useNavigate()
    const setLogin = useContext(SetUserContext);
    const invalidRef=useRef(null)
    const [error,setError]=useState(false)

    async function doLogin()
    {
        const response = await fetch("http://localhost:2005/user/login", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
         });
        const data=await response.json()

      if(data.status==="ok")
      {
        if(user.uname==="admin" && user.upass==="admin")
        {
          setLogin("admin")
          navigate("/admin")
        }
        else
        {
          setLogin(user.uname)
          navigate("/home")
        }
      }
      else
      {
         setError(true)
      } 
      
    }
    function changeUser(event)
    {
        setUser({...user,[event.target.name]:event.target.value})
    }
    return (
        <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100vh"}}>
        <div style={{display:"flex", flexDirection:"column",border:"1px solid black",padding:"40px",width:"60vh" }}>
        <h2 style={{textAlign:"center"}}>Login Form</h2>
        {error && <span style={{color:"red",textAlign:"center",padding:"20px"}}>Invalid User Name or Password</span>}
        <label >User Name</label>
        <input type="text"id="uname" name="uname" value={user.uname} onChange={changeUser} placeholder="Enter Your Email" required />
        <label >Password</label>
        <input type="password" id="pass"  name="upass" value={user.upass} onChange={changeUser} placeholder="password"  required/><br></br>
        <button type="button" className="btn btn-primary m-2" onClick={doLogin}>Login</button>
         <NavLink to="/register">Create Your Account?</NavLink>
        </div>
     </div>
    )
}