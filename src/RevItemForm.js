import { useState } from "react"

export default function RevItemForm({setShowForm,addItem})
{
    const [item,setItem]=useState({id:0,name:'',price:0.0,img:"photos/png-transparent-react-original-logo-icon.png",qt:"3"})

    function doAdd()
    {
       addItem(item)
       
    }
    function changeItem(event)
    {
        setItem({...item,[event.target.name]:event.target.value})
    }
    return(
       <div style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
        <div style={{display:"flex", flexDirection:"column",border:"1px solid black",padding:"40px",width:"60vh",height:"40vh" }}>
            <h2>Item Form</h2>
            <input type="number" placeholder="Item Id" name="id" value={item.id} onChange={changeItem}></input>
            <input placeholder="Item Name" name="name" value={item.name} onChange={changeItem}></input>
            <input type="number" placeholder="Item Price" name="price" value={item.price} onChange={changeItem}></input><br></br>
            <button type="button" onClick={doAdd}>Add Item</button>
            <button type="button" onClick={()=>setShowForm(false)}>Cancel</button>
       </div>
        </div>
    )
}