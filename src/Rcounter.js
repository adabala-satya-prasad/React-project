import { useReducer, useRef, useState } from "react"
import { counterReducer } from "./CounterReducer"


export default function Rcounter()
{
    const [c,dispatch]=useReducer(counterReducer,0)
    const qtRef=useRef()

    function doInc()
    {
        dispatch({type:'i'})
    }
    function addQt()
    {
        dispatch({type:'a',data:parseInt(qtRef.current.value)})
    }
    let btnClass='btn btn-danger btn-sm'
    if(c==0)
        btnClass+=" disabled"
    return (
        <div>
        <button className={btnClass} onClick={()=>dispatch({type:'d'})}>-</button> {c} <button className="btn btn-success btn-sm" onClick={doInc}>+</button>
        <select ref={qtRef}>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
        </select>
        <button onClick={addQt}>Add</button>
        <button onClick={()=>dispatch({type:'r'})}>Reset</button>
        </div>
    )
}