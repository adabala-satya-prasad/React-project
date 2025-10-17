import React, { useState } from 'react';
import RefItemForm from './RefItemForm';
import ItemsTable from './ItemsTable';
import { useNavigate } from 'react-router';

export default function AdminForm() {

  const [showForm,setShowForm]=useState(false)
  const [items,setItems]=useState([])
  const [showTable,setShowTable]=useState(false)
  const navigate=useNavigate()

   function addItem(item)
     {
        setItems([...items,item])
        setShowForm(false)
     }
  function openForm()
  {
    setShowForm(true)
  }
  
  return (
       <div>
           <h2 style={{textAlign:"center",color:"red",paddingTop:"20px"}}>Welcome Admin</h2>
       </div>

  );
}
