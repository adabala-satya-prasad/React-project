import { useState } from "react"

export default function ItemForm({setShowForm,addItem})
{
    const [id,setId]=useState(0)
    const [name,setName]=useState('')
    const [price,setPrice]=useState(0.0)

    function doAdd()
    {
       const item={id:id,name:name,price:price,img:"photos/png-transparent-react-original-logo-icon.png"}
       addItem(item)
    }
    return(
       <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
        <div style={{display:"flex", flexDirection:"column",border:"1px solid black",padding:"40px",width:"60vh",height:"40vh" }}>
            <h2>Item Form</h2>
            <input type="number" placeholder="Item Id"name="id" value={id} onChange={(event)=>setId(event.target.value)}></input>
            <input type="text" placeholder="Item Name" name="name" value={name} onChange={(event)=>setName(event.target.value)}></input>
            <input type="number" placeholder="Item Price" name="price" value={price} onChange={(event)=>setPrice(event.target.value)}></input><br></br>
            <button type="button" onClick={doAdd}>Add Item</button>
            <button type="button">Cancel</button>
       </div>
        </div>
    )
}