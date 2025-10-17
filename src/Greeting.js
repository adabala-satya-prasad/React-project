import { useEffect, useRef, useState } from "react"

export default function Greeting()
{
     const [morning,setMorning]=useState(false)
    const d=new Date().toTimeString()
    useEffect(()=>
    {
        const hrs=new Date().getHours()
        console.log(hrs)
        if(hrs<=12)
        {
           setMorning(true)
        }
    },[]
    
    )
   
    return (
    <div>
     {setMorning ?
    <div className="alert alert-success" style={{textAlign:"center",fontSize:"30px"}}>Good Morning</div>
    :<div className="alert alert-success" style={{textAlign:"center",fontSize:"30px"}}>Good Evening</div>
     }
    <div style={{backgroundColor:"purple",color:"#ffffff",textAlign:"center"}}>{d}</div>
    </div>
    )
}