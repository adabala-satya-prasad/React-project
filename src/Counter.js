import { useRef, useState } from "react"

export default function Counter()
{
    const [c,setC]=useState(0)
    const qtRef=useRef()
    function doInc()
    {
        setC(c+1)
    }
    function addQt()
    {
       setC(c+parseInt(qtRef.current.value))
    }
    let btnClass='btn btn-danger btn-sm'
    if(c==0)
        btnClass+=" disabled"
    return (
        <div>
        <button className={btnClass} onClick={()=>setC(c-1)}>-</button> {c} <button className="btn btn-success btn-sm" onClick={doInc}>+</button>
        <select ref={qtRef}>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
        </select>
        <button onClick={addQt}>Add</button>
        </div>
    )
}