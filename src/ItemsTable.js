import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import ImageForm from './ImageForm';


export default function ItemsTable() {
  
   const [items,setItems]=useState([])
   const navigate=useNavigate()
   function doAdd()
   {
    navigate("/itemform")
   }

   useEffect(()=>{
    //fetch("http://localhost:9003/items/allitems")
    fetch('http://localhost:9003/items/allitems')
    .then((res)=>res.json())
    .then((data)=>{
      setItems(data.itemsdto)})
   },[])
  return (
    
    <div>
         <table className="table table-secondary">
  <thead>
    <tr>
      <th scope="col">Id</th>
      <th scope="col">Item Name</th>
      <th scope="col">Item Price</th>
      <th scope="col">Item Quantity</th>
      <th scope="col">Item Image</th>
    </tr>
  </thead>
  <tbody>
    {items.length > 0 ? (
            items.map((item) => (
              <tr>
                <th scope="row">{item.id}</th>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.quantity}</td>
                <td><NavLink to={"/image/"+item.id}>Add Image</NavLink></td>
                <td><NavLink to="/"><i class="bi bi-pencil"></i></NavLink></td>
                <td><NavLink to="/"><i class="bi bi-trash3"></i></NavLink></td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center">
                No Items Available
              </td>
            </tr>
          )}
  </tbody>
</table>

<div className='d-flex justify-content-end me-5'>
<button className='btn btn-info p-2 me-5 mb-5' onClick={doAdd}>Add Item</button>
</div>
    </div>
    
  );
}
