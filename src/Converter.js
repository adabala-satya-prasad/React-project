import { useState } from "react"

export default function Converter()
{
    const [feet,setFeet]=useState(0)
    const [Inch,setInch]=useState(0)
    function changeFeet(event)
    {
         setFeet(event.target.value)
         setInch(event.target.value*12)
    }
    function changeInch(event)
    {
        setInch(event.target.value)
        setFeet(event.target.value/12)
    }
    return (
    <div>
        <input type="text" placeholder="Feet" value={feet} onChange={changeFeet}/>
        <input type="text"placeholder="Inch" value={Inch} onChange={changeInch}/>
    </div>
    )
}