import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

export default function ImageForm() {

    const navigate=useNavigate()
    const [file,setFile]=useState(null)
    const {id}=useParams()
   
    function fileChange(event)
    {
        setFile(event.target.files[0])
    }
    async function uploadFile()
    {
        if (!file)
        {
          alert("Please select a file first");
           return;
        }
        const formData=new FormData();
        formData.append("file",file);
        formData.append("id",id)
      
        const response = await fetch("http://localhost:2006/upload", {
        method: "POST",
        body: formData
         });
      if(response.ok) 
      {
        navigate("/itemstable/")
      }
      else 
      {
        alert("Upload failed");
      }
      
    }
  return (
    <div>
         <input type='file' onChange={fileChange} ></input>
         <button className='btn btn-success' onClick={uploadFile}>Upload File</button>
         
    </div>
  );
}
