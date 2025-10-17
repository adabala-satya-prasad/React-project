import { useContext, useRef, useState } from "react"
import { CartDispatcherContext } from "./App"

export default function CartCounter({cartItem})
{
    const qtRef=useRef()
     const cartDispatcher=useContext(CartDispatcherContext)
    
    function addQt()
    {
       cartDispatcher({type:'inc',id:cartItem.id,data:parseInt(qtRef.current.value)})
    }

    return (
        <div>
        <button className="btn btn-danger" onClick={()=>cartDispatcher({type:cartItem.qty==1? 'reset' :'dec', id:cartItem.id})}>-</button> {cartItem.qty} <button className="btn btn-success btn-sm" onClick={()=>cartDispatcher({type:'inc', id:cartItem.id,data:1})}>+</button>
        <select ref={qtRef}>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
        </select>
        <button onClick={addQt}>Add</button>
        <button onClick={()=>cartDispatcher({type:'reset',id:cartItem.id})}>Reset</button>
        </div>
    )
}