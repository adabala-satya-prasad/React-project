import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from './App';

export default function CartItems() {

  const [items,setItems]=useState([])
  const userId=useContext(UserContext)
  useEffect(()=>{    
     fetch(`http://localhost:9002/cart/${userId}`)
     .then((res)=>res.json())
     .then((data)=>{
      console.log("Items data",data)
      setItems(data.cartdto)})
  },[userId])
  return (

    <div>
     <div style={{position:"sticky",top:"60px"}} className='z-1'>    
       <div style={{backgroundColor:"orange",height:"50px",textAlign:"center",fontSize:"20px"}}>My Cart ({items.length})</div>
     </div> 
         <table className="table table-secondary">
  <thead>
    <tr>
      
      <th scope="col"></th>
      <th scope="col">Item</th>
      <th scope="col">Item Quantity</th>
      <th scope="col">Item Price</th>
      
    </tr>
  </thead>
  <tbody>
    {items.length > 0 ? (
            items.map((item) => (
              <tr>
                <td>
                  <img src="photos/laptop-pictures.jpg" style={{width:"200px"}}  alt="..." />
                </td>
       <td>
        <h5 className="fs-2">{item.name}</h5>
        <p>
          This is a 
        </p>
        <p className="card-text">
          <small className="text-body-secondary">Last updated 3 mins ago</small>
        </p>
        </td>
        <td>{item.quantity}</td>
        <td>{item.price}</td>
     </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center">
                No Cart Items
              </td>
            </tr>
          )}
  </tbody>
</table>
<div style={{position:"fixed",bottom:"20px",right:"20px"}}>
  <span style={{backgroundColor:"red",padding:"10px",paddingLeft:"30px",paddingRight:"30px"}}>Place Order</span> 
</div>

    </div>
  );
}
