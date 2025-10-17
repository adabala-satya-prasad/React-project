import { useContext, useRef, useState } from "react"
import Counter from "./Counter"
import RCounter from "./Rcounter"
import { CartContext, CartDispatcherContext, UserContext } from "./App"
import CartCounter from "./CartCounter"
import { useNavigate } from "react-router"
import {toast,ToastContainer,Bounce } from 'react-toastify';

export default function ItemView({item})
{
  const user=useContext(UserContext)
  const cart=useContext(CartContext)
  const cartDispatcher=useContext(CartDispatcherContext)
  const navigate=useNavigate()
  const cartItem=cart.find((cartItem)=>cartItem.id==item.id)
  

  async function addCart()
  {
   cartDispatcher({type:'addCart',id:item.id})
   
   const cartDetails={
       itemId:item.id,
       name:item.name,
       price:item.price,
       quantity:1,
       userId:user
       
   }
    const response = await fetch("http://localhost:9002/cart/items", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(cartDetails),
         });

         const data=await response.json();
          console.log("Backend response:", data.status);

         if(data.status==="ok")
         {

          let tid=`m-${Math.random()}`
       
            toast.success('Item Added To Cart Successfully',{position: "top-center",
                                                             autoClose: 4000,
                                                             hideProgressBar: false,
                                                             closeOnClick: false,
                                                             pauseOnHover: true,
                                                             draggable: true,
                                                             progress: undefined,
                                                             theme: "dark",
                                                             transition: Bounce,})
         }
         else
         {
            toast.error('Failed To Add Item',{position: "top-center",
                                              autoClose: 4000,
                                              hideProgressBar: false,
                                              closeOnClick: false,
                                              pauseOnHover: true,
                                              draggable: true,
                                              progress: undefined,
                                              theme: "dark",
                                              transition: Bounce,
                                            })
         }
  }
  function outOfStock()
  {
    alert('products are not avaliable')
  }
  function showDetails()
  {
        navigate("/details/"+item.id)
  }
    return (
   <div className="col-lg-3 col-md-3 mb-4" >
        <div className="card" style={{ width: "18rem" }}>
  {/*<img src={item.images[0]} className="card-img-top" alt="..."  /> */}
  <div className="card-body">
    <h5 className="card-title" onClick={showDetails}>{item.name}</h5>
   <h5 className="card-title text-info">{item.quantity}</h5>
    <p className="card-text">
      Price : {item.price}$
    </p>
    {  cartItem ? <CartCounter cartItem={cartItem}></CartCounter> :
      <div><button type="button" className="btn btn-primary" onClick={addCart}>
      Add To Cart
    </button>
    {/*<Counter></Counter>*/}
    {/*user &&  <RCounter></RCounter>*/}
    </div>
    /*item.qt>0 &&
    <button className="btn btn-primary" onClick={addCart}>
      Add To Cart
    </button>*/
    }
  </div>
</div>
       </div>
    )
}