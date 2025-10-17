import { useEffect, useState } from "react";
import ItemForm from "./ItemForm";
import ItemView from "./ItemView";
import RevItemForm from "./RevItemForm";
import RefItemForm from "./RefItemForm";


export default function ItemsGrid()
{
    const [items,setItems]=useState([])
    const [loading,setLoading]=useState(false)
    const [searchText,setSearchText]=useState('')
    const [showForm,setShowForm]=useState(false)
     function addItem(item)
     {
        setItems([...items,item])
        setShowForm(false)
     }
     useEffect(()=>{
        setLoading(true)
         fetch("http://localhost:9003/items/allitems")
         //fetch("https://api.escuelajs.co/api/v1/products")
         .then((res)=>res.json())
         .then((data)=>{
            setLoading(false)
            setItems(data.itemsdto)
            //setItems(data)
         })
     },[])
   
    const filteredItems = items.filter((item)=>item.name.toLowerCase().includes(searchText.toLowerCase()))
    return (
        <div className="container">
            <div className="row">
 
                {/*<div><input type="search" value={searchText} onChange={(event)=>setSearchText(event.target.value)}></input></div>*/
                <div><input type="search" onKeyUp={(event)=>event.key=='Enter' && setSearchText(event.target.value)}></input></div>
                }
             {/*showForm? <RefItemForm setShowForm={setShowForm} addItem={addItem}></RefItemForm>:<span style={{display:"flex",justifyContent:"center",alignItems:"center"}}><button type="button"  onClick={()=>setShowForm(true)}>Add Item</button></span>*/}
               {loading ? 
               <div className="d-flex justify-content-center align-items-center" style={{height:"80vh"}}>
               <div class="spinner-border text-primary" role="status">
               <span class="visually-hidden">Loading...</span>
               </div>
               </div>
               : filteredItems.length==0 ? <div style={{textAlign:"center"}}>No Items</div> : filteredItems.map(item=><ItemView key={item.id} item={item}></ItemView>)}
               {/*
                <ItemView item={items[0]}></ItemView>
                <ItemView item={items[1]}></ItemView>
                <ItemView item={items[2]}></ItemView>
                <ItemView item={items[3]}></ItemView>
                */}
               {/* <ItemView name="abc" price="123" img="photos/png-transparent-react-original-logo-icon.png"></ItemView>
                <ItemView name="abc" price="123" img="photos/png-transparent-react-original-logo-icon.png"></ItemView>
                <ItemView name="abc" price="123" img="photos/png-transparent-react-original-logo-icon.png"></ItemView>
               */}
            </div>
        </div>
    )
}