import React from 'react';
import { useParams } from 'react-router';

export default function ItemDetails() {

    const {id}=useParams()
  return (
    <div>
          ItemDetails ={id}
    </div>
  );
}
