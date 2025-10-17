import { useRef, useState } from "react"
import { useNavigate } from "react-router"

export default function RefItemForm()
{
    const idRef=useRef(null)
    const nameRef=useRef(null)
    const priceRef=useRef(null)
    const qtyRef=useRef(null)
    const errorRef=useRef(null)
    const navigate=useNavigate()
    async function doAdd()
    {
        const item={id:idRef.current.value,name:nameRef.current.value,price:priceRef.current.value,quantity:qtyRef.current.value}
       

        const response = await fetch("http://localhost:9003/items/save", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(item),
         });
        const data=await response.json()
        if(data.status=="ok")
        {
           errorRef.current.textContent = "Item added successfully";
           errorRef.current.style.color = "green";
           idRef.current.value="";
           nameRef.current.value="";
           priceRef.current.value="";
           qtyRef.current.value="";
        }
        else
        {
            errorRef.current.textContent = "Failed to add item";
            errorRef.current.style.color = "red";
        }
       
    }
    return(
       <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center", height:"100vh"}}>
        <div style={{display:"flex", flexDirection:"column",border:"1px solid black",padding:"40px",width:"60vh" }}>
             <span ref={errorRef}></span>
            <input type="text" placeholder="Item Id"name="id" ref={idRef} className="m-2" required></input>
            <input type="text" placeholder="Item Name" name="name" ref={nameRef} className="m-2" required></input>
            <input type="number" placeholder="Item Price" name="price" ref={priceRef} className="m-2" required></input>
            <input type="number" placeholder="Item Quantity" name="quantity" ref={qtyRef} className="m-2" required></input>
            <button type="button"  className=" btn btn-success m-2" onClick={doAdd}>Add Item</button>
            <button type="button" className="btn btn-danger m-2" onClick={()=>navigate("/itemstable")} >Show Tables</button>
       </div>
        </div>
    )
}